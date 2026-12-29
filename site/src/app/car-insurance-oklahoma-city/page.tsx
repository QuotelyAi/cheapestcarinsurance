import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildCityAreaServed,
  buildFaqNode,
  buildGraph,
  buildServiceNode,
  buildWebPageNode,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/car-insurance-oklahoma-city';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Cheap Car Insurance Oklahoma City (2026–2027) | Compare 10 Carriers',
  absoluteTitle: true,
  description:
    'Compare Oklahoma City car insurance rates for 2026–2027 across 10 carriers. Fast online quotes for 25/50/25 liability, full coverage & SR-22 in OKC, Edmond, Norman & Moore.',
  path: PAGE_PATH,
  keywords: [
    'cheap car insurance oklahoma city',
    'affordable auto insurance okc',
    'car insurance quotes oklahoma city 2026',
    'oklahoma city 25/50/25 liability insurance',
    'edmond norman moore car insurance quotes',
  ],
});

const faqs = [
  {
    question: 'How do Oklahoma City drivers find the cheapest car insurance in 2026–2027?',
    answer: `Because OKC metro ZIP codes vary significantly in traffic density, theft history, and spring hail exposure, comparing ${carrierCount} Oklahoma-licensed carriers side by side at identical coverage limits and deductibles is the fastest way to uncover lower rates.`,
  },
  {
    question: 'What are the minimum auto insurance requirements in Oklahoma City?',
    answer:
      'Oklahoma City drivers must carry at least Oklahoma’s 25/50/25 minimum liability coverage: $25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage per accident, verified continuously through OKIVS.',
  },
  {
    question: 'Is car insurance more expensive in Oklahoma City than in Tulsa?',
    answer:
      'Pricing depends on the exact ZIP code and carrier, though central Oklahoma City ZIPs often price slightly higher than Tulsa on average due to heavier I-35/I-40/I-44/I-235 crossroads traffic and frequent severe hailstorms across Oklahoma and Cleveland counties. Suburban OKC areas such as Edmond, Yukon, and Norman often see distinct rating tiers.',
  },
  {
    question: 'Is comprehensive coverage important for Oklahoma City drivers?',
    answer:
      'Yes. Central Oklahoma sits directly inside one of the nation’s most active spring hail and tornado corridors. Comprehensive coverage protects against hail, wind, falling debris, broken glass, flooding, and vehicle theft—none of which are covered by liability or collision alone.',
  },
  {
    question: 'Can I compare OKC car insurance quotes online without visiting an office?',
    answer: `Yes. Our licensed Oklahoma independent agency (OK License #${agencyConfig.oklahomaLicenseNumber}) quotes and binds policies 100% online or by phone (${agencyConfig.phone}) for drivers in Oklahoma City, Edmond, Norman, Moore, Yukon, Mustang, Midwest City, and Del City—with same-day digital proof of insurance once bound.`,
  },
  {
    question: 'Does your agency offer SR-22 filings for Oklahoma City drivers?',
    answer:
      'Yes. We work with multiple Oklahoma carriers that file electronic SR-22 certificates directly with Service Oklahoma (both owner and non-owner SR-22 policies) so OKC drivers can complete license reinstatement quickly.',
  },
  {
    question: 'Which highways and intersections impact Oklahoma City auto insurance claims?',
    answer:
      'High-volume commuter interchanges along I-35, I-40, I-44, I-235 (Broadway Extension), the John Kilpatrick Turnpike, and Northwest Expressway drive elevated collision claim frequency across metro OKC—making uninsured motorist coverage and adequate property damage limits especially valuable.',
  },
  {
    question: 'What discounts help lower OKC car insurance premiums?',
    answer:
      'Common discounts include multi-policy home or renters bundling, multi-vehicle households, accident-free driving records, defensive driving certificates, good student discounts (OU/UCO/OCU/high school students), paperless/auto-pay billing, and safe-driver telematics programs. Eligibility varies by carrier.',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Cheap Car Insurance in Oklahoma City (2026–2027)',
    description:
      'Compare Oklahoma City personal auto insurance rates for 2026–2027 across 10 carriers. Includes OKC ZIP & highway profiles, OKC vs. Tulsa comparison, and 8 FAQs.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2026-04-27',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer', "[data-speakable='true']"],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Car Insurance Oklahoma City', path: PAGE_PATH },
  ]),
  buildServiceNode({
    pageUrl: PAGE_URL,
    name: 'Oklahoma City Personal Auto Insurance Comparison',
    serviceType: 'Auto Insurance',
    category: 'Auto Insurance',
    description: `Side-by-side personal auto insurance quote comparison across ${carrierCount} carriers for Oklahoma City, Edmond, Norman, Moore, Yukon, and Midwest City drivers.`,
    areaServed: buildCityAreaServed('oklahoma-city'),
  }),
  buildFaqNode(PAGE_URL, faqs),
]);

