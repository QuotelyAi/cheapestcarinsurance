import Link from 'next/link';
import InsurancePricingCalculator from '@/components/InsurancePricingCalculator';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildEstimatorAppNode,
  buildFaqNode,
  buildGraph,
  buildWebPageNode,
  SCHEMA_IDS,
  SITE_URL,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/estimate';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Tulsa & Oklahoma Car Insurance Rate Estimator (2026–2027) | Free Calculator',
  absoluteTitle: true,
  description:
    'Estimate your Tulsa & Oklahoma car insurance premium in minutes with our free interactive calculator. Preview 25/50/25 liability & full coverage factors with no credit pull.',
  path: PAGE_PATH,
  keywords: [
    'car insurance estimator tulsa',
    'oklahoma auto insurance calculator',
    'estimate car insurance cost oklahoma',
    'tulsa car insurance rate calculator',
  ],
});

const estimatorFaqs = [
  {
    question: 'Does using this Oklahoma car insurance estimator affect my credit score?',
    answer:
      'No. This interactive calculator runs locally in your browser using general Oklahoma rating factors and does not collect your Social Security number or pull your credit report.',
  },
  {
    question: 'How accurate is an online car insurance rate estimate in Tulsa?',
    answer:
      'Online calculators provide directional ballpark estimates based on territory, coverage level, vehicle age, and driving history. Your exact binding rate depends on verified MVR, CLUE claims history, VIN-specific safety features, and each carrier’s current Oklahoma underwriting filing.',
  },
  {
    question: 'What is the cheapest coverage tier I can estimate legally in Oklahoma?',
    answer:
      'Oklahoma’s legal minimum tier is 25/50/25 liability coverage ($25,000 bodily injury per person, $50,000 per accident, $25,000 property damage). Full coverage adds comprehensive and collision deductibles for financed or higher-value vehicles.',
  },
  {
    question: 'How do I turn my estimate into real bindable quotes from 10 Oklahoma carriers?',
    answer: `After reviewing your estimate, submit our quick quote form at cheapestcarinsurancetulsa.com/quote or call ${agencyConfig.phone} so a licensed Oklahoma agent (OID License #${agencyConfig.oklahomaLicenseNumber}) can pull live bindable quotes across all ${carrierCount} carriers.`,
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Tulsa & Oklahoma Car Insurance Rate Estimator',
    description:
      'Free interactive Oklahoma auto insurance premium calculator estimating 25/50/25 liability and full coverage cost factors for Tulsa and statewide drivers.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer'],
    mainEntity: { '@id': `${SITE_URL}/estimate#app` },
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Car Insurance Rate Estimator', path: PAGE_PATH },
  ]),
  buildEstimatorAppNode(),
  buildFaqNode(PAGE_URL, estimatorFaqs),
]);

export default function EstimatePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* SSR Header with Primary H1 */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center space-x-2 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium">Rate Estimator</li>
            </ol>
          </nav>

          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Tulsa &amp; Oklahoma Car Insurance Rate Estimator
          </h1>
          <p className="quick-answer text-lg text-blue-100 max-w-3xl" data-speakable="true">
            Preview ballpark Oklahoma personal auto insurance costs in under two minutes with zero credit check. Answer a few questions about your drivers, vehicles, and coverage level, then compare live bindable quotes across {carrierCount} Oklahoma carriers.
          </p>
        </div>
      </section>

      {/* Interactive Calculator */}
      <section className="py-8">
        <InsurancePricingCalculator />
      </section>

      {/* SSR Direct-Answer Rate Factor Breakdown Table & Methodology */}
      <section className="py-14 bg-white border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Tulsa &amp; Oklahoma Car Insurance Coverage &amp; Rating Factor Breakdown
            </h2>
            <p className="text-gray-600 mb-5">
              Understanding how each coverage choice and driver profile affects Oklahoma pricing helps you test smarter combinations in the estimator above:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Coverage / Driver Tier</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Included Protections</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Relative Cost Tier</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Best Suited For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Oklahoma Minimum Liability (25/50/25)</td>
                    <td className="px-4 py-3 text-gray-600">State-required third-party bodily injury &amp; property damage</td>
                    <td className="px-4 py-3 text-green-800 font-semibold">Lowest</td>
                    <td className="px-4 py-3 text-gray-600">Paid-off older vehicles where out-of-pocket replacement is manageable</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Enhanced Liability + UM (50/100/50)</td>
                    <td className="px-4 py-3 text-gray-600">Higher liability limits + Uninsured/Underinsured Motorist</td>
                    <td className="px-4 py-3 text-blue-800 font-semibold">Low–Moderate</td>
                    <td className="px-4 py-3 text-gray-600">Paid-off vehicles owned by drivers protecting personal assets &amp; medical costs</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Full Coverage ($1,000 Deductible)</td>
                    <td className="px-4 py-3 text-gray-600">Liability + Comprehensive (hail/theft) + Collision</td>
                    <td className="px-4 py-3 text-amber-800 font-semibold">Moderate</td>
                    <td className="px-4 py-3 text-gray-600">Drivers with emergency funds balancing lower monthly cost &amp; full protection</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Full Coverage ($500 Deductible)</td>
                    <td className="px-4 py-3 text-gray-600">Liability + Comprehensive + Collision + optional UM/MedPay</td>
                    <td className="px-4 py-3 text-amber-800 font-semibold">Moderate–High</td>
                    <td className="px-4 py-3 text-gray-600">Financed/leased vehicles and newer models exposed to Tulsa hail</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">SR-22 / High-Risk Filing</td>
                    <td className="px-4 py-3 text-gray-600">25/50/25 liability (or full coverage) + electronic Service Oklahoma SR-22</td>
                    <td className="px-4 py-3 text-red-700 font-semibold">Varies by Violation</td>
                    <td className="px-4 py-3 text-gray-600">Drivers reinstating an Oklahoma license after DUI, lapse, or suspension</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Estimator FAQs */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Car Insurance Estimator FAQs
            </h2>
            <div className="space-y-4">
              {estimatorFaqs.map((faq) => (
                <article
                  key={faq.question}
                  className="bg-gray-50 rounded-xl border border-gray-200 p-6"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="text-xs text-gray-500 space-y-1.5">
            <p>{oklahomaCompliance.disclosures.quoteAccuracy}</p>
            <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
          </div>
        </div>
      </section>

      <CoveragePillarLinks currentHref="/estimate" variant="compact" />
      <TulsaCityHubLinks variant="compact" />
    </div>
  );
}
