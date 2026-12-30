'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import AiConsole from '@/components/AiConsole';
import AiServiceIndex from '@/components/AiServiceIndex';
import ApprovalDemo from '@/components/ApprovalDemo';
import ContactModal from '@/components/ContactModal';
import StudioCTA from '@/components/StudioCTA';
import HeroFrame from '@/components/HeroFrame';
import { AI_SERVICES, aiServiceHref } from '@/lib/aiServices';

const WORKFLOW = [
  {
    id: 'input',
    code: 'webhook → event',
    step: '01',
    label: 'Input',
    desc: 'A customer question, a new lead, an email or a document comes in.',
    tech: 'Website / WhatsApp / Email / Forms',
  },
  {
    id: 'retrieval',
    code: 'search(documents)',
    step: '02',
    label: 'Look Up',
    desc: 'The AI checks your own information first: price lists, policies, past orders and documents.',
    tech: 'Your Documents & Data',
  },
  {
    id: 'llm',
    code: 'model.reply(context)',
    step: '03',
    label: 'Think',
    desc: 'It works out the right answer or next step, based on your business, not random internet guesses.',
    tech: 'OpenAI / Claude',
  },
  {
    id: 'agents',
    code: 'tool call + approval',
    step: '04',
    label: 'Act',
    desc: 'It does the task: replies, updates your sheet or CRM, books the slot. Anything important waits for your OK.',
    tech: 'You Approve Key Steps',
  },
  {
    id: 'output',
    code: 'log + review',
    step: '05',
    label: 'Output',
    desc: 'The customer gets an answer, the lead gets followed up, and you get a summary. Hours saved every week.',
    tech: 'Everything Logged',
  },
];

const TOOLS = [...new Set(AI_SERVICES.flatMap((service) => service.stack))];

export default function AISolutionsPage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <main>
      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preSelectedService="AI Solutions"
      />

      <HeroFrame bgImage="/images/services/ai.png">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono-tech text-xs text-[#F2EFE7]/65 mb-8">
          <Link href="/services" className="hover:text-[#F15A3B]">Services</Link>
          <span>/</span>
          <span className="text-[#F15A3B]">AI Solutions</span>
        </nav>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
            AI that does the{' '}
            <span className="font-serif-editorial italic font-normal text-[#F15A3B] sm:block">boring work for you.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Chatbots that answer your customers 24/7, and automations that sort leads, write reports and handle data entry, trained on your business and kept private.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setModalOpen(true)} className="btn-studio-primary">
              <span>Integrate AI Systems</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <a href="#solutions" className="btn-studio-outline">See the solutions</a>
          </div>
        </div>
        <div className="mt-12 sm:mt-16 max-w-6xl mx-auto">
          <AiConsole />
        </div>
      </HeroFrame>

      {/* Solutions: the heading stays in view while the five services scroll past */}
      <section id="solutions" style={{ backgroundColor: 'var(--bg-s1)' }} className="text-[var(--text-ink)] py-16 sm:py-24">
        <div className="studio-container grid lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <div className="lg:sticky lg:top-32">
              <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.06] text-balance">Pick what you need help with</h2>
              <AiServiceIndex />
            </div>
          </div>

          <div className="space-y-6">
            {AI_SERVICES.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="rounded-3xl overflow-hidden bg-[var(--bg-s2)] border border-[var(--border-hairline)]"
              >
                <div className="bg-[#171817] flex justify-center px-4 py-4">
                  <Image
                    src={`/images/services/ai/${service.slug}.svg?v=2`}
                    alt=""
                    width={480}
                    height={220}
                    unoptimized
                    className="w-full max-w-[380px] h-auto"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-semibold">{service.title}</h3>
                  <p className="mt-3 max-w-2xl text-base text-[var(--text-muted)] leading-relaxed">{service.intro}</p>
                  <ul className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
                    {service.includes.map((item) => (
                      <li key={item.title} className="flex items-start gap-2.5 text-sm sm:text-base">
                        <Check className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-cobalt)]" aria-hidden="true" />
                        {item.title}
                      </li>
                    ))}
                  </ul>
                  <Link href={aiServiceHref(service.slug)} className="btn-studio-outline mt-6">
                    <span>
                      See details<span className="sr-only">: {service.title}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#171817] text-[#F2EFE7] py-16 sm:py-24">
        <div className="studio-container">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.06] max-w-3xl">
            From a message coming in to the work being done
          </h2>
          <ol className="ai-flow mt-12 grid lg:grid-cols-5">
            {WORKFLOW.map((node) => (
              <li key={node.id} className="relative pl-10 pb-10 last:pb-0 lg:pl-0 lg:pb-0 lg:pt-10 lg:pr-6">
                <span className="ai-flow-dot" aria-hidden="true" />
                <h3 className="font-display text-xl font-semibold">{node.label}</h3>
                <code className="mt-2 block font-mono-tech text-xs text-[#8FA6FF]">{node.code}</code>
                <p className="mt-2 text-sm text-[#F2EFE7]/75 leading-relaxed">{node.desc}</p>
                <p className="mt-4 text-xs text-[#F2EFE7]/60">{node.tech}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section style={{ backgroundColor: 'var(--bg-s1)' }} className="text-[var(--text-ink)] py-16 sm:py-24">
        <div className="studio-container">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.06] max-w-3xl">You stay in control</h2>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-6 gap-4">
            <div className="md:col-span-2 lg:col-span-4 rounded-3xl bg-[#3154D9] text-white p-6 sm:p-8 grid sm:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold">Important steps wait for you</h3>
                <p className="mt-3 text-base text-white/85 leading-relaxed">
                  The AI prepares the work. You decide what goes out. Try it here.
                </p>
              </div>
              <ApprovalDemo />
            </div>
            <div className="lg:col-span-2 rounded-3xl bg-[var(--bg-s3)] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold">Answers you can check</h3>
              <p className="mt-3 text-base text-[var(--text-muted)] leading-relaxed">
                Replies from your documents and data show where they came from.
              </p>
            </div>
            <div className="lg:col-span-2 rounded-3xl bg-[var(--bg-s4)] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold">Your data, your rules</h3>
              <p className="mt-3 text-base text-[var(--text-muted)] leading-relaxed">
                Set who can see what. For sensitive work, the AI can run on your own servers.
              </p>
            </div>
            <div className="md:col-span-2 lg:col-span-4 rounded-3xl bg-[var(--bg-s2)] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold">What we work with</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {TOOLS.map((tool) => (
                  <li key={tool} className="text-sm px-4 py-2 rounded-full bg-[var(--bg-s1)] border border-[var(--border-hairline)]">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-semibold leading-[1.06] max-w-3xl mt-20 sm:mt-28">
            Not sure where to start?
          </h2>
          <p className="mt-4 text-base text-[var(--text-muted)]">Find the line that sounds like you.</p>
          <ul className="mt-8 border-t border-[var(--border-hairline)]">
            {AI_SERVICES.map((service) => (
              <li key={service.slug} className="border-b border-[var(--border-hairline)]">
                <Link href={aiServiceHref(service.slug)} className="group grid sm:grid-cols-[1fr_auto] items-center gap-x-8 gap-y-1 py-5">
                  <span className="font-display text-lg sm:text-2xl font-medium">{service.goodFor[0]}</span>
                  <span className="flex items-center gap-2 text-sm text-[var(--text-muted)] group-hover:text-[var(--accent-cobalt)] transition-colors">
                    {service.title}
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
