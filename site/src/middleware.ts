import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Off-topic / placeholder blog posts permanently removed from the consumer auto insurance domain
const GONE_SLUGS = new Set([
  'motorworld-sydney-auto-show',
  'deepseek-r1-model',
  'the-ultimate-guide-to-self-care-daily-habits-to-boost-your-mood',
  'travel-like-a-pro',
  'how-to-plan-a-last-minute-weekend-getaway',
  'blog-post-title',
]);

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, '');
  const slug = pathname.startsWith('/blog/')
    ? pathname.slice('/blog/'.length)
    : pathname.slice(1);

  if (GONE_SLUGS.has(slug) || slug.startsWith('review-')) {
    return new NextResponse('410 Gone', {
      status: 410,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Robots-Tag': 'noindex',
        'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=604800',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/blog/:slug*',
    '/motorworld-sydney-auto-show',
    '/deepseek-r1-model',
    '/the-ultimate-guide-to-self-care-daily-habits-to-boost-your-mood',
    '/travel-like-a-pro',
    '/how-to-plan-a-last-minute-weekend-getaway',
    '/blog-post-title',
  ],
};
