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

const PATH = '/coverage/full-coverage';
const PAGE_URL = toCanonicalUrl(PATH);

export const metadata: Metadata = buildMetadata({
  title: 'Full Coverage Car Insurance Tulsa & Oklahoma | Compare Quotes',
  absoluteTitle: true,
  description: `Compare cheap full coverage car insurance in Tulsa & Oklahoma across ${carrierCount} carriers. Learn comp, collision, hail & deductible options.`,
  path: PATH,
  keywords: [
    'full coverage car insurance oklahoma',
    'cheap full coverage car insurance oklahoma',
    'full coverage car insurance tulsa',
    'comprehensive and collision insurance oklahoma',
    'oklahoma hail car insurance coverage',
  ],
});

const HOWTO_STEPS = [
  {
    name: 'Compare Split Deductibles ($500 Comp / $1,000 Collision)',
    text: 'In Tulsa\'s hail corridor, keeping comprehensive at $500 while moving collision to $1,000 often trims monthly premiums without sacrificing affordable storm and windshield protection.',
  },
  {
    name: 'Shop All 10 Oklahoma Carriers Side by Side',
    text: `Carriers price newer trucks, SUVs, and Oklahoma hail losses very differently. Reviewing GEICO, Progressive, Safeco, Mercury, Bristol West, and five additional carriers prevents overpaying on a single renewal.`,
  },
  {
    name: 'Stack Home/Renters Bundling & Safe-Driver Discounts',
    text: 'Combine multi-policy, multi-vehicle, Good Student (3.0+ GPA), paid-in-full, and optional telematics discounts to lower full coverage cost without stripping essential protection.',
  },
  {
    name: 'Evaluate GAP Coverage & Rental Reimbursement on Financed Cars',
    text: 'If you owe more than your vehicle\'s depreciated cash value, GAP coverage protects against a total-loss loan shortfall, while rental reimbursement keeps you mobile during Tulsa body-shop backlogs.',
  },
  {
    name: 'Re-Shop Every 6–12 Months or After Paying Off Your Loan',
    text: 'Review your full coverage policy at each renewal—especially once a vehicle\'s value drops or after tickets and claims age off your record.',
  },
];

const FULL_COV_FAQS = [
  {
    question: 'What does full coverage car insurance include in Oklahoma?',
    answer:
      'There is no formal legal policy called "full coverage." In Oklahoma, full coverage refers to a policy combining state-mandated 25/50/25 (or higher) liability insurance with collision coverage (crash damage to your car) and comprehensive coverage (hail, storm, flood, theft, fire, glass, and deer strikes). Many drivers also include Uninsured Motorist coverage.',
  },
  {
    question: 'What is the cheapest full coverage car insurance in Oklahoma?',
    answer:
      `Because carriers weigh credit-based insurance scores, Tulsa hail exposure, and vehicle repair costs differently, no single insurer is always cheapest. Clean-record Oklahoma drivers frequently find competitive full coverage with GEICO, Progressive, Mercury, or Safeco, while drivers with prior claims or tickets can compare Bristol West, Equity, and National General across our ${carrierCount} partners.`,
  },
  {
    question: 'Is $200 a month a lot for full coverage car insurance in Oklahoma?',
    answer:
      'Whether $200/month is high or competitive depends on your age, driving history, vehicle repair costs, ZIP code, and deductibles. Older clean-record drivers with modest sedans often pay less, whereas drivers under 25, luxury/truck owners, or drivers with recent tickets or claims can pay more. Comparing 10 carriers quickly benchmarks your exact profile.',
  },
  {
    question: 'Is liability-only insurance in Tulsa cheaper than full coverage, and what protection do I lose?',
    answer:
      'Yes, liability-only costs significantly less per month—but it pays $0 to repair or replace your own vehicle after a Tulsa hailstorm, vehicle theft, hit-and-run, deer collision, or at-fault accident. You can only drop to liability-only if you own your vehicle free and clear.',
  },
  {
    question: 'Is 50/100/50 good full coverage liability limits in Oklahoma?',
    answer:
      '50/100/50 doubles Oklahoma\'s 25/50/25 statutory minimum and offers noticeably stronger protection for mid-range vehicles. Homeowners and higher-income Tulsa households often step up to 100/300/100 so a multi-vehicle highway crash on I-44 or US-169 cannot threaten personal savings.',
  },
  {
    question: 'Does full coverage cover hail damage and cracked windshields in Tulsa?',
    answer:
      'Yes. The comprehensive portion of full coverage pays for spring hailstorms, windblown tree limbs, shattered windshields, flood water, theft, and animal collisions, minus your comprehensive deductible.',
  },
  {
    question: 'Should I choose a $500 or $1,000 deductible on Oklahoma full coverage?',
    answer:
      'A $1,000 deductible lowers your monthly premium compared to $500, but you must be comfortable paying $1,000 out of pocket after a loss. Many Oklahoma drivers choose a split deductible—$500 comprehensive for frequent hail/glass risk and $1,000 collision to save on monthly cost.',
  },
  {
    question: 'When does it make sense to drop full coverage on an older car?',
    answer:
      'A common guideline is to review dropping comprehensive and collision once your car is paid off and its market value approaches roughly 10 times the annual cost of comprehensive plus collision (minus your deductible). Always check whether you could afford to replace the car out of pocket first.',
  },
  {
    question: 'Does full coverage include uninsured motorist coverage in Oklahoma?',
    answer:
      'Under 36 O.S. § 3636, Oklahoma insurers automatically offer Uninsured Motorist Bodily Injury (UMBI) unless you reject it in writing. However, UMBI covers bodily injuries—your collision coverage is what repairs your car if an uninsured driver hits you in Oklahoma.',
  },
  {
    question: 'Does full coverage include roadside assistance or a rental car?',
    answer:
      'Not automatically. Towing/roadside assistance and rental reimbursement are optional endorsements that usually cost just a few dollars per month and are especially helpful during peak spring hail repair backlogs in Tulsa.',
  },
];

