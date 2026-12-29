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
  buildHowToNode,
  buildServiceNode,
  buildWebPageNode,
  OKLAHOMA_STATE_WIKIDATA,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/cheap-car-insurance-near-me';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Cheap Car Insurance Near Me in Tulsa & OK (2026–2027) | Online Quotes',
  absoluteTitle: true,
  description:
    'Find cheap car insurance near you in Tulsa & across Oklahoma for 2026–2027. Compare 25/50/25 liability & full coverage across 10 carriers with a local licensed OK agency.',
  path: PAGE_PATH,
  keywords: [
    'cheap car insurance near me',
    'car insurance near me tulsa',
    'affordable auto insurance near me oklahoma',
    'car insurance quotes near me',
    '25/50/25 liability car insurance oklahoma',
    'local car insurance agency tulsa ok',
  ],
});

const lowerCostSteps = [
  {
    anchorId: 'step-compare-carriers',
    name: 'Compare 10 Oklahoma-Licensed Carriers at Identical Limits',
    text: 'Every insurance company uses a different pricing formula for Tulsa and Oklahoma ZIP codes. Comparing 10 carriers at the exact same liability limits and deductibles exposes wide price gaps immediately.',
  },
  {
    anchorId: 'step-match-coverage',
    name: 'Match Coverage to Your Vehicle Value & Lender Rules',
    text: 'Carry at least Oklahoma’s 25/50/25 minimum liability legally, and pair comprehensive plus collision when financing a vehicle or protecting against Oklahoma hail and collision losses.',
  },
  {
    anchorId: 'step-tune-deductibles',
    name: 'Optimize Comprehensive & Collision Deductibles',
    text: 'Choosing a $1,000 collision deductible while keeping a $500 comprehensive deductible (for Tulsa hail and glass) often balances lower monthly premiums with realistic out-of-pocket protection.',
  },
  {
    anchorId: 'step-stack-discounts',
    name: 'Verify Every Eligible Oklahoma Discount',
    text: 'Check multi-vehicle, home or renters bundling, safe driver, defensive driving course, good student, paperless billing, auto-pay, and usage-based telematics discounts before binding.',
  },
  {
    anchorId: 'step-continuous-history',
    name: 'Maintain Continuous Insurance With Zero Lapse',
    text: 'Never cancel an existing policy until your new Oklahoma policy is bound—avoiding coverage lapses protects your prior-insurance tier and prevents OKIVS/UVED notices.',
  },
];

const faqs = [
  {
    question: 'How do I find the cheapest car insurance near me in Tulsa or Oklahoma for 2026–2027?',
    answer: `Comparing personal auto quotes from multiple Oklahoma-licensed carriers at identical coverage limits is the most reliable way to find lower rates. Our local Tulsa independent agency (OK License #${agencyConfig.oklahomaLicenseNumber}) compares ${carrierCount} carriers side by side—including Progressive, GEICO, Safeco, Mercury, Equity, Harbor, Bristol West, National General, Falcon, and Assurance America.`,
  },
  {
    question: 'Where is your local Tulsa car insurance office located?',
    answer: `Our licensed Oklahoma office is located at ${agencyConfig.address.street}, ${agencyConfig.address.city}, ${agencyConfig.address.state} ${agencyConfig.address.zip}—conveniently off South Sheridan and East 61st near I-44 and US-169, serving Midtown Tulsa, Downtown, Brookside, South Tulsa, Broken Arrow, Bixby, Jenks, Owasso, Sand Springs, Sapulpa, and drivers statewide online or by phone at ${agencyConfig.phone}.`,
  },
  {
    question: 'What is Oklahoma’s minimum car insurance requirement?',
    answer:
      'Oklahoma law requires personal auto drivers to carry at least 25/50/25 liability insurance: $25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage liability, verified continuously via the Oklahoma Insurance Verification System (OKIVS).',
  },
  {
    question: 'How do local Tulsa independent agencies compare to national direct insurers on claims and service?',
    answer:
      'When you buy through a local independent agency, your policy is backed by the same established national or regional carrier claims networks (such as Progressive, GEICO, Safeco, or Mercury), while you gain a local Tulsa agent who helps you compare renewals across 10 carriers, adjust deductibles, and resolve policy questions without starting over at a call center.',
  },
  {
    question: 'Can I compare quotes and get proof of insurance online the same day?',
    answer: `Yes. You can submit your quote request online in minutes or call ${agencyConfig.phone}. Once you select a carrier and bind coverage with a licensed Oklahoma agent, digital Oklahoma insurance ID cards—and electronic SR-22 filings when needed—are often delivered the same day.`,
  },
  {
    question: 'Does a "no deposit" ($0 down) car insurance policy exist near me in Oklahoma?',
    answer:
      'No licensed Oklahoma insurer binds coverage with $0 down; an initial payment (typically the first monthly installment) is required to activate your policy. Comparing 10 carriers helps you find lower upfront installment plans and flexible monthly billing.',
  },
  {
    question: 'Why does car insurance cost different amounts in nearby Tulsa ZIP codes?',
    answer:
      'Carriers price every ZIP code using localized crash frequency along corridors like I-44, US-169, US-75, and the BA Expressway, vehicle theft claims, repair labor rates, and severe hailstorm history. Even adjacent Tulsa ZIPs like 74104, 74133, 74137, and 74145 can price differently across insurers.',
  },
  {
    question: 'What if I have tickets, an at-fault accident, or need an SR-22 near me?',
    answer:
      'We work with both standard and non-standard Oklahoma carriers that specialize in drivers with speeding tickets, recent accidents, coverage lapses, or SR-22 filing orders—helping you get legal coverage quickly while building a path back to preferred pricing.',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Cheap Car Insurance Near Me in Tulsa & Oklahoma (2026–2027)',
    description:
      'Compare cheap car insurance near you in Tulsa and across Oklahoma for 2026–2027 across 10 carriers with a licensed local independent agency.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2026-04-27',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer', "[data-speakable='true']"],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Cheap Car Insurance Near Me', path: PAGE_PATH },
  ]),
  buildServiceNode({
    pageUrl: PAGE_URL,
    name: 'Local Personal Auto Insurance Quote Comparison Near You in Oklahoma',
    serviceType: 'Auto Insurance',
    category: 'Auto Insurance',
    description: `Side-by-side personal auto insurance quote comparison across ${carrierCount} Oklahoma-licensed carriers for Tulsa metro and statewide Oklahoma drivers.`,
    areaServed: [
      ...buildCityAreaServed('tulsa'),
      { '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA },
    ],
  }),
  buildHowToNode({
    pageUrl: PAGE_URL,
    name: '5 Steps to Find Cheaper Car Insurance Near You in Oklahoma',
    description:
      'Actionable steps Oklahoma drivers use to compare local carriers, optimize deductibles, and qualify for stackable discounts.',
    totalTime: 'PT10M',
    steps: lowerCostSteps,
  }),
  buildFaqNode(PAGE_URL, faqs),
]);

