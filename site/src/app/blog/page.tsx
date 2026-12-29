import { Metadata } from 'next';
import Link from 'next/link';
import { getPublishedPosts } from '@/lib/wordpress';
import { classifyPostCluster, TOPIC_CLUSTERS, type TopicClusterId } from '@/lib/linkGraph';
import PostCard from '@/components/PostCard';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildGraph,
  buildItemListNode,
  buildWebPageNode,
  SCHEMA_IDS,
  SITE_URL,
  stripHtmlToText,
} from '@/lib/schema';

interface Props {
  searchParams: Promise<{ page?: string; q?: string; topic?: string }>;
}

const CLUSTER_LIST = Object.values(TOPIC_CLUSTERS);

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page, q, topic } = await searchParams;
  const currentPage = page ? Math.max(1, parseInt(page, 10) || 1) : 1;
  const query = q?.trim() || '';
  const activeCluster = topic && topic in TOPIC_CLUSTERS ? TOPIC_CLUSTERS[topic as TopicClusterId] : undefined;

  const title = query
    ? `Search "${query}" | Tulsa Car Insurance Blog`
    : activeCluster
      ? `${activeCluster.label} | Tulsa Car Insurance Blog`
      : currentPage > 1
        ? `Tulsa Car Insurance Blog – Page ${currentPage}`
        : 'Tulsa Car Insurance Blog | Oklahoma Guides & Tips';

  const description = activeCluster
    ? `Explore ${activeCluster.label.toLowerCase()} guides for Tulsa and Oklahoma drivers, reviewed by licensed Oklahoma insurance agents.`
    : 'Read Tulsa and Oklahoma car insurance guides on 25/50/25 liability, full coverage, SR-22 filings, hail protection, and ways to lower auto insurance premiums.';

  const path = currentPage > 1 && !query && !activeCluster ? `/blog?page=${currentPage}` : '/blog';

  return buildMetadata({
    title,
    absoluteTitle: true,
    description,
    path,
    ogType: 'website',
    noIndex: Boolean(query),
  });
}

const POSTS_PER_PAGE = 12;

