import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildItemListNode,
  buildWebPageNode,
  OKLAHOMA_STATE_WIKIDATA,
  SCHEMA_IDS,
  toCanonicalUrl,
  buildServiceNode,
} from '@/lib/schema';

const PATH = '/coverage';
const PAGE_URL = toCanonicalUrl(PATH);

export const metadata: Metadata = buildMetadata({
  title: 'Oklahoma Car Insurance Coverage Types (2026–2027) | Tulsa Guide',
  absoluteTitle: true,
  description: `Compare Oklahoma car insurance coverage types—25/50/25 liability, full coverage, SR-22, uninsured motorist & non-owner—across ${carrierCount} carriers.`,
  path: PATH,
  keywords: [
    'oklahoma car insurance coverage types',
    'tulsa auto insurance coverages',
    '25/50/25 liability vs full coverage oklahoma',
    'sr22 uninsured motorist non owner oklahoma',
  ],
});

const COVERAGE_CARDS = [
  {
    href: '/coverage/liability',
    badge: 'Legally Required (47 O.S. § 7-601)',
    title: 'Oklahoma 25/50/25 Liability Car Insurance',
    summary:
      'State-minimum bodily injury and property damage coverage required on every registered vehicle in Oklahoma, plus higher 50/100/50 and 100/300/100 limit upgrades.',
    bestFor: 'Paid-off vehicles & budget-conscious Oklahoma drivers',
  },
  {
    href: '/coverage/full-coverage',
    badge: 'Lender Required & Hail Protection',
    title: 'Full Coverage Car Insurance (Comp + Collision)',
    summary:
      'Combines Oklahoma liability with collision and comprehensive coverage for Tulsa hailstorms, wind debris, glass, theft, deer strikes, and at-fault crashes.',
    bestFor: 'Financed, leased, or newer cars, SUVs & trucks',
  },
  {
    href: '/coverage/sr22',
    badge: 'Service Oklahoma E-Filing',
    title: 'SR-22 Insurance in Tulsa & Oklahoma',
    summary:
      'Electronic financial responsibility certification filed with Service Oklahoma after a DUI/IDAP, uninsured crash, excessive points, or license suspension.',
    bestFor: 'Drivers reinstating a suspended Oklahoma driver\'s license',
  },
  {
    href: '/coverage/uninsured-motorist',
    badge: '36 O.S. § 3636 Protection',
    title: 'Uninsured & Underinsured Motorist (UM/UIM)',
    summary:
      'Protects your medical bills and lost wages if an uninsured or hit-and-run driver injures you on Tulsa or Oklahoma highways. Offered automatically unless rejected in writing.',
    bestFor: 'Every Oklahoma highway commuter & family',
  },
  {
    href: '/coverage/non-owner',
    badge: 'No Vehicle Required',
    title: 'Non-Owner Car Insurance in Oklahoma',
    summary:
      'Affordable secondary liability coverage for drivers who borrow or rent vehicles, want to prevent a coverage lapse, or need a non-owner SR-22 filing.',
    bestFor: 'Car-free drivers, frequent renters & non-owner SR-22 filers',
  },
  {
    href: '/home-insurance',
    badge: 'Multi-Policy Bundle',
    title: 'Oklahoma Home & Auto Insurance Bundling',
    summary:
      'Compare bundled homeowners or renters insurance alongside personal auto coverage to evaluate multi-policy savings and Oklahoma wind/hail deductibles.',
    bestFor: 'Tulsa & Oklahoma homeowners and renters',
  },
];

