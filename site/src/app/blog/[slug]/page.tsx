import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  getPostBySlug,
  getAllPostSlugs,
  getPublishedPosts,
  getMedia,
  getCategories,
} from '@/lib/wordpress';
import { getClusterRelatedPosts, getPillarForPost } from '@/lib/linkGraph';
import RelatedPosts from '@/components/RelatedPosts';
import WPContent, { extractH2Anchors, sanitizeWPContent } from '@/components/WPContent';
import AuthorByline from '@/components/AuthorByline';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import {
  buildArticleNode,
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildImageNode,
  buildWebPageNode,
  estimateWordCount,
  extractFaqsFromHtml,
  normalizeIsoDate,
  SCHEMA_IDS,
  SITE_URL,
  stripHtmlToText,
  VERIFIED_ENTITY,
} from '@/lib/schema';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  const unique = Array.from(new Set(slugs));
  return unique.map((slug) => ({ slug }));
}

function buildCompactMetaTitle(plainTitle: string): string {
  const clean = plainTitle.trim();
  if (clean.length <= 48) return `${clean} | CCI Tulsa`;
  if (clean.length <= 60) return clean;
  const sliced = clean.slice(0, 58);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > 36 ? sliced.slice(0, lastSpace) : sliced).replace(/[:\-–—,;\s]+$/, '');
}

