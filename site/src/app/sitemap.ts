import type { MetadataRoute } from 'next';
import { getAllPosts, getAllPages, getMedia } from '@/lib/wordpress';
import { serviceAreas } from '@/lib/config';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cheapestcarinsurancetulsa.com').replace(/\/+$/, '');

// Purged legacy Glen Edwards / redirected slugs that must never appear in sitemap.xml
const EXCLUDED_PAGE_SLUGS = new Set([
  // Static routes owned by App Router
  'blog',
  'quote',
  'estimate',
  'faq',
  'about',
  'contact',
  'privacy',
  'terms',
  'sms-terms',
  'accessibility',
  'editorial-standards',
  'oklahoma-car-insurance-guide',
  'progressive-car-insurance',
  'home-insurance',
  'industry-news',
  'cheap-car-insurance-oklahoma',
  'cheap-car-insurance-near-me',
  'car-insurance-oklahoma-city',
  'coverage',
  'carriers',
  'tools',
  'tulsa-car-insurance-data',
  'review',
  ...serviceAreas.primary.filter((a) => a.slug !== 'tulsa').map((a) => `car-insurance-${a.slug}`),
  // Purged Glen Edwards / redirected / consolidated legacy pages
  'sms',
  'technology',
  'cheapest-auto-insurance-tulsa',
  'ok-uninsured-vehicle-program',
  'premium-vs-standard-car-insurance',
  'auto-insurance',
  'auto-insurance-in-oklahoma',
  'personal-insurance',
  'our-services',
  'boat-watercraft-insurance',
  'flood-insurance',
  'landlord-dwelling-insurance',
  'mobile-home-insurance',
  'motorcycle-insurance',
  'personal-umbrella-insurance',
  'renters-insurance',
  'individual-and-family-insurance',
  'apartment-building-owners-insurance',
  'auto-dealership-insurance',
  'business-owners-policy',
  'commercial-auto-insurance',
  'commercial-umbrella-insurance',
  'contractors-insurance',
  'professional-liability-insurance',
  'auto-body-shop-insurance',
  'bonds-insurance',
  'church-insurance',
  'commercial-property-insurance',
  'condo-association-insurance',
  'directors-officers-insurance',
  'workers-compensation-insurance',
  'customer-payment-and-claim-center',
  'auto-insurance-quote-request-form',
  'home-insurance-request-form',
  'boat-insurance-quote-request-form',
  'motorcycle-quote-request-form',
  'flood-insurance-request-form',
  'renters-insurance-quote-request-form',
  'landlord-insurance-request-form',
  'mobile-home-quote-request-form',
  'personal-umbrella-quote-request-form',
  'life-insurance-quote-request-form',
  'business-insurance-quote-request-form',
  'commercial-auto-insurance-quote-form',
  'commercial-property-quote-request-form',
  'contractors-quote-request-form',
  'professional-liability-quote-request-form',
  'workers-comp-quote-request-form',
  'auto-dealer-insurance-quote-request-form',
  'autobody-insurance-quote-request-form',
  'apartment-building-owners-quote-request-form',
  'condo-association-quote-request-form',
  'church-insurance-quote-form',
  'bond-quote-request-form',
  'directors-officers-quote-request-form',
  'add-a-vehicle-request-form',
  'add-driver-request-form',
  'remove-vehicle-request-form',
  'remove-driver-request-form',
  'change-of-address-request-form',
  'policy-change-request-form',
  'certificate-request-form',
  'claim-form-request',
]);

