// Deterministic server-side HTML extractors ensuring 1:1 SSR HTML <-> JSON-LD parity
import { stripHtmlToText } from './utils';

export interface ExtractedFaq {
  question: string;
  answer: string;
}

/**
 * Extracts explicit FAQ Q&A pairs from a WP post/page HTML ONLY inside a dedicated
 * FAQ section (headed by <h2> containing "FAQ" or "Frequently Asked Questions")
 * where each question is an <h3>/<h4> ending with "?" followed by 1+ <p> answers.
 * Returns [] if fewer than 2 valid Q&As are found.
 */
export function extractFaqsFromHtml(html: string): ExtractedFaq[] {
  if (!html) return [];
  const faqSectionMatch = html.match(
    /<h2[^>]*>[^<]*(?:FAQ|Frequently Asked Questions?)[^<]*<\/h2>([\s\S]*?)(?=<h2\b|$)/i
  );
  if (!faqSectionMatch) return [];

  const sectionHtml = faqSectionMatch[1];
  const qaRegex =
    /<h[34][^>]*>([\s\S]*?\?)\s*<\/h[34]>\s*((?:<p[^>]*>[\s\S]*?<\/p>\s*)+)/gi;
  const results: ExtractedFaq[] = [];

  let match: RegExpExecArray | null;
  while ((match = qaRegex.exec(sectionHtml)) !== null) {
    const question = stripHtmlToText(match[1]);
    const answer = stripHtmlToText(match[2]);
    if (question.length >= 12 && answer.length >= 25) {
      results.push({ question, answer });
    }
  }
  return results.length >= 2 ? results : [];
}
