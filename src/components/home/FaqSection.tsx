'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

type FaqCategory =
  | 'General'
  | 'Services'
  | 'Pricing'
  | 'Development'
  | 'Design'
  | 'AI & Automation'
  | 'Security'
  | 'Support';

interface FaqItem {
  id: string;
  category: FaqCategory;
  q: string;
  a: string;
}

const CATEGORIES: FaqCategory[] = [
  'General',
  'Services',
  'Pricing',
  'Development',
  'Design',
  'AI & Automation',
  'Security',
  'Support',
];

const FAQS: FaqItem[] = [
  {
    id: 'faq-gen-1',
    category: 'General',
    q: 'What makes ClownBros different from a traditional digital agency?',
    a: 'You talk directly to the people building your project, not a salesperson or account manager. And our advice comes from real client work, not theory.',
  },
  {
    id: 'faq-gen-2',
    category: 'General',
    q: 'Who do you typically partner with?',
    a: 'Small and growing businesses that need a proper online presence, founders launching their first product, and companies whose old website or app needs fixing.',
  },
  {
    id: 'faq-srv-1',
    category: 'Services',
    q: 'What types of products and systems does ClownBros build?',
    a: 'Websites and online stores, custom web apps and SaaS products, iOS and Android apps, AI chatbots and automations, and SEO so customers can find you on Google.',
  },
  {
    id: 'faq-prc-1',
    category: 'Pricing',
    q: 'How do you structure pricing and milestones?',
    a: 'Fixed prices, not open-ended hourly bills. After a quick call, you get a clear plan with exactly what’s included, the price, and when each part will be done. You pay in stages as work is delivered.',
  },
  {
    id: 'faq-prc-2',
    category: 'Pricing',
    q: 'How long does a typical project take from kickoff to launch?',
    a: 'A business website usually takes 2–6 weeks. Bigger projects like web apps, SaaS products or mobile apps usually take 8–12 weeks, depending on features.',
  },
  {
    id: 'faq-dev-1',
    category: 'Development',
    q: 'How do you decide which technology to use?',
    a: 'We pick what fits your budget and goals, not what’s trendy. That could be WordPress or Shopify for a simple site you want to edit yourself, or Next.js and React Native for something custom. We’ll explain the choice in plain words.',
  },
  {
    id: 'faq-dev-2',
    category: 'Development',
    q: 'Can you fix or improve my existing website or app?',
    a: 'Yes. Whether it’s slow, broken, outdated or a previous developer disappeared halfway, we can take it over, fix what’s wrong and keep building.',
  },
  {
    id: 'faq-des-1',
    category: 'Design',
    q: 'Will I see the design before you build it?',
    a: 'Always. We design every screen first and share a clickable preview, so you can try it out and ask for changes before development starts.',
  },
  {
    id: 'faq-ai-1',
    category: 'AI & Automation',
    q: 'Is it safe to add AI to my business?',
    a: 'Yes, when it’s done carefully. Your data stays private, it’s never used to train public AI models, and for anything important a human on your team approves the final step.',
  },
  {
    id: 'faq-sec-1',
    category: 'Security',
    q: 'Who owns the website, code and designs?',
    a: 'You do, 100%. The code, designs, domain and every account are yours from day one. If you ever move to someone else, you take everything with you.',
  },
  {
    id: 'faq-sec-2',
    category: 'Security',
    q: 'Will you sign an NDA before I share my idea?',
    a: 'Of course. We’re happy to sign an NDA before you share anything sensitive.',
  },
  {
    id: 'faq-sup-1',
    category: 'Support',
    q: 'How do we stay in touch, and what happens after launch?',
    a: 'You can reach us directly on WhatsApp or email, and you get a live preview link to follow progress. After launch, any bugs in the first 30 days are fixed free, and monthly support plans are available if you want us to keep looking after it.',
  },
];

export default function FaqSection() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('General');
  const [openId, setOpenId] = useState<string | null>('faq-gen-1');

  const filteredFaqs = FAQS.filter((f) => f.category === activeCategory);

  const handleCategoryChange = (cat: FaqCategory) => {
    setActiveCategory(cat);
    const nextList = FAQS.filter((f) => f.category === cat);
    setOpenId(nextList[0]?.id ?? null);
  };

  return (
    <section
      style={{ backgroundColor: 'var(--bg-s6)' }}
      className="text-[var(--text-ink)] py-20 sm:py-28 border-t border-[var(--border-hairline)]"
    >
      <div className="studio-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--accent-orange)] block mb-3">
                08 — Frequently Asked
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.1]">
                Straight answers,{' '}
                <span className="font-serif-editorial italic font-normal text-[var(--text-muted)]">
                  before we start.
                </span>
              </h2>
              <p className="mt-4 text-sm text-[var(--text-muted)] leading-relaxed">
                Pick a topic to find answers about pricing, timelines, ownership and support.
              </p>
            </div>

            <div className="font-mono-tech text-[11px] text-[var(--text-muted)] pt-2">
              Showing {filteredFaqs.length} {filteredFaqs.length === 1 ? 'question' : 'questions'} in{' '}
              <span className="text-[var(--text-ink)] font-medium">{activeCategory}</span>
            </div>
          </div>

          <div className="lg:col-span-8 min-w-0">
            {/* Category Filter Tabs (Horizontal Scroll on Mobile, Wrap on Tablet/Desktop) */}
            <div
              role="tablist"
              aria-label="FAQ Categories"
              className="flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-5 md:pb-8 border-b border-[var(--border-hairline)] -mx-1 px-1"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat)}
                    className={`shrink-0 whitespace-nowrap px-4 py-2.5 md:py-2 rounded-full font-display text-xs font-medium border transition-all duration-200 ${
                      isActive
                        ? 'bg-[var(--bg-ink)] text-[#F2EFE7] border-[var(--bg-ink)] shadow-sm'
                        : 'bg-white/60 text-[var(--text-ink)] border-[var(--border-hairline)] hover:border-[var(--text-ink)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Filtered Accordion */}
            <div className="divide-y divide-[var(--border-hairline)] border-b border-[var(--border-hairline)]">
              {filteredFaqs.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id} className="py-5 transition-opacity duration-200">
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-start justify-between gap-4 text-left group"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 min-w-0">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[var(--accent-orange)] shrink-0 sm:w-28">
                          {item.category}
                        </span>
                        <span className="font-display text-base sm:text-lg font-medium text-[var(--text-ink)] group-hover:text-[var(--accent-orange)] transition-colors">
                          {item.q}
                        </span>
                      </div>
                      <span className="w-8 h-8 rounded-full border border-[var(--border-hairline)] flex items-center justify-center shrink-0 text-[var(--text-ink)] group-hover:border-[var(--accent-orange)] group-hover:text-[var(--accent-orange)] transition-colors">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 mt-3' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden sm:pl-32 pr-4 sm:pr-8">
                        <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
