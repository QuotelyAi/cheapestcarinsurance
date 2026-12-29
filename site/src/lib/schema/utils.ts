// Pure helper utilities for JSON-LD serialization, URL canonicalization, and ISO-8601 dates
import { SITE_HOME_URL, SITE_URL } from './constants';

/** Convert relative site path ("/wp-content/...") to canonical absolute HTTPS URL. */
export function toAbsoluteUrl(urlOrPath: string): string {
  if (!urlOrPath) return SITE_HOME_URL;
  if (/^https?:\/\//i.test(urlOrPath)) return urlOrPath;
  return `${SITE_URL}${urlOrPath.startsWith('/') ? '' : '/'}${urlOrPath}`;
}

/** Canonical page URL helper: trailing slash ONLY on root "/", slashless everywhere else. */
export function toCanonicalUrl(path: string): string {
  if (!path || path === '/' || path === SITE_URL || path === SITE_HOME_URL) {
    return SITE_HOME_URL;
  }
  if (/^https?:\/\//i.test(path)) {
    return path.replace(/\/+$/, '');
  }
  const clean = path.replace(/^\/+|\/+$/g, '');
  return `${SITE_URL}/${clean}`;
}

/**
 * Normalize WordPress/bare dates ("2024-09-04T10:00:00" or "2026-01-09")
 * to full ISO-8601 with America/Chicago offset (-06:00 CST / -05:00 CDT).
 */
export function normalizeIsoDate(
  raw: string | undefined,
  fallback = '2026-01-09T09:00:00-06:00'
): string {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (/(?:Z|[+-]\d{2}:\d{2})$/i.test(trimmed)) return trimmed;
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    const month = Number(trimmed.slice(5, 7));
    const offset = month >= 4 && month <= 10 ? '-05:00' : '-06:00';
    return `${trimmed}T09:00:00${offset}`;
  }
  if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(trimmed)) {
    const month = Number(trimmed.slice(5, 7));
    const offset = month >= 4 && month <= 10 ? '-05:00' : '-06:00';
    return `${trimmed}${offset}`;
  }
  const parsed = new Date(trimmed);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed.toISOString();
}

/** Strip HTML tags & decode common entities cleanly for JSON-LD text fields. */
export function stripHtmlToText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#8217;|&#x2019;|&rsquo;/gi, "'")
    .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/gi, '"')
    .replace(/&#8211;|&ndash;/gi, '–')
    .replace(/&#8212;|&mdash;/gi, '—')
    .replace(/&hellip;/gi, '...')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Estimate plain-text word count from HTML content for BlogPosting.wordCount. */
export function estimateWordCount(html: string): number {
  const text = stripHtmlToText(html);
  return text ? text.split(/\s+/).length : 0;
}

/** XSS-safe JSON-LD stringifier (prevents </script> breakout). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}
