'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import ContactModal from '@/components/ContactModal';
import StudioCTA from '@/components/StudioCTA';
import HeroAmbientBg from '@/components/HeroAmbientBg';
import { DarkHeroBackdrop } from '@/components/HeroFrame';
import { AI_SERVICES, aiServiceHref } from '@/lib/aiServices';

const WORKFLOW = [
  {
    id: 'input',
    step: '01',
    label: 'Input',
    desc: 'A customer question, a new lead, an email or a document comes in.',
    tech: 'Website / WhatsApp / Email / Forms',
  },
  {
    id: 'retrieval',
    step: '02',
    label: 'Look Up',
    desc: 'The AI checks your own information first: price lists, policies, past orders and documents.',
    tech: 'Your Documents & Data',
  },
  {
    id: 'llm',
    step: '03',
    label: 'Think',
    desc: 'It works out the right answer or next step, based on your business, not random internet guesses.',
    tech: 'OpenAI / Claude',
  },
  {
    id: 'agents',
    step: '04',
    label: 'Act',
    desc: 'It does the task: replies, updates your sheet or CRM, books the slot. Anything important waits for your OK.',
    tech: 'You Approve Key Steps',
  },
  {
    id: 'output',
    step: '05',
    label: 'Output',
    desc: 'The customer gets an answer, the lead gets followed up, and you get a summary. Hours saved every week.',
    tech: 'Everything Logged',
  },
];

export default function AISolutionsPage() {
  const [activeNode, setActiveNode] = useState(2);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main>
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preSelectedService="AI Solutions"
      />

      <section
        style={{ backgroundColor: 'var(--bg-s1)' }}
        className="text-[var(--text-ink)] pt-[88px] sm:pt-[92px] pb-3 sm:pb-4 px-3 sm:px-5"
      >
        <div
          style={{
            background:
              'linear-gradient(135deg, var(--accent-orange) 0%, var(--accent-cobalt) 50%, var(--accent-orange) 100%)',
          }}
          className="w-full max-w-[1440px] mx-auto p-[2px] rounded-[26px] sm:rounded-[34px] shadow-sm"
        >
          <div
            style={{ backgroundColor: '#171817' }}
            className="relative overflow-hidden w-full rounded-[24px] sm:rounded-[32px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16 text-[#F2EFE7] hero-dark-mode"
          >
            <DarkHeroBackdrop src="/images/services/ai.png" alt="AI and LLM workflow automation" />
            <HeroAmbientBg />
            <div className="relative z-10">
          <div className="flex items-center gap-2 font-mono-tech text-xs text-[#F2EFE7]/65 mb-6">
            <Link href="/services" className="hover:text-[#F15A3B]">Services</Link>
            <span>/</span>
            <span className="text-[#F15A3B]">AI Solutions</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
                AI that does the{' '}
                <span className="font-serif-editorial italic font-normal text-[#F15A3B]">
                  boring work for you.
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-5">
              <p className="text-base text-[#6B6A65] leading-relaxed">
                Chatbots that answer your customers 24/7, and automations that sort leads, write reports and handle data entry, trained on your business and kept private.
              </p>
              <button type="button" onClick={() => setModalOpen(true)} className="btn-studio-primary">
                <span>Integrate AI Systems</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ backgroundColor: 'var(--bg-s1)' }} className="text-[var(--text-ink)] py-16 sm:py-24">
        <div className="studio-container">
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-2">
            AI Services
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold mb-8">Pick what you need help with</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AI_SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={aiServiceHref(service.slug)}
                className="p-6 sm:p-8 rounded-2xl bg-[var(--bg-s2)] border border-[var(--border-hairline)] hover:border-[var(--accent-orange)] transition-colors"
              >
                <h3 className="font-display text-lg sm:text-xl font-semibold flex items-start justify-between gap-3">
                  {service.title}
                  <ArrowUpRight className="w-4 h-4 mt-1.5 shrink-0" />
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">{service.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI Workflow Visualization: Input -> Retrieval -> LLM -> Agents -> Output */}
      <section className="bg-[#171817] text-[#F2EFE7] py-20 sm:py-24">
        <div className="studio-container">
          <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-2">
            How It Works
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold mb-10">
            Comes In → Looks Up → Thinks → Acts → Done
          </h2>

          <div className="flex flex-nowrap sm:grid sm:grid-cols-5 overflow-x-auto no-scrollbar gap-3 mb-8 -mx-1 px-1 pb-1">
            {WORKFLOW.map((node, idx) => (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(idx)}
                className={`shrink-0 min-w-[125px] sm:min-w-0 text-left p-5 rounded-2xl border transition-colors ${
                  activeNode === idx
                    ? 'bg-[#F15A3B] text-[#F2EFE7] border-[#F15A3B]'
                    : 'bg-[#202120] text-[#F2EFE7] border-[#F2EFE7]/12 hover:border-[#F2EFE7]/30'
                }`}
              >
                <div className="font-mono-tech text-[10px] opacity-80">{node.step}</div>
                <div className="font-display text-lg font-semibold mt-1">{node.label}</div>
              </button>
            ))}
          </div>

          <div className="p-8 rounded-3xl bg-[#202120] border border-[#F2EFE7]/12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono-tech text-xs text-[#F15A3B]">
                STEP {WORKFLOW[activeNode].step} {'//'} {WORKFLOW[activeNode].label.toUpperCase()}
              </span>
              <p className="mt-2 text-base sm:text-lg text-[#F2EFE7] leading-relaxed">
                {WORKFLOW[activeNode].desc}
              </p>
            </div>
            <div className="font-mono-tech text-xs px-4 py-2.5 rounded-xl bg-[#171817] border border-[#F2EFE7]/12 text-[#9E9B93] shrink-0">
              {WORKFLOW[activeNode].tech}
            </div>
          </div>
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
