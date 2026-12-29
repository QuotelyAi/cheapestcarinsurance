import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildHowToNode,
  buildServiceNode,
  buildWebPageNode,
  OKLAHOMA_STATE_WIKIDATA,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PATH = '/coverage/non-owner';
const PAGE_URL = toCanonicalUrl(PATH);

export const metadata: Metadata = buildMetadata({
  title: 'Non-Owner Car Insurance Oklahoma & Tulsa | Fast Quotes',
  absoluteTitle: true,
  description: `Compare affordable non-owner car insurance in Oklahoma & Tulsa across ${carrierCount} carriers. Ideal for borrowing cars, preventing lapses & non-owner SR-22 filings.`,
  path: PATH,
  keywords: [
    'non owner car insurance oklahoma',
    'non owners insurance tulsa',
    'non owner sr22 oklahoma',
    'cheap non owner auto insurance oklahoma',
    'car insurance without owning a car oklahoma',
  ],
});

const HOWTO_STEPS = [
  {
    name: 'Confirm You Meet Oklahoma Non-Owner Eligibility Rules',
    text: 'Verify that you do not own a titled vehicle, do not have regular daily access to a household member\'s car, and hold (or are reinstating) a valid driver\'s license.',
  },
  {
    name: 'Decide Whether You Need a Non-Owner SR-22 Filing',
    text: 'If Service Oklahoma requires an SR-22 certificate to reinstate your driving privileges, let your agent know upfront so only SR-22-eligible non-owner carriers are quoted.',
  },
  {
    name: 'Compare Non-Owner Quotes Across Eligible Oklahoma Carriers',
    text: 'Most insurers do not quote non-owner policies online through self-service forms. Our licensed Tulsa agents compare eligible Oklahoma carriers side by side for 25/50/25 or higher limits.',
  },
  {
    name: 'Bind Coverage & Maintain Continuous Insurance History',
    text: 'Complete your initial payment to lock in continuous insurance history (avoiding future lapse surcharges) and receive instant digital proof—plus same-day electronic SR-22 submission if required.',
  },
];

const NON_OWNER_FAQS = [
  {
    question: 'What is non-owner car insurance in Oklahoma?',
    answer:
      'Non-owner car insurance in Oklahoma is a personal liability policy (starting at 25/50/25 limits) for licensed drivers who do not own a car. It acts as secondary liability coverage when you occasionally borrow a friend\'s car or rent a vehicle, prevents coverage lapses between cars, and can satisfy Service Oklahoma SR-22 requirements.',
  },
  {
    question: 'Is non-owner car insurance cheaper than a standard auto policy in Oklahoma?',
    answer:
      'Yes—usually noticeably cheaper. Because a non-owner policy covers only liability (never comprehensive or collision for a specific vehicle) and assumes less frequent driving, insurers price non-owner coverage below standard owner policies.',
  },
  {
    question: 'What is the cheapest non-owner car insurance in Oklahoma?',
    answer:
      `Pricing varies by driving record, age, and whether you need an SR-22 filing. Because many national carriers do not advertise non-owner quotes online, calling our licensed Oklahoma agency (${agencyConfig.phone}) lets you compare eligible carriers across our ${carrierCount}-carrier network in one call.`,
  },
  {
    question: 'Can you still get non-owner car insurance if you live with someone who owns a car?',
    answer:
      'Usually no. Under Oklahoma underwriting guidelines, if a spouse, parent, or household member owns a vehicle you regularly have access to, insurers generally require you to be added as a listed driver on that household policy rather than buying a separate non-owner policy.',
  },
  {
    question: 'Can I use an Oklahoma non-owner policy to file an SR-22?',
    answer:
      'Yes. A non-owner SR-22 is the most affordable way to reinstate a suspended Oklahoma driver\'s license with Service Oklahoma when you do not currently own a vehicle.',
  },
  {
    question: 'Does non-owner car insurance cover damage to a borrowed or rental car?',
    answer:
      'No. Non-owner insurance only covers liability (bodily injury and property damage you cause to other people and their property). It does NOT include comprehensive or collision coverage for the vehicle you are driving. For rental car physical damage, use credit-card rental benefits or the rental agency\'s collision damage waiver (CDW).',
  },
  {
    question: 'Why buy non-owner car insurance if I am just between vehicles for a few months?',
    answer:
      'Letting your Oklahoma auto insurance lapse for even 30 days can cause carriers to reclassify you into a higher-risk tier when you buy your next car. Carrying an inexpensive non-owner policy preserves your continuous prior-insurance discount.',
  },
  {
    question: 'Can I buy temporary or 1-month car insurance in Oklahoma?',
    answer:
      'Standard Oklahoma auto insurers write 6-month or 12-month policies rather than true 1-day or 1-month policies. However, you can bind a standard or non-owner policy with monthly billing and cancel if you no longer need coverage (check whether a short-term cancellation fee applies).',
  },
  {
    question: 'What happens to my non-owner policy when I buy a car in Tulsa?',
    answer:
      'Notify our office as soon as you purchase a vehicle—we will convert or replace your non-owner policy with a standard owner liability or full coverage policy (preserving any active SR-22 filing seamlessly with zero lapse).',
  },
];

