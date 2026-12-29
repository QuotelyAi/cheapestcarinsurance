import fs from 'fs';
import path from 'path';

interface WPContentProps {
  html: string;
  className?: string;
}

const PUBLIC_DIR = path.join(process.cwd(), 'public');
const fileExistsCache = new Map<string, boolean>();

function localAssetExists(src: string): boolean {
  if (!src.startsWith('/')) return false;
  const cleanPath = src.split('?')[0].split('#')[0];
  const cached = fileExistsCache.get(cleanPath);
  if (cached !== undefined) return cached;

  const diskPath = path.join(PUBLIC_DIR, cleanPath.replace(/^\/+/, ''));
  let exists = false;
  try {
    exists = fs.existsSync(diskPath) && fs.statSync(diskPath).isFile();
  } catch {
    exists = false;
  }
  fileExistsCache.set(cleanPath, exists);
  return exists;
}

function slugifyHeading(rawHtml: string): string {
  return rawHtml
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/gi, 'and')
    .replace(/&[a-z0-9#]+;/gi, ' ')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function fixMojibake(text: string): string {
  return text
    .replace(/â€™/g, '\u2019')
    .replace(/â€˜/g, '\u2018')
    .replace(/â€œ/g, '\u201c')
    .replace(/â€\u009d/g, '\u201d')
    .replace(/â€(?=\s|[.,;:!?)<]|$)/g, '\u201d')
    .replace(/â€”/g, '\u2014')
    .replace(/â€“/g, '\u2013')
    .replace(/â€¦/g, '\u2026')
    .replace(/Â\u00a0/g, ' ')
    .replace(/Â(?=\s)/g, '');
}

function cleanAltText(alt: string): string {
  const cleaned = fixMojibake(alt).replace(/\s+/g, ' ').trim();
  if (!cleaned) return 'Oklahoma car insurance guide illustration';
  // Raw AI image-generation prompts were imported into WP alt attributes (>125 chars)
  if (cleaned.length > 125) {
    const firstClause = cleaned.split(/[.!?]/)[0].trim();
    const candidate = firstClause.length >= 20 && firstClause.length <= 120
      ? firstClause
      : cleaned.slice(0, 118).replace(/\s+\S*$/, '');
    return candidate.replace(/^A (?:clean|modern|close-up|bright|vibrant),?\s*/i, '').trim() || 'Tulsa auto insurance coverage guide';
  }
  return cleaned;
}

