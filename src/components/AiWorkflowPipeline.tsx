'use client';

import { useEffect, useState } from 'react';

export interface WorkflowNode {
  id: string;
  label: string;
  code: string;
  desc: string;
  tech: string;
}

export default function AiWorkflowPipeline({ nodes }: { nodes: WorkflowNode[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || nodes.length === 0) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % nodes.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [paused, nodes.length]);

  const progressPct = nodes.length > 1 ? (activeIdx / (nodes.length - 1)) * 100 : 100;

  return (
    <div
      className="relative mt-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Animated progress beam on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute top-[11px] left-0 right-0 h-[2px] bg-white/10 rounded-full overflow-hidden"
      >
        <div
          className="h-full bg-gradient-to-r from-[#FF3B00] via-[#8FA6FF] to-[#FF3B00] transition-all duration-700 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <ol className="ai-flow grid lg:grid-cols-5">
        {nodes.map((node, idx) => {
          const isActive = idx === activeIdx;
          const isPast = idx < activeIdx;

          return (
            <li
              key={node.id}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              className={`relative pl-10 pb-10 last:pb-0 lg:pl-0 lg:pb-0 lg:pt-10 lg:pr-6 cursor-pointer transition-all duration-500 ${
                isActive ? 'opacity-100' : isPast ? 'opacity-85' : 'opacity-55 hover:opacity-85'
              }`}
            >
              {/* Animated node dot */}
              <span
                aria-hidden="true"
                className={`ai-flow-dot transition-all duration-500 ${
                  isActive
                    ? '!bg-[#FF3B00] !border-[#FF3B00] scale-125 shadow-[0_0_16px_rgba(255,59,0,0.85)]'
                    : isPast
                    ? '!bg-[#8FA6FF] !border-[#8FA6FF]'
                    : ''
                }`}
              />

              {/* Pulse ring on active step */}
              {isActive && (
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-[#FF3B00]/40 animate-ping pointer-events-none"
                />
              )}

              <div
                className={`rounded-2xl p-3 -m-3 transition-all duration-500 ${
                  isActive ? 'bg-white/[0.04] ring-1 ring-white/15' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono-tech text-[10px] tracking-widest uppercase transition-colors duration-300 ${
                      isActive ? 'text-[#FF3B00]' : 'text-[#F2EFE7]/40'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <h3 className="font-display text-xl font-semibold">{node.label}</h3>
                </div>
                <code className="mt-2 block font-mono-tech text-xs text-[#8FA6FF]">
                  {node.code}
                </code>
                <p className="mt-2 text-sm text-[#F2EFE7]/75 leading-relaxed">{node.desc}</p>
                <p className="mt-4 text-xs text-[#F2EFE7]/60">{node.tech}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