// Deterministic real last-modified dates (never new Date() per request)
const STATIC_ROUTES: Array<{
  path: string;
  lastModified: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
  images?: string[];
}> = [
  // Core conversion & hub pages
  { path: '/', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 1.0, images: [`${SITE_URL}/og-home.jpg`] },
  { path: '/quote', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/estimate', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/blog', lastModified: '2026-12-29', changeFrequency: 'daily', priority: 0.9 },
  { path: '/contact', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.9 },

  // Coverage pillars (/coverage/*)
  { path: '/coverage', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.95 },
  { path: '/coverage/liability', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/coverage/full-coverage', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/coverage/sr22', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/coverage/uninsured-motorist', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/coverage/non-owner', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/coverage/high-risk-dui', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/coverage/young-drivers', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },

  // Carrier comparisons, interactive tools & AEO data hub
  { path: '/carriers', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/tulsa-car-insurance-data', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9, images: [`${SITE_URL}/og-home.jpg`] },
  { path: '/tools', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/tools/oklahoma-coverage-calculator', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.85 },
  { path: '/tools/sr22-timeline-calculator', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.85 },

  // Core Oklahoma guides, intent & product pillars
  { path: '/oklahoma-car-insurance-guide', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.95, images: [`${SITE_URL}/og-home.jpg`] },
  { path: '/cheap-car-insurance-oklahoma', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/cheap-car-insurance-near-me', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/car-insurance-oklahoma-city', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/progressive-car-insurance', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.85 },
  { path: '/home-insurance', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/faq', lastModified: '2026-12-29', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/industry-news', lastModified: '2026-12-29', changeFrequency: 'daily', priority: 0.7 },

  // Tulsa Metro suburb location pages (8 cities; Tulsa is '/')
  ...serviceAreas.primary
    .filter((area) => area.slug !== 'tulsa')
    .map((area) => ({
      path: `/car-insurance-${area.slug}`,
      lastModified: '2026-12-29',
      changeFrequency: 'weekly' as const,
      priority: 0.85,
    })),

  // Trust & legal pages (/review is noindex and intentionally excluded)
  { path: '/about', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/editorial-standards', lastModified: '2026-12-29', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/privacy', lastModified: '2026-01-09', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms', lastModified: '2026-01-09', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/sms-terms', lastModified: '2026-01-09', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/accessibility', lastModified: '2026-01-09', changeFrequency: 'yearly', priority: 0.3 },
];

function safeDate(dateStr?: string): Date {
  if (!dateStr) return new Date('2026-12-29T00:00:00Z');
  const parsed = new Date(dateStr);
  return isNaN(parsed.getTime()) ? new Date('2026-12-29T00:00:00Z') : parsed;
}

function toAbsoluteImageUrl(raw?: string | null): string | undefined {
  if (!raw) return undefined;
  if (raw.startsWith('data:')) return undefined;
  if (raw.startsWith('http://') || raw.startsWith('https://')) {
    return raw.replace(/^http:\/\/(www\.)?cheapestcarinsurancetulsa\.com/i, SITE_URL);
  }
  return `${SITE_URL}${raw.startsWith('/') ? '' : '/'}${raw}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, pages] = await Promise.all([getAllPosts(), getAllPages()]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`,
    lastModified: safeDate(route.lastModified),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    ...(route.images && route.images.length > 0 ? { images: route.images } : {}),
  }));

  // Deduplicated, published-only blog posts with verified image URLs
  const seenPostSlugs = new Set<string>();
  const postEntries: MetadataRoute.Sitemap = [];

  for (const post of posts) {
    if (post.status !== 'publish') continue;
    if (!post.slug || seenPostSlugs.has(post.slug)) continue;
    if (post.slug.startsWith('review-')) continue;
    seenPostSlugs.add(post.slug);

    const media = post.featured_media ? await getMedia(post.featured_media) : null;
    const postWithImg = post as { featured_image?: { src?: string } };
    const imageUrl = toAbsoluteImageUrl(postWithImg.featured_image?.src || media?.source_url);

    postEntries.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: safeDate(post.modified || post.date),
      changeFrequency: 'monthly',
      priority: 0.75,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    });
  }

  // Only surviving, non-redirected, non-static published WP pages
  const seenPageSlugs = new Set<string>();
  const pageEntries: MetadataRoute.Sitemap = [];

  for (const page of pages) {
    if (page.status !== 'publish') continue;
    if (!page.slug || EXCLUDED_PAGE_SLUGS.has(page.slug) || seenPageSlugs.has(page.slug)) continue;
    seenPageSlugs.add(page.slug);

    const media = page.featured_media ? await getMedia(page.featured_media) : null;
    const imageUrl = toAbsoluteImageUrl(media?.source_url);

    pageEntries.push({
      url: `${SITE_URL}/${page.slug}`,
      lastModified: safeDate(page.modified || page.date),
      changeFrequency: 'monthly',
      priority: 0.75,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    });
  }

  return [...staticEntries, ...postEntries, ...pageEntries];
}
