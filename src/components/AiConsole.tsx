'use client';

import { useEffect, useRef, useState } from 'react';
import { Bot, Check, Database, FileSearch, Server, Workflow } from 'lucide-react';
import { AI_VISUALS } from '@/components/AiVisuals';
import { AI_SERVICES } from '@/lib/aiServices';

/** Made-up examples, one per AI service. The console labels them as such. */
const EXAMPLES = {
  'ai-chatbots': {
    icon: Bot,
    from: 'Website chat',
    ask: 'Do you deliver on Sundays?',
    steps: ['Read the question', 'Checked your delivery policy', 'Wrote a reply in your tone'],
    result: 'Yes, we deliver on Sundays. Would you like to share your area so I can check the time?',
    status: 'Reply sent',
  },
  'ai-data-copilot': {
    icon: Database,
    from: 'Your team',
    ask: 'Which product sold most last month?',
    steps: ['Understood “sold most” as units', 'Read your sales sheet', 'Added up last month’s orders'],
    result: 'Your best seller, with a small table and a link to the rows it was counted from.',
    status: 'Source shown',
  },
  'ai-agents': {
    icon: Workflow,
    from: 'Inbox',
    ask: 'New enquiry: “Need a quote for 20 chairs.”',
    steps: ['Read the email', 'Added the lead to your CRM', 'Drafted a follow-up'],
    result: 'The draft is ready. It will be sent only after you say yes.',
    status: 'Waiting for your OK',
  },
  'rag-systems': {
    icon: FileSearch,
    from: 'HR team',
    ask: 'How many days of leave can be carried over?',
    steps: ['Searched your documents', 'Found the leave policy', 'Matched the right section'],
    result: 'The answer in one line, with the document and section it came from.',
    status: 'Source shown',
  },
  'on-premise-ai': {
    icon: Server,
    from: 'Private server',
    ask: 'Summarise this client contract.',
    steps: ['Loaded the file on your server', 'Ran the model on your hardware', 'Used your usual summary format'],
    result: 'A short summary, made without sending the file to an outside AI company.',
    status: 'Stayed on your server',
  },
};

const services = AI_SERVICES.map((s) => ({ ...s, example: EXAMPLES[s.slug as keyof typeof EXAMPLES], Visual: AI_VISUALS[s.slug as keyof typeof AI_VISUALS] })).filter(
  (s) => s.example,
);

export default function AiConsole() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const hovered = useRef(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Shows each example in turn until the visitor picks one.
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      if (!hovered.current && !document.hidden) setActive((i) => (i + 1) % services.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [auto]);

  // On small screens the tabs scroll sideways; keep the active one in view.
  useEffect(() => {
    const tab = tabs.current[active];
    const list = tab?.parentElement;
    if (!tab || !list) return;
    const offset = tab.getBoundingClientRect().left - list.getBoundingClientRect().left;
    list.scrollTo({ left: list.scrollLeft + offset - 12, behavior: 'smooth' });
  }, [active]);

  const pick = (index: number) => {
    setAuto(false);
    setActive(index);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = services.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    pick(next);
    tabs.current[next]?.focus();
  };

  return (
    <div
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
      onFocus={() => setAuto(false)}
      className="rounded-2xl sm:rounded-3xl border border-[#F2EFE7]/15 bg-[#171817] text-left overflow-hidden"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#F2EFE7]/12 text-xs text-[#F2EFE7]/70">
        <span className="font-display font-medium text-[#F2EFE7]">AI at work</span>
        <span>Example, not real customer data</span>
      </div>

      <div className="grid lg:grid-cols-[290px_minmax(0,1fr)]">
        <div
          role="tablist"
          aria-label="AI service examples"
          onKeyDown={onKeyDown}
          className="flex lg:flex-col gap-1 p-3 overflow-x-auto no-scrollbar border-b lg:border-b-0 lg:border-r border-[#F2EFE7]/12"
        >
          {services.map(({ slug, title, example: { icon: Icon } }, i) => (
            <button
              key={slug}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`ai-tab-${slug}`}
              aria-controls={`ai-panel-${slug}`}
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              onClick={() => pick(i)}
              className={`shrink-0 flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-display text-left transition-colors ${
                active === i ? 'bg-[#F2EFE7] text-[#171817]' : 'text-[#F2EFE7]/75 hover:bg-[#F2EFE7]/8'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="whitespace-nowrap">{title}</span>
            </button>
          ))}
        </div>

        {/* All panels share one grid cell, so the console keeps its height when the example changes. */}
        <div className="grid">
          {services.map(({ slug, example, Visual }, i) => {
            const on = active === i;
            const reveal = (order: number) => ({
              className: on ? 'chat-fade-up' : '',
              style: { animationDelay: `${order * 0.28}s` },
            });
            return (
              <div
                key={slug}
                role="tabpanel"
                id={`ai-panel-${slug}`}
                aria-labelledby={`ai-tab-${slug}`}
                className={`[grid-area:1/1] p-5 sm:p-8 grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] gap-6 md:gap-8 content-center ${on ? '' : 'invisible'}`}
              >
                <div>
                  <div {...reveal(0)}>
                    <span className="text-xs text-[#F2EFE7]/65">{example.from}</span>
                    <div className="mt-2 rounded-2xl rounded-tl-sm bg-[#F2EFE7]/10 px-4 py-3 font-display text-base sm:text-lg text-[#F2EFE7]">
                      {example.ask}
                    </div>
                  </div>
                  <ol className="mt-6 space-y-4">
                    {example.steps.map((step, n) => (
                      <li key={step} {...reveal(n + 1)}>
                        <span className="flex items-center gap-3 text-sm text-[#F2EFE7]/85">
                          <span className="grid place-items-center w-5 h-5 shrink-0 rounded-full bg-[#3154D9]">
                            <Check className="w-3 h-3 text-white" aria-hidden="true" />
                          </span>
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div {...reveal(1)}>
                  <div className="h-full flex flex-col justify-between rounded-2xl overflow-hidden bg-[#F2EFE7] text-[#171817]">
                    {/* Only the visible example runs its animation. The ratio keeps the space for the others. */}
                    <div className="aspect-[400/240] bg-[#0E0E10] border border-b-0 border-[#F2EFE7]/15 rounded-t-2xl overflow-hidden">
                      {on && <Visual />}
                    </div>
                    <div className="flex-1 flex flex-col justify-between gap-4 p-5">
                      <span className="font-display text-base leading-snug">{example.result}</span>
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <span className="w-2 h-2 rounded-full bg-[#F15A3B]" aria-hidden="true" />
                        {example.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