const HUB_FAQS = [
  {
    question: 'What car insurance coverage is legally required in Oklahoma?',
    answer:
      'Under 47 O.S. § 7-601, every motor vehicle operated in Oklahoma must carry at least 25/50/25 liability insurance: $25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage per accident.',
  },
  {
    question: 'Is liability-only insurance cheaper than full coverage in Tulsa?',
    answer:
      'Yes. Because liability-only excludes comprehensive and collision coverage for your own vehicle, it carries a lower monthly premium—but leaves you paying out of pocket for Tulsa hail damage, theft, or at-fault repairs.',
  },
  {
    question: 'What coverage pays for Oklahoma hail and storm damage?',
    answer:
      'Comprehensive coverage pays for hail dents, windblown debris, shattered windshields, flood damage, theft, and animal collisions, subject to your chosen comprehensive deductible.',
  },
  {
    question: 'Is uninsured motorist coverage mandatory in Oklahoma?',
    answer:
      'Under 36 O.S. § 3636, Oklahoma insurers must include Uninsured Motorist Bodily Injury (UMBI) coverage on every auto policy unless the named insured signs a written rejection form.',
  },
  {
    question: 'Can I compare all Oklahoma coverage types across multiple carriers in one quote?',
    answer:
      `Yes. Our licensed independent Oklahoma agency (License #${agencyConfig.oklahomaLicenseNumber}) compares ${carrierCount} carriers side by side so you can view 25/50/25 liability, higher limits, full coverage deductibles, UM/UIM, and SR-22 pricing simultaneously.`,
  },
  {
    question: 'How do I know which coverage level fits my vehicle and budget?',
    answer:
      'If your car is financed or leased, your lender requires full coverage (comprehensive and collision). If you own your vehicle outright, compare the annual cost of comprehensive and collision against the car\'s current resale value and your ability to absorb a sudden loss.',
  },
];

