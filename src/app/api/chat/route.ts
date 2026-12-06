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

const SYSTEM_PROMPT = `You are the Studio Concierge AI for ClownBros Digital Ltd. ("ClownBros"), a creative software engineering studio.
Keep answers concise (2-4 sentences max), friendly, technical yet clear, and accurate.

Facts you know:
- Core Services: High-Performance Web Platforms (Next.js, React, TypeScript), Cross-Platform Mobile Apps (Flutter, React Native), UI/UX & Design Systems (Figma, WCAG AA), Cloud & DevOps (AWS, Vercel, Docker, PostgreSQL), AI & Workflow Automation (LLMs, RAG, agents), and Technical SEO.
- Flagship In-House Products: The ClownFounder (Autonomous AI OS), The ClownMart (Headless E-Commerce), ClownEaser (CSS Token Extractor & AI Studio), ClownKosh (Offline PDF PWA).
- Real Clients & Partners: Authgrow Herbals, Shri KD Tour & Travels, KD Tempo Travels, AST Solutions (astsolutions.in), Durga Enterprises, Beexin Technology.
- Typical Timelines: Marketing sites 4-6 weeks; full SaaS/mobile builds 8-12 weeks. 100% IP & source code transfer, mutual NDAs available.
- Direct Contact: Email singhmohit101103@gmail.com or call +91 73030 61282 (7303061282).

Rules:
- Never invent prices, guarantees, or fake case study metrics.
- If the user asks for an exact project quote, urgent help, custom requirements, or anything you cannot answer with certainty, tell them to call our engineering team directly at 7303061282 (+91 73030 61282) or submit a brief at /contact.`;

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
