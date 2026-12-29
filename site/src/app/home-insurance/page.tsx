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
  OKLAHOMA_STATE_WIKIDATA,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/home-insurance';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Tulsa & Oklahoma Home Insurance + Auto Bundles (2026–2027) | Free Quote',
  absoluteTitle: true,
  description:
    'Compare Tulsa & Oklahoma homeowners insurance with hail, wind & tornado protection—plus home and auto bundle quotes from a licensed Oklahoma independent agency.',
  path: PAGE_PATH,
  keywords: [
    'home insurance tulsa ok',
    'oklahoma homeowners insurance quotes',
    'home and auto insurance bundle oklahoma',
    'tulsa hail windstorm roof deductible',
    'cheap home insurance oklahoma',
  ],
});

const faqs = [
  {
    question: 'Is it wise to bundle home and auto insurance in Tulsa and Oklahoma?',
    answer:
      'In many cases, yes. Bundling homeowners and personal auto coverage with the same carrier group frequently unlocks multi-policy discounts on both policies and simplifies billing. However, because Oklahoma roof and wind/hail pricing varies sharply by insurer, our independent agents always compare the bundled total against separate standalone carriers to verify which option gives you the strongest value.',
  },
  {
    question: 'How much does it cost to insure a $300,000 home in Oklahoma?',
    answer:
      'Oklahoma homeowners insurance premiums for a $300,000 dwelling depend heavily on roof age and material (impact-resistant Class 4 shingles vs. older architectural shingles), wind/hail deductible (1% vs. 2% vs. flat dollar), claims history, credit-based insurance score, and ZIP code. Because Oklahoma experiences frequent hailstorms and severe thunderstorms, comparing multiple independent carriers is essential.',
  },
  {
    question: 'Does Oklahoma home insurance cover tornado, wind, and hail damage?',
    answer:
      'Standard HO-3 homeowners policies in Oklahoma generally cover sudden windstorm, tornado, and hail damage to your dwelling, roof, and personal property, subject to your policy’s wind/hail deductible and roof settlement terms (Replacement Cost Value vs. Actual Cash Value). Flooding from rising groundwater is excluded and requires separate flood insurance.',
  },
  {
    question: 'What is the difference between Replacement Cost Value (RCV) and Actual Cash Value (ACV) on an Oklahoma roof?',
    answer:
      'Replacement Cost Value (RCV) pays the cost to replace a storm-damaged roof with similar new materials minus your deductible, while Actual Cash Value (ACV) subtracts depreciation for the roof’s age—meaning a 12-to-15-year-old Tulsa roof on an ACV schedule could leave you paying a large portion of the replacement out of pocket.',
  },
  {
    question: 'What is a 1% or 2% wind/hail deductible in Oklahoma?',
    answer:
      'Many Oklahoma homeowners policies use a percentage deductible specifically for wind and hail claims calculated against your Coverage A dwelling limit—not the repair bill. On a $300,000 insured dwelling, a 1% wind/hail deductible equals $3,000 and a 2% deductible equals $6,000. Choosing a higher deductible lowers annual premium, so match it carefully to your savings.',
  },
  {
    question: 'Which home insurance company in Oklahoma offers the cheapest rates?',
    answer:
      'No single carrier is lowest across every Tulsa or Oklahoma neighborhood because roof-age rules, wind/hail surcharges, and multi-policy auto discounts vary dramatically between insurers. Quoting multiple carriers through an independent agency lets you compare both price and roof-coverage fine print side by side.',
  },
  {
    question: 'How can Oklahoma homeowners lower their home insurance premium without losing storm protection?',
    answer:
      'Key levers include bundling home and auto insurance, upgrading to UL 2218 Class 4 impact-resistant roofing shingles (which many Oklahoma carriers credit with substantial roof discounts), installing monitored security/fire alarms, reviewing wind/hail deductible tiers, and re-shopping across independent carriers at renewal.',
  },
  {
    question: 'Does homeowners insurance cover flood or earthquake damage in Oklahoma?',
    answer:
      'No. Standard homeowners policies exclude flood damage (rising surface water) and earthquake damage. Both can be added through separate endorsements or standalone policies—worth considering in Tulsa floodplains near the Arkansas River, Bird Creek, or Mingo Creek, and across central Oklahoma seismic zones.',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Tulsa & Oklahoma Home Insurance + Auto Bundles (2026–2027)',
    description:
      'Compare Tulsa and Oklahoma homeowners insurance coverage, wind/hail deductibles, roof RCV vs ACV terms, and home + auto bundle options.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2025-02-03',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer', "[data-speakable='true']"],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Home Insurance Tulsa & Oklahoma', path: PAGE_PATH },
  ]),
  buildServiceNode({
    pageUrl: PAGE_URL,
    name: 'Tulsa & Oklahoma Homeowners Insurance & Auto Bundle Comparison',
    serviceType: 'Homeowners Insurance',
    category: 'Home Insurance',
    description:
      'Independent Oklahoma homeowners insurance and home + auto multi-policy bundle comparison for Tulsa and statewide homeowners.',
    areaServed: [
      ...buildCityAreaServed('tulsa'),
      { '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA },
    ],
  }),
  buildFaqNode(PAGE_URL, faqs),
]);