export default async function BlogPage({ searchParams }: Props) {
  const { page, q, topic } = await searchParams;
  const currentPage = page ? Math.max(1, parseInt(page, 10) || 1) : 1;
  const query = (q || '').trim();
  const activeCluster = topic && topic in TOPIC_CLUSTERS ? TOPIC_CLUSTERS[topic as TopicClusterId] : undefined;

  const allPosts = await getPublishedPosts();
  // Deduplicate by slug and sort newest first
  const seen = new Set<string>();
  const publishedPosts = [...allPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .filter((post) => {
      if (seen.has(post.slug)) return false;
      seen.add(post.slug);
      return true;
    });

  // Group all posts by deterministic linkGraph cluster for zero-orphan SSR directory
  const groupedByTopic = CLUSTER_LIST.map((cluster) => ({
    cluster,
    posts: publishedPosts.filter((p) => classifyPostCluster(p) === cluster.id),
  })).filter((g) => g.posts.length > 0);

  let filteredPosts = publishedPosts;
  if (activeCluster) {
    filteredPosts = filteredPosts.filter((p) => classifyPostCluster(p) === activeCluster.id);
  }
  if (query) {
    const lower = query.toLowerCase();
    filteredPosts = filteredPosts.filter((p) => {
      const text = `${p.slug} ${stripHtmlToText(p.title)} ${stripHtmlToText(p.meta_description || p.excerpt)}`.toLowerCase();
      return text.includes(lower);
    });
  }

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const validPage = Math.min(currentPage, totalPages);
  const startIndex = (validPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const pageUrl = `${SITE_URL}/blog`;
  const blogGraph = buildGraph([
    buildWebPageNode({
      path: '/blog',
      type: 'CollectionPage',
      name: 'Tulsa & Oklahoma Car Insurance Blog',
      description:
        'Guides, rate tips, and Oklahoma auto insurance coverage articles written and reviewed by licensed Tulsa insurance agents.',
      hasBreadcrumb: true,
      primaryImageId: SCHEMA_IDS.defaultImage,
    }),
    buildBreadcrumbNode(pageUrl, [
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]),
    buildItemListNode({
      pageUrl,
      name: 'Tulsa & Oklahoma Car Insurance Guides',
      description: 'Published consumer auto insurance articles for Tulsa and Oklahoma drivers.',
      items: paginatedPosts.map((post) => ({
        name: stripHtmlToText(post.title),
        pathOrUrl: `/blog/${post.slug}`,
      })),
    }),
  ]);

  const buildPageHref = (pageNum: number) => {
    const params = new URLSearchParams();
    if (activeCluster) params.set('topic', activeCluster.id);
    if (query) params.set('q', query);
    if (pageNum > 1) params.set('page', String(pageNum));
    const qs = params.toString();
    return qs ? `/blog?${qs}` : '/blog';
  };

  return (
    <div className="py-12 md:py-16">
      <JsonLd id="schema-page" data={blogGraph} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center space-x-2 text-sm text-gray-500">
            <li>
              <Link href="/" className="hover:text-blue-600">Home</Link>
            </li>
            <li>/</li>
            <li className="text-gray-900 font-medium">Blog</li>
          </ol>
        </nav>

        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tulsa &amp; Oklahoma Car Insurance Blog
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Practical guides on Oklahoma 25/50/25 liability, full coverage, SR-22 filings, hail protection,
            and comparing quotes across 10 carriers in Tulsa.
          </p>
        </div>

        {/* SSR Search Form (powers WebSite SearchAction /blog?q=...) */}
        <form
          action="/blog"
          method="get"
          role="search"
          className="max-w-2xl mx-auto mb-8 flex flex-col sm:flex-row gap-3"
        >
          <label htmlFor="blog-search" className="sr-only">
            Search Oklahoma car insurance articles
          </label>
          <input
            id="blog-search"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Search Tulsa rates, SR-22, 25/50/25 liability, hail, teen drivers..."
            className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
          >
            Search Guides
          </button>
          {(query || activeCluster) && (
            <Link
              href="/blog"
              className="px-4 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors text-center"
            >
              Reset
            </Link>
          )}
        </form>

        {/* Real Crawlable Topic Cluster Filter Links */}
        <nav aria-label="Blog topics" className="flex flex-wrap justify-center gap-2 mb-12">
          <Link
            href="/blog"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              !activeCluster
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700'
            }`}
          >
            All Articles ({publishedPosts.length})
          </Link>
          {groupedByTopic.map(({ cluster, posts }) => (
            <Link
              key={cluster.id}
              href={`/blog?topic=${cluster.id}`}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCluster?.id === cluster.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-blue-50 hover:text-blue-700'
              }`}
            >
              {cluster.label} ({posts.length})
            </Link>
          ))}
        </nav>

        {(query || activeCluster) && (
          <p className="text-center text-sm text-gray-600 mb-8">
            Showing <strong>{filteredPosts.length}</strong> article{filteredPosts.length === 1 ? '' : 's'}
            {activeCluster ? ` in ${activeCluster.label}` : ''}
            {query ? ` matching “${query}”` : ''}.
          </p>
        )}

        {/* Posts Grid */}
        {paginatedPosts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {paginatedPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <nav aria-label="Blog pagination" className="flex items-center justify-center gap-2 mt-12 mb-16">
                {validPage > 1 && (
                  <Link
                    href={buildPageHref(validPage - 1)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    &larr; Previous
                  </Link>
                )}

                <div className="flex flex-wrap gap-1 justify-center">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                    <Link
                      key={pageNum}
                      href={buildPageHref(pageNum)}
                      aria-current={pageNum === validPage ? 'page' : undefined}
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        pageNum === validPage
                          ? 'bg-blue-600 text-white font-semibold'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {pageNum}
                    </Link>
                  ))}
                </div>

                {validPage < totalPages && (
                  <Link
                    href={buildPageHref(validPage + 1)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Next &rarr;
                  </Link>
                )}
              </nav>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-2xl mb-16">
            <p className="text-gray-700 text-lg font-medium mb-2">
              No articles matched your search.
            </p>
            <p className="text-gray-500 mb-6">
              Try searching for Tulsa rates, 25/50/25 liability, full coverage, SR-22, or browse all guides below.
            </p>
            <Link
              href="/blog"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              View All Insurance Guides
            </Link>
          </div>
        )}

        {/* Complete SSR Topic Index — Eliminates Orphan Posts & Caps Crawl Depth at <= 2 from /blog */}
        <section
          aria-labelledby="all-guides-directory"
          className="mt-16 pt-12 border-t border-gray-200"
        >
          <div className="mb-8">
            <h2 id="all-guides-directory" className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Browse All Oklahoma Car Insurance Guides by Topic
            </h2>
            <p className="text-gray-600">
              Every consumer auto insurance guide published by our licensed Tulsa agency, organized by topic for fast navigation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {groupedByTopic.map(({ cluster, posts }) => (
              <div
                key={cluster.id}
                className="bg-gray-50 rounded-2xl border border-gray-200 p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{cluster.label}</h3>
                  <ul className="space-y-2 text-sm">
                    {posts.map((post) => (
                      <li key={post.slug}>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="text-blue-700 hover:underline leading-snug block"
                        >
                          {stripHtmlToText(post.title)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-4 border-t border-gray-200 space-y-1.5">
                  <Link
                    href={cluster.pillarHref}
                    className="text-sm font-semibold text-slate-900 hover:text-blue-700 block"
                  >
                    Pillar Guide: {cluster.pillarLabel} &rarr;
                  </Link>
                  <Link
                    href={cluster.secondaryHref}
                    className="text-xs font-medium text-blue-700 hover:underline block"
                  >
                    Also see: {cluster.secondaryLabel} &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
