import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp, parseJsonBody, verifySameOrigin } from '@/lib/security';
import { appendToSheet } from '@/lib/sheet';

/**
 * Logs a Calendly booking made in the BookingPopup to the Google Sheet.
 *
 * The browser only sends the Calendly event + invitee URIs (from Calendly's
 * `calendly.event_scheduled` message). The real details are fetched here from
 * the Calendly API with our token, so nothing the visitor sends is trusted.
 *
 * Env:
 *   CALENDLY_TOKEN             Calendly personal access token
 *   GOOGLE_SHEET_WEBHOOK_URL   Apps Script web app URL (see scripts/calendly-sheet.gs)
 *   GOOGLE_SHEET_SECRET        Shared secret checked by the Apps Script
 */

export const dynamic = 'force-dynamic';

const API = 'https://api.calendly.com/';
const isCalendlyUri = (v: unknown): v is string =>
  typeof v === 'string' && v.startsWith(API) && v.length < 300 && !v.includes('..');

async function calendly(uri: string, token: string) {
  const res = await fetch(uri, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
  if (!res.ok) throw new Error(`Calendly ${res.status}`);
  return (await res.json()).resource as Record<string, unknown>;
}

export async function POST(request: Request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }
  const ip = getClientIp(request);
  if (!checkRateLimit(`booking-log:${ip}`, { maxRequests: 10, windowMs: 10 * 60 * 1000 }).allowed) {
    return NextResponse.json({ error: 'Too many requests.' }, { status: 429 });
  }

  const token = process.env.CALENDLY_TOKEN;
  const hook = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;
  if (!token || !hook || !secret) {
    return NextResponse.json({ error: 'Booking log is not configured.' }, { status: 503 });
  }

  const body = await parseJsonBody<{ eventUri?: unknown; inviteeUri?: unknown }>(request);
  if (!body.ok) return body.response;
  const { eventUri, inviteeUri } = body.data;
  if (!isCalendlyUri(eventUri) || !isCalendlyUri(inviteeUri) || !inviteeUri.startsWith(eventUri)) {
    return NextResponse.json({ error: 'Invalid booking reference.' }, { status: 400 });
  }

  try {
    const [event, invitee] = await Promise.all([calendly(eventUri, token), calendly(inviteeUri, token)]);
    const location = (event.location ?? {}) as { join_url?: string; location?: string; type?: string };
    const answers = ((invitee.questions_and_answers ?? []) as { question: string; answer: string }[])
      .map((qa) => `${qa.question}: ${qa.answer}`)
      .join(' | ');

    const row = {
      bookedAt: invitee.created_at,
      name: invitee.name,
      email: invitee.email,
      eventName: event.name,
      startTime: event.start_time,
      endTime: event.end_time,
      timezone: invitee.timezone,
      meetingLink: location.join_url || location.location || location.type || '',
      answers,
      status: invitee.status,
      rescheduleUrl: invitee.reschedule_url,
      cancelUrl: invitee.cancel_url,
      inviteeUri,
    };

    if (!(await appendToSheet('booking', row))) throw new Error('Sheet write failed');
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('booking-log failed:', err);
    return NextResponse.json({ error: 'Could not log booking.' }, { status: 502 });
  }
}
