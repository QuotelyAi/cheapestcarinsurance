// Unified Next.js Metadata helper solving App Router shallow-merge drops of openGraph.images & twitter cards
import type { Metadata } from 'next';
import { VERIFIED_ENTITY } from '@/lib/schema/constants';
import { toAbsoluteUrl, toCanonicalUrl } from '@/lib/schema/utils';

export interface BuildMetadataInput {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  keywords?: string[];
  ogType?: 'website' | 'article';
  ogImage?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}

export function buildMetadata(input: BuildMetadataInput): Metadata {
  const canonical = toCanonicalUrl(input.path);
  const imageUrl = input.ogImage?.url
    ? toAbsoluteUrl(input.ogImage.url)
    : VERIFIED_ENTITY.defaultOgImage.url;
  const imageWidth = input.ogImage?.width ?? VERIFIED_ENTITY.defaultOgImage.width;
  const imageHeight = input.ogImage?.height ?? VERIFIED_ENTITY.defaultOgImage.height;
  const imageAlt = input.ogImage?.alt ?? input.title;

  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    ...(input.keywords?.length ? { keywords: input.keywords } : {}),
    alternates: { canonical },
    ...(input.noIndex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: input.ogType ?? 'website',
      locale: 'en_US',
      url: canonical,
      siteName: VERIFIED_ENTITY.name,
      title: input.title,
      description: input.description,
      ...(input.ogType === 'article' && input.publishedTime
        ? { publishedTime: input.publishedTime, modifiedTime: input.modifiedTime }
        : {}),
      images: [
        {
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@CheapCarInsLLC',
      title: input.title,
      description: input.description,
      images: [imageUrl],
    },
  };
}
