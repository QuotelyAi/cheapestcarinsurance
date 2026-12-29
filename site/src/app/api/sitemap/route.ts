import { NextResponse } from 'next/server';
import sitemap from '@/app/sitemap';

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatDate(dateValue?: string | Date): string | undefined {
  if (!dateValue) return undefined;
  const parsed = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (isNaN(parsed.getTime())) return undefined;
  return parsed.toISOString().split('T')[0];
}

// Legacy API route delegates directly to native src/app/sitemap.ts so both
// /sitemap.xml and /api/sitemap stay 100% consistent.
export async function GET() {
  const entries = await sitemap();

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries
  .map((entry) => {
    const lastmod = formatDate(entry.lastModified);
    const imagesXml = (entry.images || [])
      .map((img) => `    <image:image>\n      <image:loc>${escapeXml(img)}</image:loc>\n    </image:image>`)
      .join('\n');

    return [
      '  <url>',
      `    <loc>${escapeXml(entry.url)}</loc>`,
      lastmod ? `    <lastmod>${lastmod}</lastmod>` : null,
      entry.changeFrequency ? `    <changefreq>${entry.changeFrequency}</changefreq>` : null,
      entry.priority !== undefined ? `    <priority>${entry.priority.toFixed(1)}</priority>` : null,
      imagesXml || null,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n');
  })
  .join('\n')}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
