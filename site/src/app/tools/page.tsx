import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import {
  agencyConfig,
  carrierCount,
  founderConfig,
  oklahomaCompliance,
} from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildGraph,
  buildItemListNode,
  buildWebPageNode,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/tools';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);
const LAST_UPDATED = '2026-05-01';

export const metadata = buildMetadata({
  title: 'Free Oklahoma Car Insurance Calculators & Interactive Tools (2026–2027)',
  absoluteTitle: true,
  description:
    'Use our free interactive Oklahoma car insurance tools: Tulsa coverage & hail protection calculator, 3-year SR-22 timeline calculator, multi-driver estimator, and 10-carrier quote comparison.',
  path: PAGE_PATH,
  keywords: [
    'oklahoma car insurance calculators',
    'tulsa auto insurance tools',
    'oklahoma sr22 timeline calculator',
    'oklahoma 25/50/25 coverage calculator',
    'oklahoma car insurance premium estimator',
  ],
});

const INTERACTIVE_TOOLS = [
  {
    name: 'Oklahoma Coverage & Cost Calculator',
    href: '/tools/oklahoma-coverage-calculator',
    badge: 'Most Popular',
    time: '30 seconds',
    description:
      'Compare illustrative monthly and 6-month planning ranges for Oklahoma 25/50/25 liability, 50/100/50 enhanced liability, and full coverage ($500 or $1,000 deductible) with Tulsa ZIP rating factors and an Oklahoma Hail & UM Protection Score.',
    highlights: [
      '47 O.S. § 7-601 statutory compliance badge',
      'Tulsa, Broken Arrow, Owasso, Bixby, Jenks & OKC ZIPs',
      'Multi-Car, Home Bundle & Good Student toggles',
    ],
    ctaLabel: 'Open Coverage Calculator',
  },
  {
    name: 'Oklahoma SR-22 Timeline & Cost Calculator',
    href: '/tools/sr22-timeline-calculator',
    badge: 'Service Oklahoma Guide',
    time: '30 seconds',
    description:
      'Project your exact 3-year Service Oklahoma SR-22 completion date from your filing start date, compare Owner vs. Non-Owner monthly ranges and $15–$50 carrier fees, and review SR-26 lapse clock-reset rules.',
    highlights: [
      'DUI/APC, Uninsured/UVED, Crash & Points scenarios',
      '36-month milestone tracker + SR-26 lapse alert',
      'Owner vs. Non-Owner SR-22 comparison',
    ],
    ctaLabel: 'Calculate SR-22 Timeline',
  },
  {
    name: 'Multi-Vehicle & Multi-Driver Premium Estimator',
    href: '/estimate',
    badge: 'Deep Household Model',
    time: '2 minutes',
    description:
      'Model multiple household drivers, vehicle types, annual mileage, and policy preferences in one interactive walkthrough to see how combined household factors shape your Oklahoma auto insurance range.',
    highlights: [
      'Supports multiple vehicles & household drivers',
      'Detailed rating-factor breakdown',
      'No personal contact info required to explore',
    ],
    ctaLabel: 'Launch Premium Estimator',
  },
  {
    name: `Live ${carrierCount}-Carrier Independent Quote Request`,
    href: '/quote',
    badge: 'Real Underwriting Rates',
    time: '2 minutes',
    description:
      `Ready to move from planning estimates to bindable numbers? Request live side-by-side underwriting quotes across ${carrierCount} contracted Oklahoma carriers from our licensed Tulsa independent agency.`,
    highlights: [
      `Compares ${carrierCount} real contracted Oklahoma carriers`,
      'Licensed local agent (OID #3003308992)',
      'Fast electronic ID cards & OKIVS verification',
    ],
    ctaLabel: 'Lock In Real Carrier Quotes',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    type: 'CollectionPage',
    name: 'Free Oklahoma Car Insurance Calculators & Interactive Tools',
    description:
      'Interactive Oklahoma car insurance planning tools for Tulsa and statewide drivers: coverage & hail calculator, SR-22 3-year timeline calculator, multi-driver estimator, and live 10-carrier quote comparison.',
    hasBreadcrumb: true,
    datePublished: '2026-04-15',
    dateModified: LAST_UPDATED,
    reviewedByFounder: true,
    mainEntity: { '@id': `${PAGE_URL}#tools-list` },
  }),
  buildItemListNode({
    pageUrl: PAGE_URL,
    idSuffix: 'tools-list',
    name: 'Oklahoma Car Insurance Interactive Calculators & Quote Tools',
    description:
      'Suite of free auto insurance calculators and quote tools built specifically for Tulsa and Oklahoma drivers.',
    items: INTERACTIVE_TOOLS.map((tool) => ({
      name: tool.name,
      pathOrUrl: tool.href,
      description: tool.description,
    })),
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Interactive Tools', path: PAGE_PATH },
  ]),
]);