export default function NonOwnerCoveragePage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PATH,
      name: 'Non-Owner Car Insurance in Oklahoma & Tulsa (2026–2027 Guide)',
      description: `Compare affordable Oklahoma non-owner auto insurance and non-owner SR-22 filings across licensed carriers in Tulsa.`,
      hasBreadcrumb: true,
      primaryImageId: SCHEMA_IDS.defaultImage,
      datePublished: '2026-12-29',
      dateModified: '2026-12-29',
      reviewedByFounder: true,
      speakableSelectors: ['h1', '.quick-answer'],
    }),
    buildBreadcrumbNode(PAGE_URL, [
      { name: 'Home', path: '/' },
      { name: 'Coverage Types', path: '/coverage' },
      { name: 'Non-Owner Insurance', path: PATH },
    ]),
    buildServiceNode({
      pageUrl: PAGE_URL,
      name: 'Oklahoma Non-Owner Car Insurance & Non-Owner SR-22',
      serviceType: 'Non-Owner Auto Insurance',
      description: `Affordable Oklahoma non-owner liability coverage for car-free drivers, frequent renters, lapse prevention, and Service Oklahoma SR-22 reinstatements.`,
      areaServed: [{ '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA }],
    }),
    buildHowToNode({
      pageUrl: PAGE_URL,
      name: 'How to Buy Non-Owner Car Insurance in Oklahoma',
      description: 'Four steps to confirm eligibility, compare non-owner carriers, and bind same-day coverage in Oklahoma.',
      totalTime: 'PT10M',
      steps: HOWTO_STEPS.map((s, idx) => ({ ...s, anchorId: `step-${idx + 1}` })),
    }),
    buildFaqNode(PAGE_URL, NON_OWNER_FAQS),
  ]);

  return (
    <>
      <JsonLd id="schema-page" data={graph} />

      <div className="min-h-screen bg-white">
        <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-blue-200">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/coverage" className="hover:text-white">Coverage</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-white font-medium">Non-Owner Car Insurance</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
                Non-Owner Car Insurance in Oklahoma &amp; Tulsa (2026–2027)
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 mb-7 leading-relaxed">
                Don&apos;t own a vehicle right now? Protect yourself while borrowing or renting cars, avoid expensive
                insurance-lapse penalties, or file an affordable non-owner SR-22 with Service Oklahoma through our licensed
                Tulsa agency (OK License #{agencyConfig.oklahomaLicenseNumber}).
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center"
                >
                  Request a Non-Owner Quote
                </Link>
                <a
                  href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Call {agencyConfig.phone} (Fastest for Non-Owner)
                </a>
              </div>
            </div>
          </div>
        </section>

        <article className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* 45-60w Featured Snippet Direct Answer Box */}
            <section
              aria-label="Quick Answer"
              className="quick-answer bg-blue-50 border-l-4 border-blue-700 rounded-r-xl p-6 shadow-sm"
              data-speakable="true"
            >
              <h2 className="text-lg font-bold text-blue-950 mb-2">
                What is non-owner car insurance in Oklahoma and who needs it?
              </h2>
              <p className="text-gray-800 leading-relaxed m-0">
                <strong>Non-owner car insurance in Oklahoma</strong> is an affordable liability-only policy (meeting
                Oklahoma&apos;s 25/50/25 minimum) for licensed drivers who do not own a car. It provides secondary liability
                protection when driving borrowed or rental cars, keeps continuous insurance history between vehicles, and
                supports low-cost <strong>non-owner SR-22</strong> filings with Service Oklahoma.
              </p>
            </section>

            {/* Table 1: Non-Owner vs Standard Owner vs Rental Counter */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Non-Owner Policy vs. Standard Liability vs. Rental Car Coverage
              </h2>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Comparison of Oklahoma non-owner auto insurance, standard owner liability, and rental counter coverage
                  </caption>
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Policy Type</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Vehicle Ownership Needed?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Supports OK SR-22?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Covers Borrowed / Rental Liability?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Comp / Collision Included?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Oklahoma Non-Owner Policy</th>
                      <td className="px-4 py-3 text-green-800 font-medium">No (Must NOT own a car)</td>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Non-Owner SR-22)</td>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Secondary liability)</td>
                      <td className="px-4 py-3 text-red-700 font-medium">No</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Standard Owner Liability</th>
                      <td className="px-4 py-3 text-gray-700">Yes (Specific VIN)</td>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Owner SR-22)</td>
                      <td className="px-4 py-3 text-gray-700">Usually extends to occasional rentals</td>
                      <td className="px-4 py-3 text-gray-700">Optional (<Link href="/coverage/full-coverage" className="text-blue-700 underline">Full Coverage</Link>)</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Rental Counter SLI + CDW</th>
                      <td className="px-4 py-3 text-gray-700">No</td>
                      <td className="px-4 py-3 text-red-700 font-medium">No</td>
                      <td className="px-4 py-3 text-gray-700">Only during paid rental contract</td>
                      <td className="px-4 py-3 text-gray-700">CDW waives rental car damage</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Listed on Household Policy</th>
                      <td className="px-4 py-3 text-gray-700">Household member owns car</td>
                      <td className="px-4 py-3 text-gray-700">Carrier dependent</td>
                      <td className="px-4 py-3 text-gray-700">Primary on household car</td>
                      <td className="px-4 py-3 text-gray-700">Matches household car policy</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Table 2: Eligibility Guide */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Who Qualifies (and Who Does Not) for Non-Owner Insurance in Oklahoma
              </h2>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Oklahoma non-owner car insurance eligibility scenarios
                  </caption>
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Driver Situation</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Eligible for Non-Owner?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Recommended Oklahoma Path</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Reinstating OK License (No Car Owned)</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes</td>
                      <td className="px-4 py-3 text-gray-700">Bind a non-owner <Link href="/coverage/sr22" className="text-blue-700 underline">SR-22</Link> policy for lowest reinstatement cost</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Sold Your Car / Between Vehicles</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes</td>
                      <td className="px-4 py-3 text-gray-700">Use non-owner coverage to preserve continuous insurance history</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Frequent Tulsa Airport / Business Renter</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes</td>
                      <td className="px-4 py-3 text-gray-700">Avoid expensive daily rental-counter liability add-ons</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Regularly Driving a Spouse/Roommate&apos;s Car</th>
                      <td className="px-4 py-3 text-red-700 font-medium">No</td>
                      <td className="px-4 py-3 text-gray-700">Must be added as a rated driver on the vehicle owner&apos;s policy</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* HowTo Ordered Steps */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                How to Get Non-Owner Car Insurance in Oklahoma (4 Steps)
              </h2>
              <ol className="space-y-4">
                {HOWTO_STEPS.map((step, idx) => (
                  <li key={step.name} id={`step-${idx + 1}`} className="flex gap-4 bg-gray-50 border border-gray-200 rounded-xl p-5">
                    <span className="flex-shrink-0 w-9 h-9 rounded-full bg-blue-700 text-white font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">{step.name}</h3>
                      <p className="text-gray-700 leading-relaxed m-0">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Visible SSR FAQs */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Oklahoma Non-Owner Car Insurance FAQs
              </h2>
              <div className="space-y-4">
                {NON_OWNER_FAQS.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed m-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <CoveragePillarLinks currentHref={PATH} title="Compare Related Oklahoma Auto Coverage Guides" />
            <TulsaCityHubLinks title="Local Oklahoma Insurance Help Across the Tulsa Metro" variant="compact" showStatewide />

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