function extractMetaDescription(html: string, maxLength: number = 155): string {
  const text = stripHtmlToText(html);
  if (text.length <= maxLength) return text;
  const sliced = text.substring(0, maxLength);
  const lastSpace = sliced.lastIndexOf(' ');
  return (lastSpace > maxLength - 30 ? sliced.substring(0, lastSpace) : sliced).trim() + '...';
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found', robots: { index: false, follow: false } };
  }

  const plainTitle = stripHtmlToText(post.title);
  const plainExcerpt = stripHtmlToText(post.excerpt || '');
  let description = post.meta_description?.trim() || plainExcerpt;
  if (!description || description.length < 50) {
    description = extractMetaDescription(post.content);
  }
  if (!description || description.length < 30) {
    description = `Learn about ${plainTitle.toLowerCase()} with guidance from licensed Tulsa auto insurance agents comparing ${carrierCount} Oklahoma carriers.`;
  }

  const featuredMedia = post.featured_media ? await getMedia(post.featured_media) : null;
  const ogImage = featuredMedia?.source_url
    ? {
        url: featuredMedia.source_url,
        width: featuredMedia.media_details?.width || 1200,
        height: featuredMedia.media_details?.height || 630,
        alt: featuredMedia.alt_text || plainTitle,
      }
    : undefined;

  return buildMetadata({
    title: buildCompactMetaTitle(plainTitle),
    absoluteTitle: true,
    description: description.slice(0, 158),
    path: `/blog/${slug}`,
    ogType: 'article',
    ogImage,
    publishedTime: normalizeIsoDate(post.date),
    modifiedTime: normalizeIsoDate(post.modified || post.date),
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const [featuredMedia, categories, allPublishedPosts] = await Promise.all([
    post.featured_media ? getMedia(post.featured_media) : null,
    getCategories(),
    getPublishedPosts(),
  ]);

  const relatedPosts = getClusterRelatedPosts(post, allPublishedPosts, 4);
  const matchedPillar = getPillarForPost(post);

  const postCategories = categories.filter((cat) => post.categories.includes(cat.id));
  const plainTitle = stripHtmlToText(post.title);
  const plainDescription =
    post.meta_description?.trim() ||
    stripHtmlToText(post.excerpt || '') ||
    extractMetaDescription(post.content);

  // Sanitize once on server so TOC anchors, wordCount, and FAQ extraction match rendered HTML 1:1
  const sanitizedHtml = sanitizeWPContent(post.content);
  const h2Anchors = extractH2Anchors(sanitizedHtml);
  const wordCount = estimateWordCount(sanitizedHtml);

  // Prefer explicit structured post.faqs[] (rendered visibly below); otherwise extract strict HTML FAQs
  const structuredFaqs = post.faqs && post.faqs.length > 0 ? post.faqs : [];
  const extractedHtmlFaqs = structuredFaqs.length === 0 ? extractFaqsFromHtml(sanitizedHtml) : [];
  const schemaFaqs = structuredFaqs.length > 0 ? structuredFaqs : extractedHtmlFaqs;
  const hasQuickAnswer = Boolean(
    post.quickAnswer || (post.keyTakeaways && post.keyTakeaways.length > 0)
  );
  const speakableSelectors = hasQuickAnswer
    ? ['h1', '.quick-answer', '[data-speakable="true"]']
    : ['h1'];

  const pageUrl = `${SITE_URL}/blog/${slug}`;
  const hasRealFeaturedImage = Boolean(featuredMedia?.source_url);
  const imageNode = hasRealFeaturedImage
    ? buildImageNode({
        pageUrl,
        src: featuredMedia!.source_url,
        width: featuredMedia!.media_details?.width || 1200,
        height: featuredMedia!.media_details?.height || 630,
        caption: featuredMedia!.alt_text || plainTitle,
      })
    : null;
  const primaryImageId = imageNode ? imageNode['@id'] : SCHEMA_IDS.defaultImage;

  const pageGraph = buildGraph([
    buildWebPageNode({
      path: `/blog/${slug}`,
      name: plainTitle,
      description: plainDescription,
      hasBreadcrumb: true,
      primaryImageId,
      datePublished: post.date,
      dateModified: post.modified || post.date,
      reviewedByFounder: true,
      speakableSelectors,
    }),
    buildBreadcrumbNode(pageUrl, [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: plainTitle, path: `/blog/${slug}` },
    ]),
    imageNode,
    buildArticleNode({
      pageUrl,
      type: 'BlogPosting',
      headline: plainTitle,
      description: plainDescription,
      imageId: primaryImageId,
      datePublished: post.date,
      dateModified: post.modified || post.date,
      wordCount,
      articleSection: postCategories.length
        ? postCategories.map((c) => c.name)
        : ['Oklahoma Auto Insurance'],
      speakableSelectors,
    }),
    buildFaqNode(pageUrl, schemaFaqs),
  ]);

  const readingMinutes = Math.max(2, Math.ceil(wordCount / 225));

  return (
    <article className="py-12 md:py-16">
      <JsonLd id="schema-page" data={pageGraph} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Visual Breadcrumb (JSON-LD already merged into unified @graph above) */}
        <nav className="mb-6" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-blue-600">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/blog" className="hover:text-blue-600">Blog</Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 truncate max-w-md">{plainTitle}</li>
          </ol>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            {postCategories.map((category) => (
              <span
                key={category.id}
                className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold"
              >
                {category.name}
              </span>
            ))}
            <span className="text-xs text-gray-500">
              {readingMinutes} min read &middot; {wordCount.toLocaleString()} words
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
            {plainTitle}
          </h1>
          <AuthorByline
            publishedDate={post.date}
            updatedDate={post.modified}
            showSchema={false}
            showReviewedBy={true}
            showFactCheck={true}
          />
        </header>

        {/* Featured Snippet Quick-Answer & Key Takeaways Box (when present on post) */}
        {(post.quickAnswer || (post.keyTakeaways && post.keyTakeaways.length > 0)) && (
          <section
            aria-label="Quick Answer"
            data-speakable="true"
            className="quick-answer mb-8 rounded-2xl bg-blue-50 border border-blue-200 border-l-4 border-l-blue-600 p-6"
          >
            <h2 className="text-base font-bold uppercase tracking-wide text-blue-900 mb-2">
              Quick Answer &amp; Key Takeaways
            </h2>
            {post.quickAnswer && (
              <p className="text-gray-800 leading-relaxed mb-3 font-medium">
                {post.quickAnswer}
              </p>
            )}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <ul className="space-y-1.5 text-sm text-gray-700 list-disc pl-5">
                {post.keyTakeaways.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Featured Image */}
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

        {/* Auto-Generated SSR Jump-Link Table of Contents (for SERP Sitelinks) */}
        {h2Anchors.length >= 3 && (
          <nav
            aria-label="Table of Contents"
            className="mb-10 rounded-xl bg-gray-50 border border-gray-200 p-5"
          >
            <h2 className="text-sm font-bold uppercase tracking-wide text-gray-900 mb-3">
              In This Guide
            </h2>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal list-inside">
              {h2Anchors.slice(0, 10).map((heading) => (
                <li key={heading.id} className="truncate">
                  <a href={`#${heading.id}`} className="text-blue-700 hover:underline">
                    {heading.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Main Article Body (SSR sanitized HTML) */}
        <WPContent
          html={post.content}
          className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:scroll-mt-24 prose-p:text-gray-700 prose-a:text-blue-700 prose-img:rounded-lg prose-table:text-sm"
        />

        {/* Structured SSR-Visible FAQ Section (when post carries explicit post.faqs[]) */}
        {structuredFaqs.length > 0 && (
          <section id="article-faq" className="mt-12 pt-10 border-t border-gray-200">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {structuredFaqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx < 2}
                  className="group border border-gray-200 rounded-xl bg-white open:bg-blue-50/20 open:border-blue-200"
                >
                  <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-4 font-semibold text-gray-900">
                    <span>{faq.question}</span>
                    <svg
                      className="w-5 h-5 text-gray-500 flex-shrink-0 transition-transform group-open:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-4 text-gray-700 leading-relaxed">
                    <p>{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Inline Quote CTA */}
        <section className="mt-12 rounded-2xl bg-gradient-to-br from-blue-900 to-blue-700 text-white p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">
            Compare {carrierCount} Oklahoma Carriers Side by Side
          </h2>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Get free, no-obligation personal auto quotes for 25/50/25 liability, full coverage, or SR-22 from a licensed Tulsa agency (OK License #{agencyConfig.oklahomaLicenseNumber}).
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="bg-white text-blue-900 px-7 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Get Your Free Online Quote
            </Link>
            <Link
              href="/estimate"
              className="border-2 border-white text-white px-7 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Try Rate Estimator
            </Link>
          </div>
        </section>

        {/* Author Bio Box (showSchema=false to avoid duplicating #founder) */}
        <AuthorByline
          publishedDate={post.date}
          updatedDate={post.modified}
          showSchema={false}
          variant="full"
          showReviewedBy={true}
          showFactCheck={true}
        />

        {/* Related Articles (Deterministic Circular Cluster Links — Zero Orphan Posts) */}
        <RelatedPosts posts={relatedPosts} />

        {/* Contextual Cluster Pillar Banner + Shared Coverage & City Hub Links */}
        <section className="mt-12 pt-8 border-t border-gray-200 space-y-8">
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-blue-800">
                Primary {matchedPillar.label} Resource
              </p>
              <p className="font-semibold text-gray-900 mt-0.5">{matchedPillar.pillarLabel}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={matchedPillar.pillarHref}
                className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
              >
                Explore Pillar Guide &rarr;
              </Link>
              <Link
                href={matchedPillar.secondaryHref}
                className="px-4 py-2 bg-white border border-blue-300 text-blue-800 text-sm font-semibold rounded-lg hover:bg-blue-100 transition-colors"
              >
                {matchedPillar.secondaryLabel}
              </Link>
            </div>
          </div>

          <CoveragePillarLinks variant="compact" includeTools={true} />
          <TulsaCityHubLinks variant="compact" showStatewide={true} />
        </section>

        {/* Compliance Disclosure & Footer Nav */}
        <footer className="mt-10 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 mb-6">
            {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}{' '}
            {VERIFIED_ENTITY.legalName} — Oklahoma License #{agencyConfig.oklahomaLicenseNumber}.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium">
              &larr; Back to All Insurance Guides
            </Link>
            <a
              href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              Call {agencyConfig.phone}
            </a>
          </div>
        </footer>
      </div>
    </article>
  );
}
