import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import { db } from '@/lib/db';
import HeroFrame from '@/components/HeroFrame';
import StudioCTA from '@/components/StudioCTA';
import { FALLBACK_BLOG_POSTS, type BlogPostItem } from '@/lib/blogFallback';

export const dynamic = 'force-dynamic';

async function getPostBySlug(slug: string): Promise<BlogPostItem | null> {
  try {
    if (db.blogPost) {
      const post = await db.blogPost.findFirst({
        where: { slug, published: true },
        select: {
          id: true,
          slug: true,
          title: true,
          excerpt: true,
          content: true,
          coverImage: true,
          category: true,
          tags: true,
          authorName: true,
          featured: true,
          publishedAt: true,
        },
      });
      if (post) {
        return {
          ...post,
          publishedAt: post.publishedAt.toISOString(),
        };
      }
    }
  } catch (err) {
    console.error('Failed to query single blog post:', err instanceof Error ? err.message : 'DB error');
  }

  return FALLBACK_BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: 'Article Not Found | ClownBros' };
  }
  const url = `https://clownbros.com/blog/${post.slug}`;
  return {
    title: `${post.title} | ClownBros`,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.authorName],
      images: post.coverImage ? [{ url: post.coverImage, alt: post.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default async function SingleBlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const dateLabel = new Date(post.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
  const wordCount = post.content.split(/\s+/).filter(Boolean).length;
  const readMinutes = Math.max(1, Math.ceil(wordCount / 200));
  const rawBlocks = post.content.split(/\n\n+/);

  const inlineImages: { src: string; alt: string }[] = [];
  const textBlocks: string[] = [];

  for (const block of rawBlocks) {
    const trimmed = block.trim();
    const imgMatch = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(trimmed);
    if (imgMatch) {
      inlineImages.push({ src: imgMatch[2], alt: imgMatch[1] || post.title });
    } else if (trimmed) {
      textBlocks.push(trimmed);
    }
  }

  return (
    <main>
      <HeroFrame
        bgImage={post.coverImage || '/images/hero-services-real.jpg'}
        bgAlt={post.title}
      >
        <div className="flex items-center gap-2 font-mono-tech text-xs text-[#F2EFE7]/70 mb-6">
          <Link href="/blog" className="hover:text-[#F15A3B] inline-flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Articles</span>
          </Link>
          <span>/</span>
          <span className="text-[#F15A3B]">{post.category}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.06] max-w-4xl">
          {post.title}
        </h1>

        <div className="mt-6 flex flex-wrap items-center gap-4 font-mono-tech text-xs text-[#F2EFE7]/75">
          <span className="inline-flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#F15A3B]" />
            {post.authorName}
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#F15A3B]" />
            {dateLabel}
          </span>
          <span>·</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#F15A3B]" />
            {readMinutes} min read
          </span>
        </div>
      </HeroFrame>

      {/* Article Body (Left: Editorial Text, Right: Visual Gallery) */}
      <article
        style={{ backgroundColor: 'var(--bg-s1)' }}
        className="text-[var(--text-ink)] py-14 sm:py-20"
      >
        <div className="studio-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Div: Article Content */}
            <div className={inlineImages.length > 0 ? 'lg:col-span-7' : 'lg:col-span-8 lg:col-start-3'}>
              <p className="font-serif-editorial text-xl sm:text-2xl leading-relaxed text-[var(--text-ink)] pb-8 mb-8 border-b border-[var(--border-hairline)]">
                {post.excerpt}
              </p>

              <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[var(--text-ink)]/90">
                {textBlocks.map((trimmed, i) => {
                  if (trimmed.startsWith('## ')) {
                    return (
                      <h2 key={i} className="font-display text-2xl sm:text-3xl font-semibold pt-6 text-[var(--text-ink)]">
                        {trimmed.replace(/^##\s+/, '')}
                      </h2>
                    );
                  }
                  if (trimmed.startsWith('### ')) {
                    return (
                      <h3 key={i} className="font-display text-xl font-semibold pt-3 text-[var(--text-ink)]">
                        {trimmed.replace(/^###\s+/, '')}
                      </h3>
                    );
                  }
                  if (trimmed.startsWith('- ')) {
                    const items = trimmed.split('\n').map((line) => line.replace(/^-\s+/, '').trim());
                    return (
                      <ul key={i} className="space-y-2 pl-5 list-disc text-[var(--text-muted)]">
                        {items.map((it) => (
                          <li key={it}>{it}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={i} className="text-[var(--text-muted)]">
                      {trimmed}
                    </p>
                  );
                })}
              </div>

              {post.tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech text-xs px-3 py-1 rounded-full bg-[var(--bg-s2)] border border-[var(--border-hairline)] text-[var(--text-muted)]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-10">
                <Link href="/blog" className="btn-studio-outline !py-2.5 !px-5 !text-xs">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to All Articles</span>
                </Link>
              </div>
            </div>

            {/* Right Div: Stacked Article Images */}
            {inlineImages.length > 0 && (
              <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
                {inlineImages.map((img, idx) => (
                  <div
                    key={img.src + idx}
                    className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-s2)] shadow-sm"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={720}
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ))}
              </aside>
            )}
          </div>
        </div>
      </article>

      <StudioCTA />
    </main>
  );
}
