import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { checkRateLimit, getClientIp } from '@/lib/security';
import { FALLBACK_BLOG_POSTS } from '@/lib/blogFallback';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: Request) {
  try {
    const ip = getClientIp(request);
    const rateLimit = checkRateLimit(`blog-get:${ip}`, {
      maxRequests: 40,
      windowMs: 60 * 1000,
    });
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many requests.' },
        { status: 429, headers: { 'Retry-After': String(rateLimit.retryAfterSeconds) } }
      );
    }

    const url = new URL(request.url);
    const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit') ?? '24', 10), 1), 50);
    const offset = Math.max(parseInt(url.searchParams.get('offset') ?? '0', 10), 0);
    const category = url.searchParams.get('category')?.trim();

    const where = {
      published: true,
      ...(category && category !== 'All' ? { category } : {}),
    };

    try {
      if (db.blogPost) {
        const [posts, total] = await Promise.all([
        db.blogPost.findMany({
          where,
          orderBy: { publishedAt: 'desc' },
          take: limit,
          skip: offset,
          select: {
            id: true,
            slug: true,
            title: true,
            excerpt: true,
            coverImage: true,
            category: true,
            tags: true,
            authorName: true,
            featured: true,
            publishedAt: true,
          },
        }),
        db.blogPost.count({ where }),
      ]);

        return NextResponse.json(
          { success: true, posts, total, limit, offset },
          {
            headers: {
              'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
            },
          }
        );
      }
    } catch (dbErr) {
      console.error('Blog DB query failed, using fallback:', dbErr instanceof Error ? dbErr.message : 'DB error');
    }

    return NextResponse.json({
      success: true,
      posts: FALLBACK_BLOG_POSTS,
      total: FALLBACK_BLOG_POSTS.length,
      limit,
      offset,
    });
  } catch (error) {
    console.error('Error fetching blog posts:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json({ success: false, error: 'Failed to fetch blog posts' }, { status: 500 });
  }
}
