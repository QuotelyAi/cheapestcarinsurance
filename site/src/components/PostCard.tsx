import Link from 'next/link';
import Image from 'next/image';
import { WPPost, getMedia } from '@/lib/wordpress';

interface PostCardProps {
  post: WPPost;
}

function cleanExcerpt(post: WPPost, maxLength: number = 155): string {
  const raw = post.meta_description?.trim() || post.excerpt || '';
  let text = raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/\[&hellip;\]|\[…\]|\[\.\.\.\]/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#8217;|&#039;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&hellip;/g, '...')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length > maxLength) {
    const sliced = text.slice(0, maxLength);
    const lastPeriod = sliced.lastIndexOf('.');
    if (lastPeriod > maxLength * 0.55) {
      return sliced.slice(0, lastPeriod + 1);
    }
    const lastSpace = sliced.lastIndexOf(' ');
    text = (lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced).replace(/[,;:\-]+$/, '') + '…';
  }
  return text;
}

export default async function PostCard({ post }: PostCardProps) {
  const featuredMedia = post.featured_media ? await getMedia(post.featured_media) : null;
  const featuredImage = featuredMedia?.media_details?.sizes?.medium?.source_url || featuredMedia?.source_url;
  const excerptText = cleanExcerpt(post);

  return (
    <article className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      {featuredImage && (
        <div className="relative h-48 w-full">
          <Image
            src={featuredImage}
            alt={featuredMedia?.alt_text || post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="p-6">
        <time className="text-sm text-gray-500" dateTime={post.date}>
          {new Date(post.date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </time>
        <h3 className="text-xl font-semibold mt-2 mb-3">
          <Link
            href={`/blog/${post.slug}`}
            className="text-gray-900 hover:text-blue-600 transition-colors"
            dangerouslySetInnerHTML={{ __html: post.title }}
          />
        </h3>
        <p className="text-gray-600 line-clamp-3">
          {excerptText}
        </p>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-block mt-4 text-blue-600 font-medium hover:text-blue-700 transition-colors"
        >
          Read More &rarr;
        </Link>
      </div>
    </article>
  );
}
