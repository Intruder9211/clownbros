import type { Metadata } from 'next';
import { buildPageMetadata } from '@/lib/seo';
import LegalDocumentPage, { type LegalSection } from '@/components/LegalDocumentPage';

export const metadata: Metadata = buildPageMetadata('terms');

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'acceptance',
    number: '01',
    title: 'Acceptance of Terms',
    paragraphs: [
      'These Terms & Conditions ("Terms") govern your access to and use of clownbros.com (the "Website") and all design, software development, web development, mobile app development, SEO, and AI automation services provided by ClownBros ("we", "us", or "our").',
      'By accessing this Website, submitting a project inquiry, or engaging our services, you agree to be bound by these Terms. If you do not agree with any part of these Terms, please discontinue use of the Website.',
    ],
  },
  {
    id: 'services-scope',
    number: '02',
    title: 'Services & Project Scope',
    paragraphs: [
      'ClownBros is a digital engineering and design studio providing custom websites, web applications, mobile apps, UI/UX design, SEO & growth optimization, and AI systems (including chatbots, RAG systems, data copilots, workflow agents, and private/on-premise deployments).',
      'Every client engagement is governed by a written proposal, quotation, or Statement of Work ("SOW") detailing deliverables, milestones, timeline, fees, and revision limits. If there is any conflict between these Terms and a signed SOW or Master Services Agreement (MSA), the signed SOW or MSA takes precedence.',
    ],
  },
  {
    id: 'use-of-website',
    number: '03',
    title: 'Acceptable Use of the Website',
    paragraphs: ['When using clownbros.com and its interactive features (including Ask ClownBros), you agree not to:'],
    bullets: [
      { text: 'Use the Website for any unlawful, fraudulent, or malicious purpose.' },
      { text: 'Attempt to probe, scan, overload, scrape, or bypass security controls, rate limits, or authentication on the Website or its APIs.' },
      { text: 'Upload or submit viruses, malicious code, spam, or misleading project inquiries.' },
      { text: 'Copy, clone, or redistribute ClownBros branding, custom artwork, case study copy, or proprietary source code without written permission.' },
    ],
  },
  {
    id: 'payments-billing',
    number: '04',
    title: 'Proposals, Payments & Invoicing',
    paragraphs: [
      'Unless otherwise specified in writing in your SOW:',
    ],
    bullets: [
      {
        label: 'Milestone Billing',
        text: 'Fixed-scope projects are typically billed in agreed milestones (for example, an upfront kickoff deposit before work begins, a mid-project review milestone, and a final balance prior to production launch or source handover).',
      },
      {
        label: 'Deposits',
        text: 'Kickoff deposits reserve studio capacity and cover initial discovery/architecture work, and are non-refundable once project work has commenced.',
      },
      {
        label: 'Taxes & Fees',
        text: 'Quoted fees exclude applicable taxes (such as GST), payment gateway charges, third-party domain/hosting subscriptions, paid API usage, and software licenses unless explicitly marked as included.',
      },
      {
        label: 'Late Payments',
        text: 'Invoices are due within the timeframe stated on the invoice. Overdue balances may result in a temporary pause of active development, staging access, or handover until settled.',
      },
    ],
  },
  {
    id: 'revisions-changes',
    number: '05',
    title: 'Revisions & Change Requests',
    paragraphs: [
      'Reasonable design and content revisions within the agreed project scope are included as specified in your proposal. Requests that introduce new pages, features, third-party integrations, or structural changes outside the approved scope ("out-of-scope work") will be estimated separately and approved in writing before execution.',
      'Project timelines depend on timely client feedback, approvals, and content delivery. Delays in feedback or asset handover may extend the final delivery date accordingly.',
    ],
  },
  {
    id: 'client-responsibilities',
    number: '06',
    title: 'Client Responsibilities',
    paragraphs: ['To ensure smooth delivery, you agree to:'],
    bullets: [
      { text: 'Provide accurate business information, brand assets, copy, product data, and required credentials in a timely manner.' },
      { text: 'Ensure you hold the legal rights, licenses, and permissions for all logos, photos, text, datasets, and documents you supply to us.' },
      { text: 'Designate a primary point of contact authorized to approve milestones and scope decisions.' },
      { text: 'Maintain backups of your existing systems and ensure lawful collection of any end-user data fed into custom tools or AI systems we build for you.' },
    ],
  },
  {
    id: 'intellectual-property',
    number: '07',
    title: 'Intellectual Property & Ownership',
    paragraphs: [
      'We believe in clear, fair IP ownership:',
    ],
    bullets: [
      {
        label: 'Client Deliverables',
        text: 'Upon receipt of full and final payment for the project, all custom code, UI designs, and project deliverables created specifically for you under the SOW transfer to your ownership.',
      },
      {
        label: 'Pre-Existing Tools & Libraries',
        text: 'ClownBros retains ownership of our pre-existing internal templates, helper utilities, generic components, and developer tooling. Where embedded in your deliverable, you receive a perpetual, royalty-free, non-exclusive license to use them as part of your project.',
      },
      {
        label: 'Open-Source & Third-Party Assets',
        text: 'Open-source frameworks (such as Next.js, React, Tailwind CSS, Prisma) and third-party assets (fonts, stock media, plugins) remain governed by their respective licenses.',
      },
      {
        label: 'Portfolio Display',
        text: 'Unless a signed NDA restricts it, ClownBros may showcase the completed project (name, screenshots, and high-level description) in our portfolio, case studies, and social channels.',
      },
    ],
    callout: {
      title: 'Ownership Before Full Payment',
      text: 'Until all invoices under the applicable SOW are paid in full, all drafts, staging builds, designs, and source code remain the intellectual property of ClownBros.',
    },
  },
  {
    id: 'confidentiality',
    number: '08',
    title: 'Confidentiality & NDAs',
    paragraphs: [
      'Both parties agree to keep non-public business, technical, financial, and customer information shared during a project strictly confidential and use it solely to perform obligations under the engagement.',
      'We are happy to sign a mutual Non-Disclosure Agreement (NDA) prior to reviewing proprietary codebases, internal datasets, or sensitive product roadmaps.',
    ],
  },
  {
    id: 'ai-disclaimer',
    number: '09',
    title: 'AI Solutions & Output Disclaimer',
    paragraphs: [
      'AI-powered systems (including chatbots, RAG pipelines, copilots, and autonomous agents) rely on probabilistic machine learning models. While we design guardrails, citations, and human-approval workflows to maximize accuracy:',
    ],
    bullets: [
      { text: 'AI outputs may occasionally be incomplete, inaccurate, or outdated and should not be relied upon without human review for legal, medical, financial, or high-stakes decisions.' },
      { text: 'Ongoing accuracy, latency, and pricing of third-party LLM providers (such as OpenAI, Anthropic, or Google) are controlled by those providers and outside our direct control.' },
      { text: 'You remain responsible for reviewing AI-generated communications, quotes, and automated actions before enabling autonomous production execution.' },
    ],
  },
  {
    id: 'third-party-services',
    number: '10',
    title: 'Third-Party Platforms & Hosting',
    paragraphs: [
      'Deliverables often integrate with third-party services such as Vercel, Neon, AWS, Cloudflare, WordPress, Stripe, Razorpay, WhatsApp Business API, or email/CRM platforms. ClownBros is not liable for downtime, pricing changes, API deprecations, account suspensions, or policy changes initiated by third-party vendors.',
    ],
  },
  {
    id: 'warranties-disclaimers',
    number: '11',
    title: 'Warranties & Disclaimers',
    paragraphs: [
      'Following launch, we typically include a post-launch bug-fix window (as specified in your SOW) to resolve defects directly attributable to our implementation. Changes made by third parties, client modifications, plugin conflicts, or hosting environment changes after handover are not covered under warranty.',
      'Except as expressly stated in a signed SOW, the Website and all content are provided "as is" and "as available" without warranties of any kind, whether express or implied, including implied warranties of merchantability, fitness for a particular purpose, or uninterrupted availability. We do not guarantee specific search engine rankings, traffic volume, AI citations, or revenue outcomes.',
    ],
  },
  {
    id: 'limitation-of-liability',
    number: '12',
    title: 'Limitation of Liability',
    paragraphs: [
      'To the maximum extent permitted by applicable law, ClownBros and its founders, team members, and contractors shall not be liable for any indirect, incidental, special, consequential, or punitive damages—including loss of profits, revenue, data, goodwill, or business interruption—arising out of or relating to your use of the Website or our services.',
      'In no event shall ClownBros’s total aggregate liability arising out of a client engagement exceed the total fees actually paid by you to ClownBros under the specific Statement of Work giving rise to the claim during the six (6) months preceding the event.',
    ],
  },
  {
    id: 'termination',
    number: '13',
    title: 'Termination & Cancellation',
    paragraphs: [
      'Either party may terminate a project engagement upon written notice if the other party commits a material breach that remains uncured for 14 days after written notice, or by mutual written agreement.',
      'Upon termination, the client shall pay for all work completed, milestones reached, and non-cancellable third-party expenses incurred up to the effective termination date. Delivered work paid for in full will be transferred accordingly.',
    ],
  },
  {
    id: 'governing-law',
    number: '14',
    title: 'Governing Law & Dispute Resolution',
    paragraphs: [
      'These Terms are governed by and construed in accordance with the laws of India, without regard to conflict-of-law principles.',
      'If a dispute arises, both parties agree to first make a good-faith effort to resolve it informally through direct discussion within 30 days of written notice. Failing resolution, the courts located in India having competent jurisdiction shall have exclusive authority to resolve the dispute.',
    ],
  },
  {
    id: 'changes-to-terms',
    number: '15',
    title: 'Updates to These Terms',
    paragraphs: [
      'We may revise these Terms from time to time to reflect evolving services or legal requirements. Updates take effect when posted on this page with a revised "Last Updated" date. Continued use of the Website or services after changes are posted constitutes acceptance of the updated Terms.',
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalDocumentPage
      badge="Terms & Conditions"
      titleLead="Terms &"
      titleAccent="Conditions."
      subtitle="Clear, fair terms governing the use of ClownBros’s website, client project engagements, payments, intellectual property ownership, and AI deliverables."
      effectiveDate="January 1, 2026"
      lastUpdated="December 31, 2026"
      alternateLabel="Privacy Policy"
      alternateHref="/privacy-policy"
      sections={TERMS_SECTIONS}
    />
  );
}
