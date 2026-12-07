'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Calendar, User } from 'lucide-react';
import HeroFrame from '@/components/HeroFrame';
import StudioCTA from '@/components/StudioCTA';
import { FALLBACK_BLOG_POSTS, type BlogPostItem } from '@/lib/blogFallback';

const CATEGORIES = ['All', 'Engineering', 'AI', 'Architecture', 'Design'];

export default function BlogArchivePage() {
  const [posts, setPosts] = useState<BlogPostItem[]>(FALLBACK_BLOG_POSTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetch('/api/blog', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (mounted && data?.success && Array.isArray(data.posts) && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filteredPosts =
    selectedCategory === 'All'
      ? posts
      : posts.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <main>
      <HeroFrame bgImage="/images/hero-contact-brief.jpg" bgAlt="ClownBros Engineering Journal">
        <span className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[#F15A3B] block mb-4">
          Engineering Journal
        </span>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.03]">
              Notes from the{' '}
              <span className="font-serif-editorial italic font-normal text-[#F15A3B]">
                build room.
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-base leading-relaxed">
              Deep dives on software architecture, AI workflows, performance engineering, and modern product delivery.
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-8 flex flex-nowrap md:flex-wrap overflow-x-auto no-scrollbar gap-2 -mx-1 px-1 pb-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full font-display text-xs font-medium border transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#F15A3B] text-[#F2EFE7] border-[#F15A3B]'
                  : 'bg-white/5 text-[#F2EFE7]/80 border-white/20 hover:border-white/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </HeroFrame>

      {/* Blog Cards Grid */}
      <section
        style={{ backgroundColor: 'var(--bg-s3)' }}
        className="text-[var(--text-ink)] py-16 sm:py-24"
      >
        <div className="studio-container">
          {loading && posts.length === 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-[380px] rounded-[24px] bg-[var(--bg-s1)]/60 animate-pulse border border-[var(--border-hairline)]" />
              ))}
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="p-12 rounded-3xl bg-[var(--bg-s1)] border border-[var(--border-hairline)] text-center">
              <p className="font-display text-xl font-semibold">No articles in {selectedCategory} yet.</p>
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="mt-4 btn-studio-primary !py-2.5 !px-5 !text-xs"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredPosts.map((post) => {
                const dateLabel = new Date(post.publishedAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                });

                return (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="group relative overflow-hidden rounded-[26px] bg-[var(--bg-s1)] border border-[var(--border-hairline)] hover:border-[var(--accent-orange)]/70 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between min-h-[400px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-orange)]"
                  >
                    {/* Cover Image with Zoom + Hover Dark Excerpt Overlay */}
                    <div className="relative h-56 w-full overflow-hidden bg-[#171817]">
                      <Image
                        src={post.coverImage || '/images/hero-services-real.jpg'}
                        alt={post.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        className="absolute inset-0 transition-opacity duration-300"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(23,24,23,0.15) 0%, rgba(23,24,23,0.75) 100%)',
                        }}
                      />

                      {/* Hover Excerpt Reveal */}
                      <div className="absolute inset-0 bg-[#171817]/88 backdrop-blur-[2px] p-6 flex flex-col justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#F15A3B] mb-2">
                          Quick Excerpt
                        </span>
                        <p className="text-sm text-[#F2EFE7]/90 leading-relaxed line-clamp-4">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Top Category Badge */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="font-mono-tech text-[10px] uppercase tracking-wider px-3 py-1 rounded-full bg-[#171817]/80 text-[#F2EFE7] border border-white/15 backdrop-blur-sm">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <div className="flex items-center gap-3 font-mono-tech text-[11px] text-[var(--text-muted)] mb-2.5">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-[var(--accent-orange)]" />
                            {dateLabel}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1 truncate">
                            <User className="w-3 h-3" />
                            {post.authorName}
                          </span>
                        </div>
                        <h2 className="font-display text-xl font-semibold leading-snug text-[var(--text-ink)] group-hover:text-[var(--accent-orange)] transition-colors">
                          {post.title}
                        </h2>
                      </div>

                      <div className="pt-4 border-t border-[var(--border-hairline)] flex items-center justify-between">
                        <span className="font-mono-tech text-xs font-medium text-[var(--text-ink)] group-hover:text-[var(--accent-orange)] transition-colors">
                          Read Article
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent-orange)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <StudioCTA />
    </main>
  );
}
