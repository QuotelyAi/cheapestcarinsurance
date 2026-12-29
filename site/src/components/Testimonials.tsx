import Link from 'next/link';
import { list } from '@vercel/blob';
import { agencyConfig } from '@/lib/config';
import StarRatingInput from '@/components/StarRatingInput';

interface GoogleReview {
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  profile_photo_url?: string;
  time?: number;
}

interface PlaceDetails {
  rating?: number;
  user_ratings_total?: number;
  reviews?: GoogleReview[];
}

interface SiteReview {
  id: string;
  rating: number;
  comment: string;
  name: string;
  createdAt: string;
  source: string;
}

export interface DisplayReview {
  id: string;
  name: string;
  rating: number;
  text: string;
  timeLabel: string;
  datePublished?: string;
  photoUrl?: string;
  source: 'google' | 'website';
  sortTime: number;
}

export interface TestimonialsData {
  reviews: DisplayReview[];
  googleCount: number;
  siteCount: number;
  totalReviewCount: number;
  aggregateRating: number;
}

async function fetchGoogleReviews(): Promise<PlaceDetails | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID || agencyConfig.google.placeId;
  if (!apiKey || !placeId) return null;

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=rating,user_ratings_total,reviews&key=${apiKey}`,
      { next: { revalidate: 3600 } }
    );
    if (!response.ok) return null;
    const data = await response.json();
    if (data.status !== 'OK') return null;
    return data.result as PlaceDetails;
  } catch {
    return null;
  }
}

async function fetchWebsiteReviews(): Promise<{
  reviews: SiteReview[];
  total: number;
  averageRating: number;
} | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;

  try {
    const { blobs } = await list({ prefix: 'reviews/' });
    const reviews: SiteReview[] = [];

    for (const blob of blobs) {
      if (!blob.pathname.endsWith('-review.json')) continue;
      try {
        const res = await fetch(blob.url, { next: { revalidate: 3600 } });
        if (!res.ok) continue;
        const data = await res.json();
        reviews.push({
          id: data.id,
          rating: data.rating,
          comment: data.comment || '',
          name: data.name || '',
          createdAt: data.createdAt || blob.uploadedAt.toISOString(),
          source: 'website',
        });
      } catch {
        // Skip malformed review blob
      }
    }

    reviews.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
    const total = reviews.length;
    const averageRating =
      total > 0
        ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / total) * 10) / 10
        : 0;

    return { reviews, total, averageRating };
  } catch {
    return null;
  }
}

/**
 * Shared server data loader so Homepage page.tsx can attach verified visible
 * reviews cleanly into its single @graph (no duplicate #organization script,
 * and ZERO review gating — all ratings 1-5 are included honestly).
 */
export async function getTestimonialsData(): Promise<TestimonialsData> {
  const [placeData, siteReviews] = await Promise.all([
    fetchGoogleReviews(),
    fetchWebsiteReviews(),
  ]);

  const googleReviews: DisplayReview[] = (placeData?.reviews || [])
    .filter((r) => typeof r.rating === 'number' && r.rating >= 1)
    .map((r, idx) => ({
      id: `google-${r.time ?? idx}`,
      name: r.author_name,
      rating: r.rating,
      text: r.text,
      timeLabel: r.relative_time_description,
      datePublished: r.time ? new Date(r.time * 1000).toISOString() : undefined,
      photoUrl: r.profile_photo_url,
      source: 'google' as const,
      sortTime: r.time ? r.time * 1000 : 0,
    }));

  const websiteReviews: DisplayReview[] = (siteReviews?.reviews || [])
    .filter((r) => typeof r.rating === 'number' && r.rating >= 1 && Boolean(r.comment))
    .map((r) => ({
      id: `site-${r.id}`,
      name: r.name || 'Customer',
      rating: r.rating,
      text: r.comment,
      timeLabel: formatTimeAgo(r.createdAt),
      datePublished: r.createdAt,
      source: 'website' as const,
      sortTime: new Date(r.createdAt).getTime(),
    }));

  const reviews = [...googleReviews, ...websiteReviews]
    .sort((a, b) => b.sortTime - a.sortTime)
    .slice(0, 6);

  const googleCount = placeData?.user_ratings_total || agencyConfig.google.reviewCount;
  const googleRating = placeData?.rating || agencyConfig.google.rating;
  const siteCount = siteReviews?.total || 0;
  const totalReviewCount = googleCount + siteCount;
  const aggregateRating = placeData?.rating || siteReviews?.averageRating || googleRating;

  return {
    reviews,
    googleCount,
    siteCount,
    totalReviewCount,
    aggregateRating,
  };
}

export default async function Testimonials() {
  const { reviews: allReviews, googleCount, siteCount, aggregateRating } =
    await getTestimonialsData();
  const hasAnyReviews = allReviews.length > 0;

  // Server-rendered summary when live API credentials aren't available — zero CLS, crawlable HTML
  // NOTE: JSON-LD is owned exclusively by the page @graph (never emit a duplicate #organization script here).
  if (!hasAnyReviews) {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            What Our Tulsa Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <StarRatingInput rating={Math.round(aggregateRating)} size="sm" />
            <span className="text-lg font-semibold text-gray-900">
              {aggregateRating.toFixed(1)}
            </span>
            <span className="text-gray-600">({googleCount} Google reviews)</span>
          </div>
          <p className="text-gray-600 mb-6">
            Rated by real Tulsa-area drivers on Google Business Profile.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={agencyConfig.google.businessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-gray-300 px-6 py-3 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <GoogleIcon />
              Read Our Google Reviews
            </a>
            <Link
              href="/review"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Leave a Review
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <StarRatingInput rating={Math.round(aggregateRating)} size="sm" />
            <span className="text-lg font-semibold">{aggregateRating.toFixed(1)}</span>
            <span className="text-gray-500">
              {googleCount > 0 && `${googleCount} Google review${googleCount !== 1 ? 's' : ''}`}
              {googleCount > 0 && siteCount > 0 && ' + '}
              {siteCount > 0 && `${siteCount} website review${siteCount !== 1 ? 's' : ''}`}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allReviews.map((review) => (
            <div
              key={review.id}
              className="bg-gray-50 rounded-xl p-6 border border-gray-100"
            >
              <div className="flex items-start gap-3 mb-4">
                {review.photoUrl && (
                  <img
                    src={review.photoUrl}
                    alt={`${review.name} profile photo`}
                    width={40}
                    height={40}
                    loading="lazy"
                    className="w-10 h-10 rounded-full"
                  />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-900">{review.name}</span>
                    <SourceBadge source={review.source} />
                  </div>
                  <div className="text-sm text-gray-500">{review.timeLabel}</div>
                </div>
              </div>
              <StarRatingInput rating={review.rating} size="sm" />
              <p className="mt-3 text-gray-700 line-clamp-4">{review.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={agencyConfig.google.businessUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-medium hover:text-blue-700"
          >
            See all reviews on Google &rarr;
          </a>
          <Link
            href="/review"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors text-sm"
          >
            Leave a Review
          </Link>
        </div>

        <p className="mt-8 text-xs text-gray-400 text-center">
          Reviews shown are from Google and our website and represent the opinions of actual customers.
          Individual results may vary. Past performance does not guarantee future results.
        </p>
      </div>
    </section>
  );
}

function SourceBadge({ source }: { source: 'google' | 'website' }) {
  if (source === 'google') {
    return (
      <span className="inline-flex items-center gap-1 text-xs bg-white border border-gray-200 rounded-full px-2 py-0.5 text-gray-500">
        <GoogleIcon className="w-3 h-3" />
        Google
      </span>
    );
  }
  return (
    <span className="inline-flex items-center text-xs bg-blue-50 border border-blue-100 rounded-full px-2 py-0.5 text-blue-600">
      Website
    </span>
  );
}

function GoogleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function formatTimeAgo(dateString: string): string {
  const now = Date.now();
  const then = new Date(dateString).getTime();
  const diffMs = now - then;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays < 1) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30)
    return `${Math.floor(diffDays / 7)} week${Math.floor(diffDays / 7) > 1 ? 's' : ''} ago`;
  if (diffDays < 365)
    return `${Math.floor(diffDays / 30)} month${Math.floor(diffDays / 30) > 1 ? 's' : ''} ago`;
  return `${Math.floor(diffDays / 365)} year${Math.floor(diffDays / 365) > 1 ? 's' : ''} ago`;
}