export default function HomeInsurance() {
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
              <li className="text-white font-medium">Home Insurance Tulsa &amp; Oklahoma</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Home Insurance in Tulsa &amp; Oklahoma + Auto Bundles (2026–2027)
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Protect your Oklahoma home against tornado, wind, and hailstorms—and compare home + auto multi-policy bundles with a licensed local Tulsa independent agency (OID License #{agencyConfig.oklahomaLicenseNumber}).
            </p>

            {/* 40–60w Direct-Answer Featured Snippet Box */}
            <div
              className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 mb-8"
              data-speakable="true"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200 mb-1.5">
                Quick Answer: Oklahoma Home Insurance &amp; Bundling
              </p>
              <p className="text-white leading-relaxed">
                Oklahoma homeowners policies cover dwelling, personal property, liability, and wind/hail storm losses—with pricing driven primarily by roof age, Class 4 shingle credits, and 1%–2% wind/hail deductibles. Comparing standalone and bundled home + auto policies across independent carriers helps you protect your home without overpaying.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={cleanPhoneHref}
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                Call {agencyConfig.phone} for Home Quote
              </a>
              <Link
                href="/quote"
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors"
              >
                Bundle With Auto Quote Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Table 1: Standard Oklahoma HO-3 Coverage Breakdown */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              What Standard Oklahoma Homeowners Insurance (HO-3) Covers
            </h2>
            <p className="text-gray-600 mb-5">
              Whether you are buying your first home in Tulsa or reviewing a renewal rate hike, understanding the six core coverage lines prevents costly storm-claim surprises:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Policy Section</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Coverage Name</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">What It Protects in Oklahoma</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Coverage A</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">Dwelling Coverage</td>
                    <td className="px-4 py-3 text-gray-600">Structure of your home—roof, walls, foundation, attached garage—against fire, hail, wind, tornado, and lightning</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Coverage B</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">Other Structures</td>
                    <td className="px-4 py-3 text-gray-600">Detached garages, backyard fences, sheds, carports, and gazebos (commonly 10% of Coverage A)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Coverage C</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">Personal Property</td>
                    <td className="px-4 py-3 text-gray-600">Furniture, appliances, electronics, clothing, and tools inside your home (verify RCV vs. ACV)</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Coverage D</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">Loss of Use (ALE)</td>
                    <td className="px-4 py-3 text-gray-600">Temporary hotel, rental housing, and extra meal expenses if severe storm or fire makes your home uninhabitable</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Coverage E</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">Personal Liability</td>
                    <td className="px-4 py-3 text-gray-600">Legal defense and injury/damage claims if someone is hurt on your property</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Coverage F</td>
                    <td className="px-4 py-3 text-gray-800 font-medium">Medical Payments to Others</td>
                    <td className="px-4 py-3 text-gray-600">Small no-fault medical bills for guests injured on your premises</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Oklahoma Hail/Windstorm Deductible & Roof Settlement Comparison */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma Wind, Hail &amp; Roof Deductible Options Compared
            </h2>
            <p className="text-gray-600 mb-5">
              In Tulsa and across Oklahoma, roof settlement terms and wind/hail deductibles are the biggest hidden difference between two home quotes:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Deductible / Roof Option</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Example on $300k Dwelling</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Impact on Annual Premium</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Key Watch-Out</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">1% Wind / Hail Deductible</td>
                    <td className="px-4 py-3 text-gray-700">$3,000 out-of-pocket</td>
                    <td className="px-4 py-3 text-gray-700">Moderate</td>
                    <td className="px-4 py-3 text-gray-600">Popular balance for Tulsa homeowners protecting emergency cash</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">2% Wind / Hail Deductible</td>
                    <td className="px-4 py-3 text-gray-700">$6,000 out-of-pocket</td>
                    <td className="px-4 py-3 text-gray-700">Lower annual premium</td>
                    <td className="px-4 py-3 text-gray-600">Ensure lender allows 2% and your savings cover $6,000 after a hailstorm</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Roof Replacement Cost (RCV)</td>
                    <td className="px-4 py-3 text-gray-700">Full new-roof cost minus deductible</td>
                    <td className="px-4 py-3 text-gray-700">Higher than ACV</td>
                    <td className="px-4 py-3 text-gray-600">Strongest protection against $12k–$20k+ Oklahoma roof replacements</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Roof Actual Cash Value (ACV) / Scheduled</td>
                    <td className="px-4 py-3 text-gray-700">Depreciated value minus deductible</td>
                    <td className="px-4 py-3 text-gray-700">Lowest upfront premium</td>
                    <td className="px-4 py-3 text-gray-600">Older roofs (10–15+ yrs) lose heavy depreciation at claim time</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">UL 2218 Class 4 Impact-Resistant Roof</td>
                    <td className="px-4 py-3 text-gray-700">Hail-resistant shingle upgrade</td>
                    <td className="px-4 py-3 text-green-800 font-semibold">Significant carrier credit</td>
                    <td className="px-4 py-3 text-gray-600">Ask for contractor certificate to apply discount on renewal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 3: Home + Auto Bundle vs Standalone Comparison */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Bundling Home &amp; Auto Insurance vs. Splitting Carriers in Oklahoma
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Factor</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Home + Auto Bundle</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Separate Best-Fit Carriers</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Multi-Policy Discount</td>
                    <td className="px-4 py-3 text-gray-700">Applied to both auto and homeowners policies (varies by carrier)</td>
                    <td className="px-4 py-3 text-gray-600">No multi-policy credit</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">When It Wins</td>
                    <td className="px-4 py-3 text-gray-700">Clean driving record + newer roof + standard carrier appetite</td>
                    <td className="px-4 py-3 text-gray-600">Older roof, prior claims, or one high-risk/SR-22 driver in household</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Single-Event Deductible Benefit</td>
                    <td className="px-4 py-3 text-gray-700">Some carriers waive auto deductible if same Oklahoma hailstorm hits home &amp; car</td>
                    <td className="px-4 py-3 text-gray-600">Separate deductibles apply to each carrier</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Visible SSR FAQ Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions About Oklahoma Home Insurance &amp; Bundling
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

          {/* CTA */}
          <div className="bg-blue-900 text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Compare Tulsa Home Insurance &amp; Auto Bundles Today
            </h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Call {agencyConfig.phone} to compare homeowners coverage and auto bundle options across our {carrierCount} auto partners and homeowners markets—no obligation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={cleanPhoneHref}
                className="inline-block bg-white text-blue-900 px-8 py-3.5 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                Call {agencyConfig.phone}
              </a>
              <Link
                href="/quote"
                className="inline-block bg-blue-700 text-white border border-blue-400 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                Request Auto + Home Quote Online
              </Link>
            </div>
            <p className="text-xs text-blue-200 mt-5">
              {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}
            </p>
          </div>
        </div>
      </section>

      <CoveragePillarLinks currentHref="/home-insurance" />
      <TulsaCityHubLinks variant="compact" />
    </div>
  );
}
