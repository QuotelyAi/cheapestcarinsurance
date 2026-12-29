import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPageBySlug, getAllPageSlugs, getMedia } from '@/lib/wordpress';
import WPContent, { extractH2Anchors, sanitizeWPContent } from '@/components/WPContent';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildImageNode,
  buildWebPageNode,
  extractFaqsFromHtml,
  SCHEMA_IDS,
  SITE_URL,
  stripHtmlToText,
} from '@/lib/schema';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';

interface Props {
  params: Promise<{ slug: string }>;
}

// Reserved routes handled by dedicated App Router segments
const RESERVED_ROUTES = new Set([
  'about',
  'accessibility',
  'admin',
  'api',
  'blog',
  'car-insurance-bixby',
  'car-insurance-broken-arrow',
  'car-insurance-collinsville',
  'car-insurance-glenpool',
  'car-insurance-jenks',
  'car-insurance-oklahoma-city',
  'car-insurance-owasso',
  'car-insurance-sand-springs',
  'car-insurance-sapulpa',
  'cheap-car-insurance-near-me',
  'cheap-car-insurance-oklahoma',
  'contact',
  'coverage',
  'editorial-standards',
  'estimate',
  'faq',
  'home',
  'home-insurance',
  'industry-news',
  'oklahoma-car-insurance-guide',
  'privacy',
  'progressive-car-insurance',
  'quote',
  'review',
  'sms-terms',
  'terms',
]);

function extractMetaDescription(html: string, maxLength: number = 155): string {
  const text = stripHtmlToText(html);
  if (text.length <= maxLength) return text;
  const sliced = text.substring(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > maxLength - 30 ? sliced.substring(0, lastSpace) : sliced).trim() + '...';
}

export async function generateStaticParams() {
  const slugs = await getAllPageSlugs();
  return Array.from(new Set(slugs))
    .filter((slug) => !RESERVED_ROUTES.has(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (RESERVED_ROUTES.has(slug)) {
    return {};
  }

  const page = await getPageBySlug(slug);

  if (!page) {
    return {
      title: 'Page Not Found',
      robots: { index: false, follow: false },
    };
  }

  const plainTitle = stripHtmlToText(page.title);
  const plainExcerpt = stripHtmlToText(page.excerpt || '');
  let description = plainExcerpt;
  if (!description || description.length < 50) {
    description = extractMetaDescription(page.content);
  }
  if (!description || description.length < 30) {
    description = `${plainTitle} — Oklahoma auto insurance information from ${agencyConfig.name}.`;
  }

  const featuredMedia = page.featured_media ? await getMedia(page.featured_media) : null;
  const ogImage = featuredMedia?.source_url
    ? {
        url: featuredMedia.source_url,
        width: featuredMedia.media_details?.width || 1200,
        height: featuredMedia.media_details?.height || 630,
        alt: featuredMedia.alt_text || plainTitle,
      }
    : undefined;

  return buildMetadata({
    title: plainTitle.length > 58 ? plainTitle.slice(0, 58).trim() : plainTitle,
    absoluteTitle: plainTitle.length > 42,
    description: description.slice(0, 158),
    path: `/${slug}`,
    ogType: 'website',
    ogImage,
  });
}

export default async function DynamicPage({ params }: Props) {
  const { slug } = await params;

  if (RESERVED_ROUTES.has(slug)) {
    notFound();
  }

  const page = await getPageBySlug(slug);

  if (!page) {
    notFound();
  }

  const featuredMedia = page.featured_media ? await getMedia(page.featured_media) : null;
  const plainTitle = stripHtmlToText(page.title);
  const plainDescription =
    stripHtmlToText(page.excerpt || '') || extractMetaDescription(page.content);

  const sanitizedHtml = sanitizeWPContent(page.content);
  const h2Anchors = extractH2Anchors(sanitizedHtml);
  const extractedFaqs = extractFaqsFromHtml(sanitizedHtml);

  const pageUrl = `${SITE_URL}/${slug}`;
  const imageNode = featuredMedia?.source_url
    ? buildImageNode({
        pageUrl,
        src: featuredMedia.source_url,
        width: featuredMedia.media_details?.width || 1200,
        height: featuredMedia.media_details?.height || 630,
        caption: featuredMedia.alt_text || plainTitle,
      })
    : null;
  const primaryImageId = imageNode ? imageNode['@id'] : SCHEMA_IDS.defaultImage;

  const pageGraph = buildGraph([
    buildWebPageNode({
      path: `/${slug}`,
      name: plainTitle,
      description: plainDescription,
      hasBreadcrumb: true,
      primaryImageId,
      datePublished: page.date,
      dateModified: page.modified || page.date,
      reviewedByFounder: true,
    }),
    buildBreadcrumbNode(pageUrl, [
      { name: 'Home', path: '/' },
      { name: plainTitle, path: `/${slug}` },
    ]),
    imageNode,
    buildFaqNode(pageUrl, extractedFaqs),
  ]);

  return (
    <div className="py-12 md:py-16">
      <JsonLd id="schema-page" data={pageGraph} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-blue-600">Home</Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">{plainTitle}</li>
          </ol>
        </nav>

        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {plainTitle}
          </h1>
        </header>

        {featuredMedia && (
          <div className="relative w-full h-64 md:h-96 mb-8 rounded-xl overflow-hidden bg-gray-100">
            <Image
              src={featuredMedia.source_url}
              alt={featuredMedia.alt_text || plainTitle}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
          </div>
        )}

        {h2Anchors.length >= 3 && (
          <nav
            aria-label="Table of Contents"
            className="mb-10 rounded-xl bg-gray-50 border border-gray-200 p-5"
          >
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-900 mb-3">
              On This Page
            </h2>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal list-inside">
              {h2Anchors.slice(0, 10).map((h) => (
                <li key={h.id} className="truncate">
                  <a href={`#${h.id}`} className="text-blue-700 hover:underline">
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <WPContent
          html={page.content}
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:scroll-mt-24 prose-p:text-gray-700 prose-a:text-blue-700 prose-img:rounded-lg"
        />

        {/* CTA Section */}
        <div className="mt-12 pt-8 border-t border-gray-200 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Compare {carrierCount} Oklahoma Carriers Online
          </h2>
          <p className="text-gray-600 mb-6">
            Get a free, no-obligation auto insurance quote from our licensed Tulsa agency (OK License #{agencyConfig.oklahomaLicenseNumber}).
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Get Your Free Quote
            </Link>
            <Link
              href="/oklahoma-car-insurance-guide"
              className="inline-block bg-white border-2 border-blue-600 text-blue-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Oklahoma Insurance Guide
            </Link>
          </div>
        </div>

        {/* Coverage Pillars, Service Areas & Disclosures */}
        <div className="mt-10 pt-8 border-t border-gray-200 space-y-6">
          <CoveragePillarLinks variant="compact" includeTools={true} />
          <TulsaCityHubLinks variant="compact" showStatewide={true} />
          <p className="text-xs text-gray-500">
            {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}
          </p>
        </div>
      </div>
    </div>
  );
}