export default function CheapInsuranceOKC() {
  const cleanPhoneHref = `tel:+1${agencyConfig.phone.replace(/\D/g, '')}`;

  return (
    <div className="min-h-screen bg-white">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium">Car Insurance Oklahoma City</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Cheap Car Insurance in Oklahoma City (2026–2027)
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Compare personal auto insurance quotes from {carrierCount} carriers across Oklahoma City, Edmond, Norman, Moore, Yukon, and Midwest City—100% online or by phone with a licensed Oklahoma agency (OID License #{agencyConfig.oklahomaLicenseNumber}).
            </p>

            {/* Direct-Answer Featured Snippet Box */}
            <div
              className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 mb-8"
              data-speakable="true"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200 mb-1.5">
                Quick Answer: Oklahoma City Car Insurance
              </p>
              <p className="text-white leading-relaxed">
                Oklahoma City drivers must carry at least <strong>25/50/25 liability coverage</strong> under Oklahoma law. Because I-35/I-40/I-44 commuter density and spring hail risk vary across OKC metro ZIPs (73102–73170), comparing {carrierCount} independent Oklahoma carriers side by side is the fastest way to lower your liability or full-coverage rate.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors text-center"
              >
                Compare {carrierCount} OKC Carriers
              </Link>
              <Link
                href="/estimate"
                className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
              >
                Estimate Your OKC Rate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Table 1: OKC Metro ZIP Codes & Corridors */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma City Metro Corridors, ZIP Codes &amp; Rating Factors
            </h2>
            <p className="text-gray-600 mb-5">
              From Bricktown and Midtown OKC to the Kilpatrick Turnpike and Moore/Norman corridor, insurers price each part of the OKC metro using localized traffic and weather data:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">OKC Area / Suburb</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Key ZIP Codes</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Major Highway Corridors</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Coverage Focus</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Downtown, Bricktown &amp; Midtown OKC</td>
                    <td className="px-4 py-3 text-gray-700">73102, 73103, 73106</td>
                    <td className="px-4 py-3 text-gray-600">I-40, I-235, I-35 Crosstown</td>
                    <td className="px-4 py-3 text-gray-600">Uninsured motorist + higher property damage limits</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">North OKC, Nichols Hills &amp; Quail Creek</td>
                    <td className="px-4 py-3 text-gray-700">73114, 73116, 73118, 73120</td>
                    <td className="px-4 py-3 text-gray-600">Lake Hefner Pkwy (SH-74), Kilpatrick Tpke, I-44</td>
                    <td className="px-4 py-3 text-gray-600">Home + auto bundles, split comp/collision deductibles</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Northwest OKC, Warr Acres &amp; Bethany</td>
                    <td className="px-4 py-3 text-gray-700">73112, 73132, 73162</td>
                    <td className="px-4 py-3 text-gray-600">NW Expressway, Council Rd, Kilpatrick Tpke</td>
                    <td className="px-4 py-3 text-gray-600">Multi-carrier comparison for hail &amp; commuter traffic</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">South OKC, Moore &amp; Norman</td>
                    <td className="px-4 py-3 text-gray-700">73159, 73170, 73160, 73069</td>
                    <td className="px-4 py-3 text-gray-600">I-35 S, I-240, Sooner Rd</td>
                    <td className="px-4 py-3 text-gray-600">Strong comprehensive hail/tornado protection + student discounts</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Edmond, Yukon, Mustang &amp; Midwest City</td>
                    <td className="px-4 py-3 text-gray-700">73003, 73013, 73099, 73110</td>
                    <td className="px-4 py-3 text-gray-600">I-35 N, I-40 E/W, Kilpatrick Tpke</td>
                    <td className="px-4 py-3 text-gray-600">Multi-vehicle family discounts &amp; safe-driver telematics</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Oklahoma City vs Tulsa Auto Insurance Comparison */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma City vs. Tulsa Car Insurance Comparison
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Comparison Factor</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Oklahoma City Metro</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Tulsa Metro</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">State Minimum Liability Law</td>
                    <td className="px-4 py-3 text-gray-700">25/50/25 (Oklahoma statutory minimum)</td>
                    <td className="px-4 py-3 text-gray-700">25/50/25 (Oklahoma statutory minimum)</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Primary Highway Network</td>
                    <td className="px-4 py-3 text-gray-600">I-35, I-40, I-44, I-235, Kilpatrick Turnpike</td>
                    <td className="px-4 py-3 text-gray-600">I-44, US-169, US-75, BA Expressway, Creek Turnpike</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Severe Weather Exposure</td>
                    <td className="px-4 py-3 text-gray-600">Very high spring hail &amp; tornado corridor (Moore/Norman/OKC)</td>
                    <td className="px-4 py-3 text-gray-600">High spring hail, windstorms &amp; flash flooding</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Carrier Options via Our Agency</td>
                    <td className="px-4 py-3 text-gray-700">All {carrierCount} Oklahoma carriers quoted online &amp; by phone</td>
                    <td className="px-4 py-3 text-gray-700">All {carrierCount} carriers online, by phone, or in-office</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Same-Day Digital ID &amp; SR-22</td>
                    <td className="px-4 py-3 text-gray-700">Available statewide upon binding</td>
                    <td className="px-4 py-3 text-gray-700">Available statewide upon binding</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Visible SSR FAQ Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions About Oklahoma City Car Insurance
            </h2>
            <div className="space-y-5">
              {faqs.map((faq) => (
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

          {/* Final CTA */}
          <div className="bg-blue-900 text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Compare {carrierCount} Carriers for Oklahoma City Today
            </h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Start your free online quote or call{' '}
              <a href={cleanPhoneHref} className="underline font-semibold text-white">
                {agencyConfig.phone}
              </a>{' '}
              to compare 25/50/25 liability, full coverage, and SR-22 rates across the OKC metro (OID License #{agencyConfig.oklahomaLicenseNumber}).
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-block bg-white text-blue-900 px-8 py-3.5 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                Start Free Online Quote
              </Link>
              <Link
                href="/cheap-car-insurance-oklahoma"
                className="inline-block bg-blue-700 text-white border border-blue-400 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                Compare Statewide Oklahoma Rates
              </Link>
            </div>
            <p className="text-xs text-blue-200 mt-5">
              {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}
            </p>
          </div>
        </div>
      </section>

      <CoveragePillarLinks variant="compact" />
      <TulsaCityHubLinks currentSlug="oklahoma-city" />
    </div>
  );
}