export default function CheapInsuranceNearMe() {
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
              <li className="text-white font-medium">Cheap Car Insurance Near Me</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Cheap Car Insurance Near Me in Tulsa &amp; Oklahoma (2026–2027)
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Compare personal auto insurance quotes from {carrierCount} carriers online or at our local Tulsa agency (OK License #{agencyConfig.oklahomaLicenseNumber})—fast quotes for Oklahoma 25/50/25 liability, full coverage, and SR-22 filings.
            </p>

            {/* 40–60w Direct-Answer Featured Snippet Box */}
            <div
              className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 mb-8"
              data-speakable="true"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200 mb-1.5">
                Quick Answer
              </p>
              <p className="text-white leading-relaxed">
                To find cheap car insurance near you in Oklahoma, compare identical <strong>25/50/25 liability</strong> or full-coverage quotes across multiple carriers at once. Because Tulsa and Oklahoma ZIP codes price differently at every insurer, our local agency at <strong>6010 S 66th E Ave Suite C, Tulsa</strong> compares {carrierCount} carriers side by side with same-day digital proof of insurance.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors text-center"
              >
                Compare {carrierCount} Carriers Online
              </Link>
              <Link
                href="/estimate"
                className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
              >
                Try Instant Rate Estimator
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Local Proximity & NAP Entity Section */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Local Licensed Oklahoma Agency Serving Tulsa &amp; Statewide Drivers
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              When you search &quot;cheap car insurance near me,&quot; most results route you to out-of-state lead aggregators that resell your phone number. <strong>{agencyConfig.name}</strong> ({agencyConfig.legalName}) is a real brick-and-mortar independent insurance agency right here in Tulsa at{' '}
              <strong>
                {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state}{' '}
                {agencyConfig.address.zip}
              </strong>{' '}
              (minutes from South Sheridan Road, South Memorial Drive, East 61st Street, I-44, and US-169). Call{' '}
              <a href={cleanPhoneHref} className="text-blue-700 font-semibold hover:underline">
                {agencyConfig.phone}
              </a>{' '}
              or compare online in minutes.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-700">
              <span><strong>License:</strong> Oklahoma Insurance Dept. #{agencyConfig.oklahomaLicenseNumber}</span>
              <span><strong>Hours:</strong> Mon–Fri 9:00 AM – 5:00 PM CST</span>
              <a
                href={agencyConfig.google.businessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 font-semibold hover:underline"
              >
                Google Maps Directions &rarr;
              </a>
            </div>
          </div>

          {/* Table 1: Tulsa Neighborhood & ZIP Code Rating Factors */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Tulsa Neighborhoods, ZIP Codes &amp; Local Auto Insurance Factors
            </h2>
            <p className="text-gray-600 mb-5">
              Carriers evaluate localized traffic corridors, hail patterns, and repair density down to the ZIP code. Here is how key Tulsa metro areas differ when quoting coverage near you:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Tulsa Area / Suburb</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Primary ZIP Codes</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Key Commute Corridors</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Primary Coverage Priority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Midtown, Cherry St &amp; Brookside</td>
                    <td className="px-4 py-3 text-gray-700">74104, 74105, 74114</td>
                    <td className="px-4 py-3 text-gray-600">Peoria Ave, Utica Ave, I-44, Riverside Dr</td>
                    <td className="px-4 py-3 text-gray-600">Higher property damage limits &amp; comprehensive for street/tree parking</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Downtown &amp; Arts District</td>
                    <td className="px-4 py-3 text-gray-700">74103, 74119, 74120</td>
                    <td className="px-4 py-3 text-gray-600">Inner Dispersal Loop (IDL), I-244, US-75</td>
                    <td className="px-4 py-3 text-gray-600">Uninsured motorist &amp; collision for high-density traffic</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">South Tulsa &amp; Memorial Corridor</td>
                    <td className="px-4 py-3 text-gray-700">74133, 74136, 74137, 74145</td>
                    <td className="px-4 py-3 text-gray-600">US-169, Creek Turnpike, 71st &amp; Memorial</td>
                    <td className="px-4 py-3 text-gray-600">Home + auto bundling &amp; $500 hail/comprehensive deductibles</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">East &amp; West Tulsa</td>
                    <td className="px-4 py-3 text-gray-700">74107, 74115, 74128, 74131</td>
                    <td className="px-4 py-3 text-gray-600">I-44, US-75, Admiral Pl, Highway 412</td>
                    <td className="px-4 py-3 text-gray-600">Affordable 25/50/25 liability &amp; uninsured motorist protection</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Broken Arrow, Bixby &amp; Jenks</td>
                    <td className="px-4 py-3 text-gray-700">74011–74014, 74008, 74037</td>
                    <td className="px-4 py-3 text-gray-600">BA Expressway (SH-51), Creek Turnpike, US-75</td>
                    <td className="px-4 py-3 text-gray-600">Multi-car household &amp; teen driver good-student discounts</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Owasso, Sand Springs &amp; Sapulpa</td>
                    <td className="px-4 py-3 text-gray-700">74055, 74063, 74066</td>
                    <td className="px-4 py-3 text-gray-600">US-169 N, US-412 W, I-44 / SH-66</td>
                    <td className="px-4 py-3 text-gray-600">Comprehensive (hail &amp; wildlife) + commuter mileage review</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Local Independent Agency vs Single-Carrier Direct */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Independent Local Agency vs. Single-Carrier Direct Quotes
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Feature</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Cheapest Car Insurance Tulsa (Independent)</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Single Captive / Direct Carrier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Carriers Quoted in One Request</td>
                    <td className="px-4 py-3 text-green-800 font-medium">{carrierCount} Oklahoma-licensed carriers compared side by side</td>
                    <td className="px-4 py-3 text-gray-600">1 carrier only</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Standard + Non-Standard / SR-22 Options</td>
                    <td className="px-4 py-3 text-green-800 font-medium">Both clean-record and high-risk/SR-22 carriers available</td>
                    <td className="px-4 py-3 text-gray-600">Often declines lapses, DUIs, or SR-22 filings</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Renewal Re-Shopping</td>
                    <td className="px-4 py-3 text-green-800 font-medium">Local agent can re-shop across {carrierCount} carriers if rates jump</td>
                    <td className="px-4 py-3 text-gray-600">Must manually reapply elsewhere</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Oklahoma Law &amp; UVED Guidance</td>
                    <td className="px-4 py-3 text-green-800 font-medium">Licensed local OK agents (OID #{agencyConfig.oklahomaLicenseNumber})</td>
                    <td className="px-4 py-3 text-gray-600">Out-of-state call center script</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 5 Steps HowTo Section (1:1 with HowTo JSON-LD) */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              5 Steps to Lower Your Car Insurance Cost Near You
            </h2>
            <ol className="space-y-4">
              {lowerCostSteps.map((step, idx) => (
                <li
                  key={step.anchorId}
                  id={step.anchorId}
                  className="flex gap-4 items-start bg-gray-50 p-5 rounded-xl border border-gray-200"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{step.name}</h3>
                    <p className="text-gray-700 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Visible SSR FAQ Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions About Cheap Car Insurance Near You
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
              Compare {carrierCount} Carriers Near You Today
            </h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Start online in minutes or call our Tulsa office at {agencyConfig.phone}. Licensed Oklahoma independent agency (License #{agencyConfig.oklahomaLicenseNumber}).
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-block bg-white text-blue-900 px-8 py-3.5 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                Start Free Online Quote
              </Link>
              <Link
                href="/contact"
                className="inline-block bg-blue-700 text-white border border-blue-400 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                Office Directions &amp; Carrier Directory
              </Link>
            </div>
            <p className="text-xs text-blue-200 mt-5">
              {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}
            </p>
          </div>
        </div>
      </section>

      <CoveragePillarLinks />
      <TulsaCityHubLinks currentSlug="near-me" />
    </div>
  );
}
