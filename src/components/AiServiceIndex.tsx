'use client';

import { useEffect, useRef, useState } from 'react';
import { AI_SERVICES } from '@/lib/aiServices';

type Span = { kind: 'model' | 'tool' | 'check'; name: string; start: number; size: number };

/** Simplified setup and run for each service. Illustrative code, not a real SDK. */
const FILES: Record<string, { file: string; code: string; trace: Span[] }> = {
  'ai-chatbots': {
    file: 'chatbot.ts',
    code: `// Answers customers, knows when to stop
const chatbot = agent({
  knows: ["services", "prices", "policies"],
  tools: [captureLead, handToHuman],
  rules: {
    answer: "only from your content",
    unsure: "pass it to a human",
  },
});
chatbot.deploy("website", "whatsapp");`,
    trace: [
      { kind: 'tool', name: 'search policies', start: 0, size: 26 },
      { kind: 'model', name: 'write reply', start: 26, size: 44 },
      { kind: 'check', name: 'is it sure?', start: 70, size: 16 },
      { kind: 'tool', name: 'send reply', start: 86, size: 14 },
    ],
  },
  'ai-data-copilot': {
    file: 'copilot.ts',
    code: `// Plain question in, checked answer out
const copilot = agent({
  data: connect("sales", { access: "read-only" }),
  terms: { sale: "paid orders only" },
  tools: [runQuery, drawChart],
  rules: {
    always: "show the source rows",
    respect: "each person's access",
  },
});`,
    trace: [
      { kind: 'model', name: 'question to query', start: 0, size: 34 },
      { kind: 'check', name: 'read-only?', start: 34, size: 12 },
      { kind: 'tool', name: 'run query', start: 46, size: 24 },
      { kind: 'model', name: 'explain result', start: 70, size: 30 },
    ],
  },
  'ai-agents': {
    file: 'agent.ts',
    code: `// Finishes the task, asks before it acts
const followUp = agent({
  trigger: inbox.onNewEmail,
  tools: [readEmail, updateCRM, draftReply],
  approval: {
    sendEmail: "owner",
    updateCRM: "automatic",
  },
  log: "every step",
});`,
    trace: [
      { kind: 'model', name: 'read email', start: 0, size: 28 },
      { kind: 'tool', name: 'update CRM', start: 28, size: 18 },
      { kind: 'model', name: 'draft reply', start: 46, size: 34 },
      { kind: 'check', name: 'wait for owner', start: 80, size: 20 },
    ],
  },
  'rag-systems': {
    file: 'rag.ts',
    code: `// Looks it up first, then answers
const index = await embed(
  split(documents, { by: "section" })
);
const found = await index.search(question, {
  allowed: user.documents,
});
const answer = await model.reply(question, {
  using: found, cite: true,
});`,
    trace: [
      { kind: 'tool', name: 'embed question', start: 0, size: 14 },
      { kind: 'tool', name: 'search index', start: 14, size: 22 },
      { kind: 'model', name: 'answer from text', start: 36, size: 46 },
      { kind: 'check', name: 'source attached?', start: 82, size: 18 },
    ],
  },
  'on-premise-ai': {
    file: 'private.ts',
    code: `// Runs on your hardware, tuned on your data
const base = load("open-source-model");
const tuned = await fineTune(base, {
  data: approvedExamples,
});
await compare(base, tuned, yourTestSet);
serve(tuned, {
  host: "your-server",
  outsideCalls: false,
});`,
    trace: [
      { kind: 'tool', name: 'load model', start: 0, size: 18 },
      { kind: 'model', name: 'fine-tune', start: 18, size: 46 },
      { kind: 'check', name: 'better than base?', start: 64, size: 22 },
      { kind: 'tool', name: 'serve privately', start: 86, size: 14 },
    ],
  },
};

const KIND_COLOR = { model: '#8FA6FF', tool: '#F2EFE7', check: '#F15A3B' };

const TOKEN = /(\/\/.*$|"[^"]*"|\b(?:const|await|true|false)\b|\b\w+(?=\())/g;

function paint(line: string) {
  return line.split(TOKEN).map((part, i) => {
    if (i % 2 === 0) return part;
    const color = part.startsWith('//')
      ? 'text-[#9E9B93]'
      : part.startsWith('"')
        ? 'text-[#F7A48F]'
        : /^(const|await|true|false)$/.test(part)
          ? 'text-[#8FA6FF]'
          : 'text-white font-medium';
    return (
      <span key={i} className={color}>
        {part}
      </span>
    );
  });
}

/** Editor beside the service cards. It opens the file of the card being read. */
export default function AiServiceIndex() {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = AI_SERVICES.map((s) => document.getElementById(s.slug));
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!root.current?.offsetParent) return; // hidden on small screens
      const readingLine = Math.min(window.innerHeight * 0.45, 400);
      const passed = cards.filter((card) => card && card.getBoundingClientRect().top <= readingLine).length;
      setActive(Math.max(0, passed - 1));
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const { code, trace } = FILES[AI_SERVICES[active].slug];

  return (
    <div ref={root} className="hidden lg:block mt-7 rounded-2xl overflow-hidden bg-[#171817] text-[#F2EFE7] font-mono-tech text-xs">
      <nav aria-label="AI services" className="flex bg-[#202120]">
        {AI_SERVICES.map((service, i) => (
          <a
            key={service.slug}
            href={`#${service.slug}`}
            title={service.title}
            aria-label={service.title}
            aria-current={active === i ? 'true' : undefined}
            className={`flex-1 py-3 text-center text-[11px] xl:text-xs transition-colors ${
              active === i ? 'bg-[#171817] text-[#F2EFE7]' : 'text-[#9E9B93] hover:text-[#F2EFE7]'
            }`}
          >
            {FILES[service.slug].file}
          </a>
        ))}
      </nav>

      <div key={active} aria-hidden="true">
        <div className="px-4 py-4 leading-[21px] whitespace-pre overflow-hidden">
          {code.split('\n').map((line, i) => (
            <div key={i} className="chat-fade-up flex" style={{ animationDelay: `${i * 0.045}s` }}>
              <span className="w-5 mr-4 shrink-0 text-right text-[#F2EFE7]/30">{i + 1}</span>
              <span className="text-[#F2EFE7]/85">{paint(line)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#F2EFE7]/12 px-4 py-4">
          <div className="flex items-center justify-between text-[11px] text-[#9E9B93]">
            <span>Run trace, simplified</span>
            <span className="flex gap-4">
              {(['model', 'tool', 'check'] as const).map((kind) => (
                <span key={kind} className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-[2px]" style={{ background: KIND_COLOR[kind] }} />
                  {kind}
                </span>
              ))}
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {trace.map((span) => (
              <div key={span.name} className="grid grid-cols-[132px_1fr] items-center gap-3">
                <span className="text-[#F2EFE7]/85">{span.name}</span>
                <span className="relative h-3 rounded-[3px] bg-[#F2EFE7]/6">
                  <span
                    className="ai-span absolute inset-y-0 rounded-[3px]"
                    style={{
                      left: `${span.start}%`,
                      width: `${span.size}%`,
                      background: KIND_COLOR[span.kind],
                      animationDelay: `${0.5 + span.start * 0.018}s`,
                      animationDuration: `${span.size * 0.018}s`,
                    }}
                  />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