export default function ToolsHubPage() {
  return (
    <div className="bg-white">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-900 via-blue-800 to-blue-700 text-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-blue-200">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-white" aria-current="page">
                Interactive Tools
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-blue-100 mb-4">
              Built for Tulsa &amp; Statewide Oklahoma Drivers
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              Oklahoma Car Insurance Calculators &amp; Planning Tools
            </h1>
            <p className="text-lg text-blue-100 leading-relaxed">
              Explore 25/50/25 liability vs. full coverage costs, test your Oklahoma hail and
              uninsured motorist readiness, map your 3-year Service Oklahoma SR-22 completion date,
              or compare real quotes across {carrierCount} Oklahoma carriers.
            </p>
          </div>
        </div>
      </section>

      {/* Tool Cards Grid */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {INTERACTIVE_TOOLS.map((tool) => (
              <article
                key={tool.href}
                className="flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-6 sm:p-8 shadow-xs hover:border-blue-400 hover:shadow-md transition-all"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200 px-3 py-1 text-xs font-semibold text-blue-800">
                      {tool.badge}
                    </span>
                    <span className="text-xs font-medium text-gray-500">Est. {tool.time}</span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
                    <Link href={tool.href} className="hover:text-blue-700 transition-colors">
                      {tool.name}
                    </Link>
                  </h2>

                  <p className="text-sm text-gray-600 leading-relaxed mb-5">{tool.description}</p>

                  <ul className="space-y-2 mb-6 text-sm text-gray-700">
                    {tool.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <svg
                          className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.5}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={tool.href}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 transition-colors"
                >
                  {tool.ctaLabel}
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Selection Comparison Table */}
      <section className="py-14 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Which Oklahoma Car Insurance Tool Should You Use?
            </h2>
            <p className="text-gray-600">
              Start with an instant no-sign-up planning calculator, then lock in verified carrier
              rates when you are ready to compare bindable options.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xs">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Tool
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Best For
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Key Outputs
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Binding Quote?
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-blue-700">
                    <Link href="/tools/oklahoma-coverage-calculator" className="hover:underline">
                      Oklahoma Coverage Calculator
                    </Link>
                  </th>
                  <td className="px-4 py-3.5 text-gray-700">
                    Comparing 25/50/25 liability vs. full coverage &amp; Tulsa ZIP hail protection
                  </td>
                  <td className="px-4 py-3.5 text-gray-700">
                    Monthly &amp; 6-mo range, Hail/UM score, 47 O.S. &sect; 7-601 badge
                  </td>
                  <td className="px-4 py-3.5 text-gray-600">Illustrative estimate</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-blue-700">
                    <Link href="/tools/sr22-timeline-calculator" className="hover:underline">
                      SR-22 Timeline Calculator
                    </Link>
                  </th>
                  <td className="px-4 py-3.5 text-gray-700">
                    Drivers reinstating an Oklahoma license after DUI, UVED, or suspension
                  </td>
                  <td className="px-4 py-3.5 text-gray-700">
                    3-year end date, $15–$50 fee, Owner vs. Non-Owner range, checklist
                  </td>
                  <td className="px-4 py-3.5 text-gray-600">Illustrative estimate</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-blue-700">
                    <Link href="/estimate" className="hover:underline">
                      Multi-Driver Estimator
                    </Link>
                  </th>
                  <td className="px-4 py-3.5 text-gray-700">
                    Multi-car households evaluating detailed driver and vehicle factors
                  </td>
                  <td className="px-4 py-3.5 text-gray-700">
                    Per-vehicle and per-driver impact estimates
                  </td>
                  <td className="px-4 py-3.5 text-gray-600">Illustrative estimate</td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-blue-700">
                    <Link href="/quote" className="hover:underline">
                      Live {carrierCount}-Carrier Quote
                    </Link>
                  </th>
                  <td className="px-4 py-3.5 text-gray-700">
                    Drivers ready to compare real underwriting rates and bind coverage today
                  </td>
                  <td className="px-4 py-3.5 text-gray-700">
                    Side-by-side live quotes from {carrierCount} Oklahoma carriers
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-emerald-700">
                    Live carrier comparison
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-8 rounded-2xl border border-gray-200 bg-gray-50 p-6 text-xs text-gray-600 leading-relaxed">
            <p className="font-semibold text-gray-900 mb-1">
              Local Oklahoma Independent Agency &middot; {founderConfig.name} (OID License #
              {agencyConfig.oklahomaLicenseNumber})
            </p>
            <p>
              All interactive calculators provide illustrative Oklahoma planning estimates only and
              are not binding carrier quotes. {oklahomaCompliance.disclosures.quoteAccuracy}{' '}
              {oklahomaCompliance.disclosures.notAllCarriers} Prefer to speak directly with a
              licensed Tulsa agent? Call{' '}
              <a href={`tel:${agencyConfig.telephoneE164}`} className="text-blue-700 underline font-medium">
                {agencyConfig.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Hub Links */}
      <CoveragePillarLinks currentHref={PAGE_PATH} />
      <TulsaCityHubLinks />
    </div>
  );
}
