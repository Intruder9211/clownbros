/**
 * Sends a row to the Google Sheet Apps Script web app (scripts/calendly-sheet.gs).
 * `type` picks the tab: "booking" -> Calendly Bookings, "lead" -> Website Leads.
 * Never throws: returns false if the sheet isn't configured or the call fails.
 */
export async function appendToSheet(type: 'booking' | 'lead', row: Record<string, unknown>): Promise<boolean> {
  const hook = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEET_SECRET;
  if (!hook || !secret) return false;
  try {
    const res = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, type, row }),
      redirect: 'follow',
      signal: AbortSignal.timeout(8000),
    });
    const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    return res.ok && data?.ok === true;
  } catch (err) {
    console.error(`Sheet (${type}) failed:`, err instanceof Error ? err.message : err);
    return false;
  }
}