function sanitizeImageTag(imgTag: string): string {
  const srcMatch = imgTag.match(/\bsrc=["']([^"']*)["']/i);
  const dataSrcMatch = imgTag.match(/\bdata-(?:lazy-)?src=["']([^"']+)["']/i);
  const dataSrcsetMatch = imgTag.match(/\bdata-(?:lazy-)?srcset=["']([^"']+)["']/i);
  const altMatch = imgTag.match(/\balt=["']([^"']*)["']/i);
  const widthMatch = imgTag.match(/\bwidth=["']?(\d+)["']?/i);
  const heightMatch = imgTag.match(/\bheight=["']?(\d+)["']?/i);

  let resolvedSrc = (srcMatch?.[1] || '').trim();
  const dataSrc = (dataSrcMatch?.[1] || '').trim();

  // Promote WP Smush / lazy-load data-src when src is a blank SVG placeholder
  if ((!resolvedSrc || /^data:image\/svg\+xml/i.test(resolvedSrc)) && dataSrc) {
    resolvedSrc = dataSrc;
  }

  // Normalize same-domain absolute wp-content URLs to root-relative paths
  if (/^https?:\/\/(?:www\.)?cheapestcarinsurancetulsa\.com(\/wp-content\/.+)$/i.test(resolvedSrc)) {
    resolvedSrc = resolvedSrc.replace(/^https?:\/\/(?:www\.)?cheapestcarinsurancetulsa\.com/i, '');
  }

  // Strip unrecoverable placeholders, broken chart*.png references, and missing local files
  if (!resolvedSrc || /^data:image\/svg\+xml/i.test(resolvedSrc)) {
    return '';
  }
  if (/chart\d+_(?:pie|bar)\.png/i.test(resolvedSrc)) {
    return '';
  }
  if (!/^https?:\/\//i.test(resolvedSrc) && !resolvedSrc.startsWith('/')) {
    return '';
  }
  if (resolvedSrc.startsWith('/') && !localAssetExists(resolvedSrc)) {
    return '';
  }

  const safeAlt = cleanAltText(altMatch?.[1] || '').replace(/"/g, '&quot;');
  const attrs: string[] = [
    `src="${resolvedSrc}"`,
    `alt="${safeAlt}"`,
    'loading="lazy"',
    'decoding="async"',
    'class="rounded-lg max-w-full h-auto my-6"',
  ];

  if (widthMatch) attrs.push(`width="${widthMatch[1]}"`);
  if (heightMatch) attrs.push(`height="${heightMatch[1]}"`);

  // Only keep srcset entries that point to verified local files (or https URLs)
  if (dataSrcsetMatch?.[1]) {
    const validEntries = dataSrcsetMatch[1]
      .split(',')
      .map((entry) => entry.trim())
      .filter((entry) => {
        const urlPart = entry.split(/\s+/)[0] || '';
        if (/^https?:\/\//i.test(urlPart)) return true;
        return urlPart.startsWith('/') && localAssetExists(urlPart);
      });
    if (validEntries.length > 0) {
      attrs.push(`srcset="${validEntries.join(', ')}"`);
      attrs.push('sizes="(max-width: 768px) 100vw, 800px"');
    }
  }

  return `<img ${attrs.join(' ')} />`;
}

/**
 * Server-side sanitizer for WordPress HTML content:
 * - Strips document-level and executable tags
 * - Fixes UTF-8 mojibake
 * - Promotes valid WP Smush data-src images & strips dead 1x1 SVG placeholders
 * - Normalizes heading hierarchy (h1 -> h2) and injects stable id anchors on h2s
 * - Wraps semantic <table> elements in horizontal scroll containers
 * - Normalizes legacy internal links (http/www/trailing slash)
 */
export function sanitizeWPContent(html: string): string {
  let sanitized = fixMojibake(html);

  // Remove document-level and unsafe tags
  sanitized = sanitized
    .replace(/<!DOCTYPE[^>]*>/gi, '')
    .replace(/<\/?html[^>]*>/gi, '')
    .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, '')
    .replace(/<\/?body[^>]*>/gi, '')
    .replace(/<title[^>]*>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta[^>]*>/gi, '')
    .replace(/<link[^>]*rel=["']stylesheet["'][^>]*>/gi, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<base[^>]*>/gi, '')
    .replace(/<header[^>]*>/gi, '<div>')
    .replace(/<\/header>/gi, '</div>')
    .replace(/<footer[^>]*>/gi, '<div>')
    .replace(/<\/footer>/gi, '</div>')
    .replace(/\[formidable[^\]]*\]/gi, '');

  // Sanitize all <img> tags (promote valid data-src, drop dead 1x1 SVG placeholders)
  sanitized = sanitized.replace(/<img\b[^>]*>/gi, (match) => sanitizeImageTag(match));

  // Normalize internal links (http://www. -> canonical apex, strip trailing slash on non-root internal paths)
  sanitized = sanitized.replace(
    /href=["']https?:\/\/(?:www\.)?cheapestcarinsurancetulsa\.com(\/[^"']*)?["']/gi,
    (_m, p1: string | undefined) => {
      const cleanPath = (p1 || '/').replace(/\/+$/, '') || '/';
      return `href="${cleanPath}"`;
    }
  );

  // Convert H1 tags to H2 (page template renders the sole primary H1)
  sanitized = sanitized
    .replace(/<h1([^>]*)>/gi, '<h2$1>')
    .replace(/<\/h1>/gi, '</h2>');

  // Inject deterministic id attributes onto H2 headings for Table of Contents / Sitelink anchors
  const usedIds = new Set<string>();
  sanitized = sanitized.replace(/<h2([^>]*)>([\s\S]*?)<\/h2>/gi, (full, attrs: string, inner: string) => {
    if (/\bid=["'][^"']+["']/i.test(attrs)) return full;
    const baseId = slugifyHeading(inner);
    if (!baseId) return full;
    let finalId = baseId;
    let counter = 2;
    while (usedIds.has(finalId)) {
      finalId = `${baseId}-${counter++}`;
    }
    usedIds.add(finalId);
    return `<h2${attrs} id="${finalId}">${inner}</h2>`;
  });

  // Wrap bare <table> elements in responsive horizontal scroll containers for mobile UX & Table Snippets
  sanitized = sanitized.replace(
    /<table\b([^>]*)>([\s\S]*?)<\/table>/gi,
    '<div class="overflow-x-auto my-8 rounded-xl border border-gray-200 shadow-sm"><table$1 class="min-w-full divide-y divide-gray-200 text-sm">$2</table></div>'
  );

  return sanitized.trim();
}

export interface HeadingAnchor {
  id: string;
  text: string;
}

/** Extract ordered H2 anchors from sanitized WP HTML to render an SSR Table of Contents. */
export function extractH2Anchors(sanitizedHtml: string): HeadingAnchor[] {
  const headings: HeadingAnchor[] = [];
  const regex = /<h2[^>]*\bid=["']([^"']+)["'][^>]*>([\s\S]*?)<\/h2>/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(sanitizedHtml)) !== null) {
    const text = match[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (text.length >= 3) {
      headings.push({ id: match[1], text });
    }
  }
  return headings;
}

export default function WPContent({ html, className = '' }: WPContentProps) {
  const sanitizedHtml = sanitizeWPContent(html);

  return (
    <div
      className={className}
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
}