export default function CoverageHubPage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PATH,
      name: 'Oklahoma Car Insurance Coverage Types (2026–2027)',
      description: `Complete guide to Oklahoma personal auto insurance coverages compared across ${carrierCount} carriers by a licensed Tulsa agency.`,
      type: 'CollectionPage',
      hasBreadcrumb: true,
      primaryImageId: SCHEMA_IDS.defaultImage,
      datePublished: '2026-12-29',
      dateModified: '2026-12-29',
      reviewedByFounder: true,
      speakableSelectors: ['h1', '.quick-answer'],
    }),
    buildBreadcrumbNode(PAGE_URL, [
      { name: 'Home', path: '/' },
      { name: 'Coverage Types', path: PATH },
    ]),
    buildServiceNode({
      pageUrl: PAGE_URL,
      name: 'Oklahoma Personal Auto Coverage Comparison',
      serviceType: 'Auto Insurance',
      description: `Multi-carrier comparison of Oklahoma liability, full coverage, SR-22, uninsured motorist, and non-owner auto insurance.`,
      areaServed: [{ '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA }],
    }),
    buildItemListNode({
      pageUrl: PAGE_URL,
      name: 'Oklahoma Auto Insurance Coverage Guides',
      items: COVERAGE_CARDS.map((card) => ({
        name: card.title,
        pathOrUrl: card.href,
        description: card.summary,
      })),
    }),
    buildFaqNode(PAGE_URL, HUB_FAQS),
  ]);

  return (
    <>
      <JsonLd id="schema-page" data={graph} />

      <div className="min-h-screen bg-white">
        <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex items-center gap-2 text-sm text-blue-200">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-white font-medium">Coverage Types</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
                Oklahoma Car Insurance Coverage Types (2026–2027)
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 mb-7 leading-relaxed">
                Understand every Oklahoma auto insurance coverage option—from state-minimum 25/50/25 liability and hail-ready
                full coverage to electronic SR-22 filings, uninsured motorist protection, and non-owner policies—compared
                across {carrierCount} licensed carriers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center"
                >
                  Compare All {carrierCount} Carriers
                </Link>
                <Link
                  href="/estimate"
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Try Oklahoma Rate Estimator
                </Link>
              </div>
            </div>
          </div>
        </section>

        <article className="py-12 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <section
              aria-label="Quick Answer"
              className="quick-answer bg-blue-50 border-l-4 border-blue-700 rounded-r-xl p-6 shadow-sm"
              data-speakable="true"
            >
              <h2 className="text-lg font-bold text-blue-950 mb-2">
                Which car insurance coverages do Oklahoma drivers need?
              </h2>
              <p className="text-gray-800 leading-relaxed m-0">
                Oklahoma law (47 O.S. § 7-601) mandates at least <strong>25/50/25 liability insurance</strong> on every
                registered vehicle. Financed or leased vehicles also require <strong>comprehensive and collision</strong>{' '}
                (&ldquo;full coverage&rdquo;), while <strong>Uninsured Motorist Bodily Injury</strong> (36 O.S. § 3636) is
                included unless rejected in writing. Drivers facing suspensions may also need an <strong>SR-22</strong> or{' '}
                <strong>non-owner</strong> filing.
              </p>
            </section>

            {/* Coverage Cards */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Explore Every Oklahoma Auto Coverage Guide
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {COVERAGE_CARDS.map((card) => (
                  <Link
                    key={card.href}
                    href={card.href}
                    className="group block bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:border-blue-500 hover:shadow-md transition-all"
                  >
                    <span className="inline-block text-xs font-semibold uppercase tracking-wide text-blue-800 bg-blue-50 px-2.5 py-1 rounded-full mb-3">
                      {card.badge}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 mb-2">
                      {card.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{card.summary}</p>
                    <p className="text-xs text-gray-500 border-t border-gray-100 pt-3">
                      <strong>Best for:</strong> {card.bestFor}
                    </p>
                  </Link>
                ))}
              </div>
            </section>

            {/* Master Comparison Table */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Side-by-Side Oklahoma Auto Coverage Matrix
              </h2>
              <p className="text-gray-600 mb-5">
                Use this quick-reference matrix to see what each coverage type pays for, whether Oklahoma law requires it,
                and whether a deductible applies:
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Oklahoma auto insurance coverage types compared by legal requirement, what it covers, and deductible rules
                  </caption>
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Coverage Type</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Required in Oklahoma?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Pays For</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Deductible?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Guide</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Liability (25/50/25+)</th>
                      <td className="px-4 py-3 text-gray-700 font-medium">Yes — Mandatory by law</td>
                      <td className="px-4 py-3 text-gray-700">Injuries &amp; property damage you cause to others</td>
                      <td className="px-4 py-3 text-gray-700">No</td>
                      <td className="px-4 py-3"><Link href="/coverage/liability" className="text-blue-700 underline font-medium">Liability Guide</Link></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Comprehensive</th>
                      <td className="px-4 py-3 text-gray-700">Required by lenders</td>
                      <td className="px-4 py-3 text-gray-700">Oklahoma hail, storm debris, flood, theft, glass, deer strikes</td>
                      <td className="px-4 py-3 text-gray-700">Yes ($250–$1,000)</td>
                      <td className="px-4 py-3"><Link href="/coverage/full-coverage" className="text-blue-700 underline font-medium">Full Coverage</Link></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Collision</th>
                      <td className="px-4 py-3 text-gray-700">Required by lenders</td>
                      <td className="px-4 py-3 text-gray-700">Repairs to your car after an impact with a vehicle or object</td>
                      <td className="px-4 py-3 text-gray-700">Yes ($500–$1,000)</td>
                      <td className="px-4 py-3"><Link href="/coverage/full-coverage" className="text-blue-700 underline font-medium">Full Coverage</Link></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Uninsured Motorist (UMBI)</th>
                      <td className="px-4 py-3 text-gray-700">Offered unless rejected in writing</td>
                      <td className="px-4 py-3 text-gray-700">Your bodily injuries caused by uninsured or hit-and-run drivers</td>
                      <td className="px-4 py-3 text-gray-700">No</td>
                      <td className="px-4 py-3"><Link href="/coverage/uninsured-motorist" className="text-blue-700 underline font-medium">UM/UIM Guide</Link></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">SR-22 Certification</th>
                      <td className="px-4 py-3 text-gray-700">Court / Service OK ordered</td>
                      <td className="px-4 py-3 text-gray-700">Proof of active 25/50/25 liability filed electronically with state</td>
                      <td className="px-4 py-3 text-gray-700">Filing fee applies</td>
                      <td className="px-4 py-3"><Link href="/coverage/sr22" className="text-blue-700 underline font-medium">SR-22 Guide</Link></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Non-Owner Liability</th>
                      <td className="px-4 py-3 text-gray-700">Optional / SR-22 without car</td>
                      <td className="px-4 py-3 text-gray-700">Secondary liability when driving borrowed or rented vehicles</td>
                      <td className="px-4 py-3 text-gray-700">No</td>
                      <td className="px-4 py-3"><Link href="/coverage/non-owner" className="text-blue-700 underline font-medium">Non-Owner Guide</Link></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Visible SSR FAQs */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Oklahoma Car Insurance Coverage FAQs
              </h2>
              <div className="space-y-4">
                {HUB_FAQS.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed m-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <TulsaCityHubLinks title="Compare Coverage Across Tulsa & Oklahoma Cities" showStatewide />

            <footer className="border-t border-gray-200 pt-6 text-xs text-gray-500 space-y-2">
              <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
              <p>{oklahomaCompliance.disclosures.quoteAccuracy}</p>
            </footer>
          </div>
        </article>
      </div>
    </>
  );
}
