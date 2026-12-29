import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, authoritativeSources, carrierCount } from '@/lib/config';
import { getAllNews, NewsArticle, getSourceDisplayName, getSourceColor } from '@/lib/news';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildGraph,
  buildWebPageNode,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/industry-news';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Auto Insurance Industry News | Oklahoma & National Coverage Updates',
  absoluteTitle: true,
  description:
    'Stay informed with the latest auto insurance industry news from Progressive, GEICO, and Insurance Journal—covering Oklahoma insurance updates, rate trends, weather claims, and carrier changes.',
  path: PAGE_PATH,
  keywords: [
    'auto insurance industry news',
    'oklahoma car insurance news',
    'tulsa auto insurance rate changes',
    'progressive newsroom updates',
    'geico press releases',
    'insurance journal oklahoma',
  ],
});

// Revalidate every hour
export const revalidate = 3600;

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

function formatRelativeDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  return formatDate(dateStr);
}

function safeIsoDate(dateStr: string): string | undefined {
  const parsed = new Date(dateStr);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed.toISOString();
}

function NewsCard({ article, featured = false }: { article: NewsArticle; featured?: boolean }) {
  const sourceColor = getSourceColor(article.source);
  const sourceName = getSourceDisplayName(article.source);
  const isoDate = safeIsoDate(article.pubDate);

  if (featured) {
    return (
      <article className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow">
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${sourceColor}`}>
              {sourceName}
            </span>
            {article.category && (
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                {article.category}
              </span>
            )}
            <time dateTime={isoDate} className="text-sm text-gray-500">
              {formatRelativeDate(article.pubDate)}
            </time>
          </div>
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4 hover:text-blue-700 transition-colors">
            <a href={article.link} target="_blank" rel="noopener noreferrer">
              {article.title}
            </a>
          </h3>
          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
            {article.description}
          </p>
          <a
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Read Full Article
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-300 transition-all p-5 flex flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className={`px-2 py-0.5 rounded text-xs font-semibold ${sourceColor}`}>
            {sourceName}
          </span>
          <time dateTime={isoDate} className="text-xs text-gray-500">
            {formatRelativeDate(article.pubDate)}
          </time>
        </div>
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 hover:text-blue-700 transition-colors">
          <a href={article.link} target="_blank" rel="noopener noreferrer">
            {article.title}
          </a>
        </h3>
        <p className="text-sm text-gray-600 line-clamp-3 mb-4">
          {article.description}
        </p>
      </div>
      <a
        href={article.link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-blue-700 font-semibold hover:text-blue-800 inline-flex items-center gap-1"
      >
        Read more
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </a>
    </article>
  );
}

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    type: 'CollectionPage',
    name: 'Auto Insurance Industry News | Oklahoma & National Coverage Updates',
    description:
      'Curated feed of auto insurance news from Insurance Journal, Progressive Newsroom, and GEICO Press Releases covering Oklahoma market trends, carrier updates, and rate factors.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2025-01-15',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Industry News', path: PAGE_PATH },
  ]),
]);

export default async function IndustryNewsPage() {
  const allNews = await getAllNews();

  // Separate by source for the sidebar
  const progressiveNews = allNews.filter((a) => a.source === 'progressive');
  const geicoNews = allNews.filter((a) => a.source === 'geico');
  const ijNews = allNews.filter((a) => a.source === 'insurance-journal');

  const featuredArticle = allNews[0];
  const restArticles = allNews.slice(1);

  return (
    <div className="bg-gray-50 min-h-screen">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* Hero Header */}
      <header className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center space-x-2 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium">Industry News</li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-600/60 border border-blue-400/40 text-xs font-semibold uppercase tracking-wider text-blue-100 mb-3">
              Updated Hourly &middot; Oklahoma &amp; National Market Feed
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Auto Insurance Industry News
            </h1>
            <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
              Track the latest announcements from Progressive, GEICO, and Insurance Journal—covering auto insurance rate filings, storm claims, and Oklahoma coverage trends.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Grid */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Column */}
            <div className="lg:col-span-2 space-y-8">
              {/* Featured Article */}
              {featuredArticle && (
                <section aria-labelledby="latest-news-heading">
                  <h2
                    id="latest-news-heading"
                    className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"
                  >
                    <span className="w-1 h-6 bg-blue-600 rounded" aria-hidden="true"></span>
                    Latest Featured Story
                  </h2>
                  <NewsCard article={featuredArticle} featured />
                </section>
              )}

              {/* More Articles */}
              <section aria-labelledby="more-headlines-heading">
                <h2
                  id="more-headlines-heading"
                  className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <span className="w-1 h-6 bg-blue-600 rounded" aria-hidden="true"></span>
                  More Industry Headlines
                </h2>
                {restArticles.length > 0 ? (
                  <div className="grid gap-4 md:grid-cols-2">
                    {restArticles.slice(0, 10).map((article) => (
                      <NewsCard key={article.id} article={article} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-xl border border-gray-200 p-6 text-gray-600 text-sm">
                    Live news feeds refresh automatically every hour. Meanwhile, explore our{' '}
                    <Link href="/carriers" className="text-blue-700 font-semibold underline">
                      {carrierCount}-Carrier Oklahoma Comparison Hub
                    </Link>{' '}
                    or read our latest local guides on the{' '}
                    <Link href="/blog" className="text-blue-700 font-semibold underline">
                      Tulsa Car Insurance Blog
                    </Link>
                    .
                  </div>
                )}
              </section>

              {/* Source Attribution */}
              <section
                aria-labelledby="news-sources-heading"
                className="bg-blue-50 border border-blue-100 rounded-xl p-6"
              >
                <h2 id="news-sources-heading" className="font-bold text-blue-950 mb-2 text-base">
                  About Our News Sources &amp; Editorial Transparency
                </h2>
                <p className="text-sm text-blue-900 leading-relaxed">
                  Headlines are aggregated hourly from{' '}
                  <a
                    href="https://www.insurancejournal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium hover:no-underline"
                  >
                    Insurance Journal
                  </a>
                  ,{' '}
                  <a
                    href="https://progressive.mediaroom.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium hover:no-underline"
                  >
                    Progressive Newsroom
                  </a>
                  , and{' '}
                  <a
                    href="https://www.geico.com/about/pressreleases/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-medium hover:no-underline"
                  >
                    GEICO Press Releases
                  </a>
                  . All external articles remain the property of their respective publishers and link directly to the original source. Curated by {agencyConfig.name} (Oklahoma Insurance Department License #{agencyConfig.oklahomaLicenseNumber}).
                </p>
              </section>
            </div>

            {/* Sidebar */}
            <aside aria-label="Carrier News Feeds and Local Resources" className="space-y-6">
              {/* CTA */}
              <div className="bg-gradient-to-br from-blue-700 to-blue-900 rounded-xl p-6 text-white shadow-sm">
                <h2 className="text-xl font-bold mb-2">Rate Hike in the News?</h2>
                <p className="text-blue-100 mb-4 text-sm leading-relaxed">
                  Compare Progressive, GEICO, and {carrierCount - 2} other Oklahoma carriers in one free quote with our licensed Tulsa agents.
                </p>
                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/quote"
                    className="inline-flex items-center justify-center gap-2 bg-white text-blue-900 px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-50 transition-colors text-sm"
                  >
                    Compare {carrierCount} Carriers Free
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                  <Link
                    href="/carriers"
                    className="inline-flex items-center justify-center border border-white/50 text-white px-5 py-2 rounded-lg font-medium hover:bg-white/10 transition-colors text-sm"
                  >
                    View Carrier Comparison Table
                  </Link>
                </div>
              </div>

              {/* Progressive News */}
              {progressiveNews.length > 0 && (
                <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                  <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-base">
                    <span
                      className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      aria-hidden="true"
                    >
                      P
                    </span>
                    Progressive News
                  </h2>
                  <ul className="space-y-3">
                    {progressiveNews.slice(0, 3).map((article) => (
                      <li key={article.id}>
                        <a
                          href={article.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-800 hover:text-blue-700 line-clamp-2 block font-medium"
                        >
                          {article.title}
                        </a>
                        <time
                          dateTime={safeIsoDate(article.pubDate)}
                          className="text-xs text-gray-500"
                        >
                          {formatRelativeDate(article.pubDate)}
                        </time>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* GEICO News */}
              {geicoNews.length > 0 && (
                <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                  <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-base">
                    <span
                      className="w-7 h-7 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      aria-hidden="true"
                    >
                      G
                    </span>
                    GEICO News
                  </h2>
                  <ul className="space-y-3">
                    {geicoNews.slice(0, 3).map((article) => (
                      <li key={article.id}>
                        <a
                          href={article.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-800 hover:text-blue-700 line-clamp-2 block font-medium"
                        >
                          {article.title}
                        </a>
                        <time
                          dateTime={safeIsoDate(article.pubDate)}
                          className="text-xs text-gray-500"
                        >
                          {formatRelativeDate(article.pubDate)}
                        </time>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Insurance Journal Highlights */}
              {ijNews.length > 0 && (
                <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                  <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-base">
                    <span
                      className="w-7 h-7 bg-amber-600 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      aria-hidden="true"
                    >
                      IJ
                    </span>
                    Insurance Journal Briefs
                  </h2>
                  <ul className="space-y-3">
                    {ijNews.slice(0, 3).map((article) => (
                      <li key={article.id}>
                        <a
                          href={article.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-gray-800 hover:text-blue-700 line-clamp-2 block font-medium"
                        >
                          {article.title}
                        </a>
                        <time
                          dateTime={safeIsoDate(article.pubDate)}
                          className="text-xs text-gray-500"
                        >
                          {formatRelativeDate(article.pubDate)}
                        </time>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Quick Resources */}
              <nav
                aria-label="Oklahoma Insurance Guides and Regulatory Links"
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-5"
              >
                <h2 className="font-bold text-gray-900 mb-4 text-base">Oklahoma Resources</h2>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link href="/carriers" className="text-blue-700 hover:underline font-medium">
                      Compare {carrierCount} Oklahoma Carriers
                    </Link>
                  </li>
                  <li>
                    <Link href="/coverage/high-risk-dui" className="text-blue-700 hover:underline font-medium">
                      High-Risk, DUI &amp; Bad Credit Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/coverage/young-drivers" className="text-blue-700 hover:underline font-medium">
                      Teen &amp; Young Driver Insurance Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/oklahoma-car-insurance-guide" className="text-blue-700 hover:underline font-medium">
                      Oklahoma Car Insurance Guide
                    </Link>
                  </li>
                  <li>
                    <Link href="/faq" className="text-blue-700 hover:underline font-medium">
                      Oklahoma Auto Insurance FAQ
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="text-blue-700 hover:underline font-medium">
                      Tulsa Car Insurance Blog
                    </Link>
                  </li>
                  <li>
                    <a
                      href={authoritativeSources.oid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline font-medium"
                    >
                      Oklahoma Insurance Department (oid.ok.gov)
                    </a>
                  </li>
                </ul>
              </nav>
            </aside>
          </div>
        </div>
      </div>

      {/* Hub-and-Spoke Internal Link Modules */}
      <CoveragePillarLinks currentHref={PAGE_PATH} />
      <TulsaCityHubLinks />
    </div>
  );
}
