'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import FooterDevScene from '@/components/FooterDevScene';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'done'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('submitting');
    setTimeout(() => {
      setStatus('done');
      setEmail('');
    }, 600);
  };

  return (
    <footer className="bg-[var(--bg-ink)] text-[#F2EFE7] border-t border-white/12">
      <div className="studio-container pt-20 pb-12">
        <div className="relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/12">
          {/* Animated Coding Developer Scene in Bottom-Right Above Divider */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute bottom-0 right-0 z-0 opacity-50"
          >
            <FooterDevScene />
          </div>

          <div className="relative z-10 lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <Link href="/" className="inline-block">
                <img
                  src="/images/clownbros-logo-light.png"
                  alt="ClownBros — We Code. We Create. We Elevate."
                  className="h-24 sm:h-28 w-auto object-contain"
                />
              </Link>
              <p className="mt-5 text-sm text-[#9E9B93] max-w-sm leading-relaxed">
                Playful brand. Serious engineering. Unconventional execution. Independent digital engineering studio building products, software, and AI systems.
              </p>
            </div>

            <div>
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9B93] mb-3">
                Engineering Dispatch
              </div>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-sm">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Email for engineering dispatch"
                  className="min-w-0 flex-1 bg-white/8 border border-white/15 rounded-full px-4 py-2.5 text-sm text-[#F2EFE7] placeholder:text-[#9E9B93] focus:outline-none focus:border-[var(--accent-orange)] transition-colors"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="shrink-0 px-4 py-2.5 rounded-full bg-[var(--accent-orange)] text-[#F2EFE7] font-display text-xs font-medium hover:opacity-90 transition-opacity disabled:opacity-60"
                >
                  {status === 'submitting' ? '...' : 'Join'}
                </button>
              </form>
              {status === 'done' && (
                <p className="mt-2 font-mono-tech text-xs text-[var(--accent-orange)]">
                  Subscribed — monthly engineering notes only.
                </p>
              )}
            </div>
          </div>

          <div className="relative z-10 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9B93] mb-4">
                Capabilities
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/services" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">All Services</Link></li>
                <li><Link href="/services/web-development" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Web Development</Link></li>
                <li><Link href="/services/mobile-apps" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Mobile Apps</Link></li>
                <li><Link href="/services/ui-ux-design" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">UI/UX Design</Link></li>
                <li><Link href="/services/cloud-devops" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Cloud &amp; DevOps</Link></li>
                <li><Link href="/services/ai-solutions" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">AI Solutions</Link></li>
                <li><Link href="/services/seo-growth" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">SEO &amp; Growth</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9B93] mb-4">
                Company
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li><Link href="/case-studies" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Case Studies</Link></li>
                <li><Link href="/blog" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Blog</Link></li>
                <li><Link href="/about" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">About</Link></li>
                <li><Link href="/process" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Process</Link></li>
                <li><Link href="/trust" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Trust &amp; Security</Link></li>
                <li><Link href="/careers" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Careers</Link></li>
                <li><Link href="/contact" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">Contact</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#9E9B93] mb-4">
                Direct Line
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="mailto:singhmohit101103@gmail.com" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">
                    singhmohit101103@gmail.com
                  </a>
                </li>
                <li>
                  <a href="tel:7303061282" className="text-[#F2EFE7]/85 hover:text-[var(--accent-orange)] transition-colors">
                    +91 73030 61282
                  </a>
                </li>
                <li className="pt-2 flex flex-wrap items-center gap-3.5">
                  <a
                    href="https://github.com/intruder9211/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ClownBros on GitHub"
                    className="text-white hover:scale-110 transition-transform"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/clownbros/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ClownBros on LinkedIn"
                    className="text-[#0A66C2] hover:scale-110 transition-transform"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                  <a
                    href="https://x.com/clownbros2"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ClownBros on X"
                    className="text-white hover:scale-110 transition-transform"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.youtube.com/@clownbros2"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ClownBros on YouTube"
                    className="text-[#FF0000] hover:scale-110 transition-transform"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com/clownbros"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ClownBros on Instagram"
                    className="text-[#E4405F] hover:scale-110 transition-transform"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                    </svg>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9E9B93]">
          <p>&copy; {new Date().getFullYear()} ClownBros Digital Ltd. Remote / Global Engineering.</p>
          <div className="flex items-center gap-6">
            <Link href="/trust" className="hover:text-[#F2EFE7] transition-colors">
              Privacy &amp; NDAs
            </Link>
            <Link href="/trust" className="hover:text-[#F2EFE7] transition-colors">
              IP &amp; Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
