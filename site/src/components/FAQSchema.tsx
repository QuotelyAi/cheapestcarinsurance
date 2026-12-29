import { buildQuestionNodes, serializeJsonLd, toCanonicalUrl } from '@/lib/schema';

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQSchemaProps {
  faqs: FAQItem[];
  className?: string;
  /** Optional page path/URL for canonical @id linking. */
  pageUrl?: string;
  /**
   * Controls whether to render the visible Q&A list alongside JSON-LD.
   * Automatically suppressed when className contains "hidden" so duplicate
   * display:none FAQ DOM is NEVER emitted.
   */
  renderList?: boolean;
}

export default function FAQSchema({
  faqs,
  className = '',
  pageUrl,
  renderList,
}: FAQSchemaProps) {
  const questions = buildQuestionNodes(faqs);
  if (!questions.length) return null;

  const isHiddenClass = /\bhidden\b/.test(className);
  const shouldRenderList = renderList ?? !isHiddenClass;
  const canonicalUrl = pageUrl ? toCanonicalUrl(pageUrl) : undefined;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    ...(canonicalUrl ? { '@id': `${canonicalUrl}#faq`, url: canonicalUrl } : {}),
    inLanguage: 'en-US',
    mainEntity: questions,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      {shouldRenderList && (
        <div className={className}>
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
