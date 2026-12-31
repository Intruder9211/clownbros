import type { Metadata } from 'next';

export interface PageSeoConfig {
  focusKeyphrase: string;
  keyphraseSynonyms: string[];
  title: string;
  description: string;
  path: string;
}

export const PAGE_SEO = {
  home: {
    focusKeyphrase: 'custom software and AI engineering studio',
    keyphraseSynonyms: [
      'web and mobile app development agency',
      'custom AI agents and automation studio',
      'Next.js and AI product studio',
    ],
    title: 'ClownBros | Custom Software, Websites, Apps & AI Engineering Studio',
    description:
      'ClownBros builds custom websites, mobile apps, and production AI systems—chatbots, RAG, copilots, and workflow automation—under one roof.',
    path: '/',
  },
  about: {
    focusKeyphrase: 'about ClownBros engineering studio',
    keyphraseSynonyms: [
      'custom digital product studio team',
      'software and AI engineering agency India',
      'how ClownBros works',
    ],
    title: 'About ClownBros | Engineering-First Websites, Apps & AI Studio',
    description:
      'Meet ClownBros: a senior engineering and design studio building fast websites, mobile apps, and private AI systems tailored to your business.',
    path: '/about',
  },
  blog: {
    focusKeyphrase: 'AI and web engineering blog',
    keyphraseSynonyms: [
      'WordPress AI plugin tutorials',
      'custom software engineering insights',
      'ClownBros engineering articles',
    ],
    title: 'Blog | ClownBros Engineering, AI Workflows & Web Architecture',
    description:
      'Practical guides on AI-assisted development, custom WordPress plugins, Next.js architecture, and modern web engineering from ClownBros.',
    path: '/blog',
  },
  'case-studies': {
    focusKeyphrase: 'software and web development case studies',
    keyphraseSynonyms: [
      'client website and app portfolio',
      'custom digital product case studies',
      'ClownBros client work',
    ],
    title: 'Case Studies | Real Websites, Apps & Platforms Built by ClownBros',
    description:
      'Explore client engagements and production platforms built by ClownBros—from custom e-commerce and travel portals to enterprise web systems.',
    path: '/case-studies',
  },
  contact: {
    focusKeyphrase: 'contact ClownBros studio',
    keyphraseSynonyms: [
      'hire web and AI development agency',
      'start a software project inquiry',
      'book a consultation with ClownBros',
    ],
    title: 'Contact ClownBros | Start Your Website, App or AI Project',
    description:
      'Share your project brief with ClownBros. Get a clear scope, timeline, and estimate for your custom website, mobile app, or AI automation.',
    path: '/contact',
  },
  process: {
    focusKeyphrase: 'software development process',
    keyphraseSynonyms: [
      'how we build websites and AI apps',
      'product design and engineering workflow',
      'ClownBros delivery process',
    ],
    title: 'Our Process | From Idea & Figma to Production Launch | ClownBros',
    description:
      'See how ClownBros takes projects from discovery and UI/UX design to full-stack engineering, QA testing, and production deployment.',
    path: '/process',
  },
  services: {
    focusKeyphrase: 'web app and AI development services',
    keyphraseSynonyms: [
      'full-stack software development services',
      'UI UX design and AI automation agency',
      'custom digital solutions under one roof',
    ],
    title: 'Services | Websites, Mobile Apps, UI/UX, SEO & AI Solutions | ClownBros',
    description:
      'Explore all ClownBros services: custom web development, iOS & Android apps, UI/UX design, SEO growth, and private AI automation.',
    path: '/services',
  },
  'services/ai-solutions': {
    focusKeyphrase: 'custom AI solutions for business',
    keyphraseSynonyms: [
      'AI chatbots agents and RAG systems',
      'business workflow AI automation',
      'private on-premise AI development',
    ],
    title: 'AI Solutions | Chatbots, Agents, RAG & Data Copilots | ClownBros',
    description:
      '24/7 customer chatbots, AI data copilots, autonomous workflow agents, and private RAG systems trained on your business data.',
    path: '/services/ai-solutions',
  },
  'services/web-development': {
    focusKeyphrase: 'custom web development agency',
    keyphraseSynonyms: [
      'Next.js and React web development',
      'high-converting business websites',
      'custom web applications and portals',
    ],
    title: 'Web Development | Fast, Custom Websites & Web Apps | ClownBros',
    description:
      'Custom-engineered websites, SaaS dashboards, and online stores built with Next.js for speed, SEO, and clean maintainability.',
    path: '/services/web-development',
  },
  'services/mobile-apps': {
    focusKeyphrase: 'custom mobile app development',
    keyphraseSynonyms: [
      'iOS and Android app development studio',
      'React Native cross-platform apps',
      'business mobile application engineering',
    ],
    title: 'Mobile App Development | iOS & Android Apps | ClownBros',
    description:
      'Native-feel iOS and Android mobile apps built from one shared codebase with real-time sync, push notifications, and smooth UX.',
    path: '/services/mobile-apps',
  },
  'services/ui-ux-design': {
    focusKeyphrase: 'UI UX design studio',
    keyphraseSynonyms: [
      'product interface and Figma design',
      'web and mobile app UX design',
      'design systems and prototyping',
    ],
    title: 'UI/UX Design | Clean, High-Converting Product Interfaces | ClownBros',
    description:
      'User-centered UI/UX design in Figma—from wireframes and design systems to interactive prototypes ready for production.',
    path: '/services/ui-ux-design',
  },
  'services/seo-growth': {
    focusKeyphrase: 'technical SEO and growth services',
    keyphraseSynonyms: [
      'search engine optimization for websites',
      'AEO and structured data optimization',
      'organic lead generation and performance',
    ],
    title: 'SEO & Growth | Technical SEO, AEO & Lead Generation | ClownBros',
    description:
      'Technical SEO, Core Web Vitals, schema markup, and Answer Engine Optimization (AEO) to help your business rank and convert.',
    path: '/services/seo-growth',
  },
  trust: {
    focusKeyphrase: 'security and reliability standards',
    keyphraseSynonyms: [
      'data privacy and AI security',
      'enterprise web security practices',
      'ClownBros trust and compliance',
    ],
    title: 'Trust & Security | Data Privacy & Engineering Standards | ClownBros',
    description:
      'Learn how ClownBros protects your data with strict access controls, encrypted infrastructure, and private AI deployment options.',
    path: '/trust',
  },
  'privacy-policy': {
    focusKeyphrase: 'ClownBros privacy policy',
    keyphraseSynonyms: [
      'data protection and privacy notice',
      'how ClownBros handles personal data',
      'website and AI chatbot privacy policy',
    ],
    title: 'Privacy Policy | Data Protection & User Rights | ClownBros',
    description:
      'Read how ClownBros collects, uses, stores, and protects your personal information across our website, project inquiries, and AI assistant.',
    path: '/privacy-policy',
  },
  terms: {
    focusKeyphrase: 'ClownBros terms and conditions',
    keyphraseSynonyms: [
      'terms of service for web and AI projects',
      'client IP ownership and payment terms',
      'service agreement and legal terms',
    ],
    title: 'Terms & Conditions | Service Agreement & IP Rights | ClownBros',
    description:
      'Review the Terms & Conditions governing ClownBros website usage, project engagements, intellectual property ownership, payments, and liability.',
    path: '/terms',
  },
} as const satisfies Record<string, PageSeoConfig>;

export type PageSeoKey = keyof typeof PAGE_SEO;

export function buildPageMetadata(key: PageSeoKey): Metadata {
  const cfg = PAGE_SEO[key];
  return {
    title: cfg.title,
    description: cfg.description,
    keywords: [cfg.focusKeyphrase, ...cfg.keyphraseSynonyms],
    alternates: {
      canonical: `https://clownbros.com${cfg.path}`,
    },
    openGraph: {
      title: cfg.title,
      description: cfg.description,
      url: `https://clownbros.com${cfg.path}`,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: cfg.title,
      description: cfg.description,
    },
  };
}