export default function FullCoveragePage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PATH,
      name: 'Full Coverage Car Insurance in Tulsa & Oklahoma (2026–2027)',
      description: `Compare affordable full coverage car insurance in Tulsa and Oklahoma across ${carrierCount} carriers, including comprehensive hail protection and collision deductibles.`,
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
      { name: 'Full Coverage', path: PATH },
    ]),
    buildServiceNode({
      pageUrl: PAGE_URL,
      name: 'Oklahoma Full Coverage Car Insurance Comparison',
      serviceType: 'Full Coverage Auto Insurance',
      description: `Multi-carrier comparison of full coverage (liability + comprehensive + collision) auto insurance for Tulsa and Oklahoma drivers.`,
      areaServed: [{ '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA }],
    }),
    buildHowToNode({
      pageUrl: PAGE_URL,
      name: 'How to Lower Full Coverage Car Insurance Costs in Oklahoma',
      description: 'Five practical steps to optimize deductibles, discounts, and carrier selection for Oklahoma full coverage.',
      totalTime: 'PT6M',
      steps: HOWTO_STEPS.map((s, idx) => ({ ...s, anchorId: `step-${idx + 1}` })),
    }),
    buildFaqNode(PAGE_URL, FULL_COV_FAQS),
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
                <li className="text-white font-medium">Full Coverage Car Insurance</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
                Full Coverage Car Insurance in Tulsa &amp; Oklahoma (2026–2027)
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 mb-7 leading-relaxed">
                Compare comprehensive and collision full coverage auto insurance from {carrierCount} Oklahoma carriers.
                Protect your financed or newer vehicle against Tulsa hailstorms, highway collisions, theft, and uninsured
                drivers without overpaying (OK License #{agencyConfig.oklahomaLicenseNumber}).
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center"
                >
                  Compare {carrierCount} Full Coverage Quotes
                </Link>
                <Link
                  href="/estimate"
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Estimate Your Full Coverage Rate
                </Link>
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
                What does full coverage car insurance cover in Oklahoma?
              </h2>
              <p className="text-gray-800 leading-relaxed m-0">
                While &ldquo;full coverage&rdquo; is not a formal policy name, Oklahoma full coverage combines{' '}
                <strong>state-required 25/50/25 (or higher) liability</strong> with{' '}
                <strong>collision coverage</strong> (crashes with vehicles or objects) and{' '}
                <strong>comprehensive coverage</strong> (Oklahoma hail, windstorms, flood, theft, glass, and deer strikes).
                Lenders require both comprehensive and collision on financed or leased vehicles.
              </p>
            </section>

            {/* Table 1: Full Coverage Components & Tulsa Real-World Examples */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                What Is Included in Oklahoma Full Coverage Car Insurance?
              </h2>
              <p className="text-gray-600 mb-5">
                Every component of a full coverage policy plays a specific role during Tulsa weather events and daily
                commutes:
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Components of full coverage car insurance in Oklahoma with deductible rules and real Tulsa examples
                  </caption>
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Coverage Component</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Part of Full Coverage?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Deductible Applies?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Tulsa / Oklahoma Claim Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Bodily Injury &amp; Property Damage Liability</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Mandatory)</td>
                      <td className="px-4 py-3 text-gray-700">No</td>
                      <td className="px-4 py-3 text-gray-700">Pays the other driver&apos;s car repair &amp; hospital bills if you cause a crash on I-44</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Comprehensive</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Core)</td>
                      <td className="px-4 py-3 text-gray-700">Yes ($250–$1,000)</td>
                      <td className="px-4 py-3 text-gray-700">Spring hail dents, tornado tree limbs, catalytic converter/vehicle theft, deer strike</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Collision</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Core)</td>
                      <td className="px-4 py-3 text-gray-700">Yes ($500–$1,000)</td>
                      <td className="px-4 py-3 text-gray-700">Repairs your vehicle after an at-fault collision, rollover, or hit-and-run crash</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Uninsured Motorist (UMBI)</th>
                      <td className="px-4 py-3 text-blue-800 font-medium">Strongly Recommended</td>
                      <td className="px-4 py-3 text-gray-700">No</td>
                      <td className="px-4 py-3 text-gray-700">Pays your medical bills if struck by an uninsured Oklahoma driver (36 O.S. § 3636)</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Medical Payments (MedPay)</th>
                      <td className="px-4 py-3 text-gray-700">Optional Add-On</td>
                      <td className="px-4 py-3 text-gray-700">No</td>
                      <td className="px-4 py-3 text-gray-700">Helps cover ER copays or health-plan deductibles for you &amp; passengers regardless of fault</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">GAP / Rental / Roadside</th>
                      <td className="px-4 py-3 text-gray-700">Optional Add-Ons</td>
                      <td className="px-4 py-3 text-gray-700">No</td>
                      <td className="px-4 py-3 text-gray-700">Covers loan/lease payoff shortfall on a totaled car &amp; rental car during hail repairs</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Table 2: Deductible Strategy Matrix */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Choosing the Right Full Coverage Deductible in Oklahoma
              </h2>
              <p className="text-gray-600 mb-5">
                Adjusting deductibles is one of the fastest ways to balance monthly cost against emergency out-of-pocket risk:
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Oklahoma full coverage deductible options compared by monthly premium impact and best driver fit
                  </caption>
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Deductible Setup</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Monthly Rate Impact</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Out-of-Pocket Per Claim</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Best For Tulsa / OK Drivers</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">$250 Comp / $500 Collision</th>
                      <td className="px-4 py-3 text-gray-700">Highest premium</td>
                      <td className="px-4 py-3 text-gray-700">Lowest cash needed</td>
                      <td className="px-4 py-3 text-gray-700">Drivers parking outdoors in hail-prone areas with minimal emergency cash</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">$500 Comp / $500 Collision</th>
                      <td className="px-4 py-3 text-gray-700">Balanced baseline</td>
                      <td className="px-4 py-3 text-gray-700">Moderate ($500)</td>
                      <td className="px-4 py-3 text-gray-700">Most financed Tulsa vehicles &amp; standard lender agreements</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">$500 Comp / $1,000 Collision (Split)</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Lower monthly cost</td>
                      <td className="px-4 py-3 text-gray-700">$500 hail / $1,000 crash</td>
                      <td className="px-4 py-3 text-gray-700">Smart Oklahoma sweet spot—protects hail &amp; glass while cutting collision cost</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">$1,000 Comp / $1,000 Collision</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Lowest full-coverage rate</td>
                      <td className="px-4 py-3 text-gray-700">Higher ($1,000)</td>
                      <td className="px-4 py-3 text-gray-700">Safe drivers with garage parking and $1,000+ emergency savings (check lender max)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* HowTo Ordered Steps */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                How to Lower Your Full Coverage Rate in Tulsa (5 Steps)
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
                Oklahoma Full Coverage Car Insurance FAQs
              </h2>
              <div className="space-y-4">
                {FULL_COV_FAQS.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed m-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <CoveragePillarLinks currentHref={PATH} title="Compare Related Oklahoma Auto Coverage Guides" />
            <TulsaCityHubLinks title="Local Full Coverage Quotes Across Tulsa Metro Cities" variant="compact" showStatewide />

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
