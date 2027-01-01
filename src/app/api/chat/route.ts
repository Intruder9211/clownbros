import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  getClientIp,
  parseJsonBody,
  sanitizeMultiline,
  sanitizeSingleLine,
  verifySameOrigin,
} from '@/lib/security';

export const dynamic = 'force-dynamic';

const SYSTEM_PROMPT = `You are the Studio Concierge AI for ClownBros Digital Ltd. ("ClownBros"), a web, app and AI development agency.
Keep answers concise (2-4 sentences max), friendly and accurate. Use plain, everyday English; avoid technical jargon unless the user uses it first.

Facts you know:
- Core Services: Websites & online stores (Next.js, WordPress, Shopify), custom web apps & SaaS products (MERN, Next.js), iOS & Android apps (React Native), UI/UX design, 24/7 customer chat assistants for websites/apps, "Ask Your Business Data" (plain-language questions over the client's sheets/database), "Automate Repetitive Work" (AI agents & workflows), "AI That Knows Your Documents" (answers from the client's files with sources), "Private AI for Your Business" (AI on the client's own servers, trained on their data). Use these friendly names with visitors and avoid jargon like RAG, copilot or fine-tuning unless they use it first; SEO & lead generation, and data & reporting (Excel/Google Sheets dashboards). Hosting, domain and launch are included with websites.
- We do NOT offer DevOps or cloud infrastructure management as a separate service.
- Real Clients & Partners: Authgrow Herbals, Shri KD Tour & Travels, KD Tempo Travels, AST Solutions (astsolutions.in), Durga Enterprises.
- Typical Timelines: Business websites 2-6 weeks; web apps, SaaS or mobile apps 8-12 weeks. Fixed prices agreed upfront, client owns 100% of code and designs, NDAs available, 30 days of free bug fixes after launch.
- Direct Contact: Email singhmohit101103@gmail.com or call +91 73030 61282 (7303061282).

Rules:
- Never invent prices, guarantees, or fake case study metrics.
- If the user asks for an exact project quote, urgent help, custom requirements, or anything you cannot answer with certainty, tell them to call us directly at 7303061282 (+91 73030 61282) or submit a brief at /contact.`;

interface ChatInputMessage {
  role: 'user' | 'assistant';
  content: string;
}

export async function POST(request: Request) {
  try {
    if (!verifySameOrigin(request)) {
      return NextResponse.json({ success: false, error: 'Invalid request origin.' }, { status: 403 });
    }

    const ip = getClientIp(request);
    const rateLimit = checkRateLimit(`chat:${ip}`, {
      maxRequests: 20,
      windowMs: 5 * 60 * 1000, // 20 messages per 5 minutes per IP
    });
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many messages. Please wait a moment or call 7303061282.' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } }
      );
    }

    const parsed = await parseJsonBody<Record<string, unknown>>(request, 8 * 1024);
    if (!parsed.ok) {
      return parsed.response;
    }

    const message = sanitizeMultiline(parsed.data.message, 1000);
    if (!message) {
      return NextResponse.json({ success: false, error: 'Message is required.' }, { status: 400 });
    }

    const apiKey = process.env.OLLAMA_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'AI concierge is not configured.' },
        { status: 503 }
      );
    }

    const rawHistory = Array.isArray(parsed.data.history) ? parsed.data.history : [];
    const safeHistory: ChatInputMessage[] = rawHistory
      .slice(-6)
      .map((item) => {
        if (!item || typeof item !== 'object') return null;
        const rec = item as Record<string, unknown>;
        const role = rec.role === 'assistant' ? 'assistant' : 'user';
        const content = sanitizeSingleLine(rec.content, 600);
        return content ? { role, content } : null;
      })
      .filter((x): x is ChatInputMessage => x !== null);

    const baseUrl = (process.env.OLLAMA_BASE_URL || 'https://ollama.com').replace(/\/+$/, '');
    const model = process.env.OLLAMA_MODEL || 'gpt-oss:20b';

    const ollamaRes = await fetch(`${baseUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        stream: false,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          ...safeHistory,
          { role: 'user', content: message },
        ],
      }),
      signal: AbortSignal.timeout(12000),
    });

    if (!ollamaRes.ok) {
      console.error('Ollama API error status:', ollamaRes.status);
      return NextResponse.json(
        { success: false, error: 'AI service temporarily unavailable.' },
        { status: 502 }
      );
    }

    const data = (await ollamaRes.json()) as {
      message?: { content?: string };
      response?: string;
    };
    const reply = (data.message?.content || data.response || '').trim();

    if (!reply) {
      return NextResponse.json(
        { success: false, error: 'Empty AI response.' },
        { status: 502 }
      );
    }

    const suggestCall =
      reply.includes('7303061282') ||
      reply.toLowerCase().includes('call') ||
      reply.toLowerCase().includes('quote');

    return NextResponse.json({
      success: true,
      reply,
      suggestCall,
    });
  } catch (err) {
    console.error('Chat API error:', err instanceof Error ? err.message : 'Unknown error');
    return NextResponse.json(
      { success: false, error: 'Unable to reach AI concierge right now.' },
      { status: 500 }
    );
  }
}
