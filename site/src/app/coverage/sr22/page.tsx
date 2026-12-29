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

const PATH = '/coverage/sr22';
const PAGE_URL = toCanonicalUrl(PATH);

export const metadata: Metadata = buildMetadata({
  title: 'SR-22 Insurance Tulsa & Oklahoma | Fast Same-Day E-Filing',
  absoluteTitle: true,
  description: `Get affordable SR-22 insurance in Tulsa & Oklahoma across ${carrierCount} carriers. Same-day electronic Service Oklahoma filing for owner & non-owner policies.`,
  path: PATH,
  keywords: [
    'sr22 insurance tulsa',
    'sr22 insurance oklahoma',
    'cheap sr22 insurance oklahoma',
    'how much is sr22 insurance',
    'non owner sr22 oklahoma',
  ],
});

const HOWTO_STEPS = [
  {
    name: 'Verify Your Service Oklahoma Reinstatement Letter',
    text: 'Check your Service Oklahoma (formerly Oklahoma DPS) driver compliance letter to confirm whether you need an SR-22 certificate, required duration, and any IDAP or reinstatement fees.',
  },
  {
    name: 'Choose Owner SR-22 vs. Non-Owner SR-22',
    text: 'If you own a registered vehicle, you need an owner SR-22 policy carrying at least Oklahoma 25/50/25 liability. If you do not own a car, a non-owner SR-22 policy costs less while satisfying Service Oklahoma.',
  },
  {
    name: 'Compare SR-22 Quotes Across 10 Oklahoma Carriers',
    text: `High-risk surcharges vary dramatically by company. We compare standard and non-standard Oklahoma insurers—including Progressive, Bristol West, National General, Equity, and Assurance America—side by side.`,
  },
  {
    name: 'Bind Coverage & Trigger Electronic SR-22 Filing',
    text: 'Once you make your initial payment, your carrier transmits the SR-22 certificate electronically to Service Oklahoma—often the same business day—and emails your digital ID card and filing confirmation.',
  },
  {
    name: 'Maintain Continuous Coverage With Zero Lapse (Avoid SR-26)',
    text: 'Keep autopay active throughout your entire required period (typically 1–3 years). Even a single-day lapse forces your insurer to file an SR-26 cancellation notice, re-suspending your license.',
  },
];

const SR22_FAQS = [
  {
    question: 'What is SR-22 insurance in Oklahoma?',
    answer:
      'An SR-22 is not a standalone insurance policy—it is a Certificate of Financial Responsibility that your auto insurer files electronically with Service Oklahoma proving you carry at least Oklahoma\'s mandatory 25/50/25 liability limits.',
  },
  {
    question: 'How much does an SR-22 filing cost in Oklahoma?',
    answer:
      'Most Oklahoma insurance carriers charge a one-time SR-22 administrative filing fee—commonly around $15 to $35—added to your auto policy. The larger cost impact comes from the underlying violation (such as a DUI, uninsured accident, or suspension) that triggered the SR-22 requirement.',
  },
  {
    question: 'What is the cheapest SR-22 insurance I can get in Tulsa or Oklahoma?',
    answer:
      `If you do not own a vehicle, a non-owner SR-22 policy is usually the cheapest option. If you own a car, comparing 25/50/25 liability quotes across all ${carrierCount} of our Oklahoma carriers—especially Progressive, Bristol West, Equity, National General, and Assurance America—finds which insurer penalizes your violation least.`,
  },
  {
    question: 'Is SR-22 insurance considered high-risk insurance?',
    answer:
      'Yes. Drivers ordered to carry an SR-22 are typically rated in a higher-risk tier because of a prior DUI/APC, uninsured crash, driving on a suspended license, or repeated coverage lapses. After maintaining a clean, continuous record, rates generally decline as the violation ages.',
  },
  {
    question: 'How long do you have to carry an SR-22 in Oklahoma?',
    answer:
      'The filing period depends on your specific Service Oklahoma compliance order or court mandate—commonly 1 to 3 years. Confirm your exact end date with Service Oklahoma before asking your insurer to remove the SR-22 endorsement.',
  },
  {
    question: 'How fast can I get an SR-22 filed in Tulsa?',
    answer:
      'In most cases, the same business day. Once you bind an eligible Oklahoma auto policy by phone or online with our licensed agents, the carrier submits the SR-22 certificate electronically to Service Oklahoma and provides written proof.',
  },
  {
    question: 'Can I get an Oklahoma SR-22 if I do not own a car?',
    answer:
      'Yes. An Oklahoma non-owner SR-22 policy provides state-minimum 25/50/25 liability when you borrow or rent vehicles and lets you reinstate your Oklahoma driver\'s license without buying a car.',
  },
  {
    question: 'What happens if my SR-22 policy lapses or cancels in Oklahoma?',
    answer:
      'Your insurance company is legally required to notify Service Oklahoma by filing an SR-26 cancellation form. Service Oklahoma will re-suspend your driver\'s license, charge new reinstatement fees, and may restart your required SR-22 period.',
  },
  {
    question: 'Does Oklahoma require an SR-22 after every DUI?',
    answer:
      'Not every first-time DUI in Oklahoma automatically requires an SR-22—requirements depend on whether your case involves an uninsured crash, IDAP ignition-interlock compliance, court orders, or specific Service Oklahoma suspension rules. Always verify with Service Oklahoma Driver Compliance.',
  },
  {
    question: 'Does an SR-22 cover damage to my own vehicle?',
    answer:
      'An SR-22 itself only certifies minimum 25/50/25 liability coverage for injuries or damage you cause to others. If your vehicle is financed or you want hail and collision protection, you can attach an SR-22 filing to a full coverage policy.',
  },
];

export default function SR22CoveragePage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PATH,
      name: 'SR-22 Insurance in Tulsa & Oklahoma (Same-Day E-Filing Guide)',
      description: `Compare cheap Oklahoma SR-22 insurance across ${carrierCount} carriers. Owner & non-owner SR-22 electronic filings to Service Oklahoma.`,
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
      { name: 'SR-22 Insurance', path: PATH },
    ]),
    buildServiceNode({
      pageUrl: PAGE_URL,
      name: 'Tulsa & Oklahoma SR-22 Auto Insurance Filing',
      serviceType: 'SR-22 Auto Insurance',
      description: `Same-day electronic SR-22 insurance filing with Service Oklahoma compared across ${carrierCount} licensed carriers.`,
      areaServed: [{ '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA }],
    }),
    buildHowToNode({
      pageUrl: PAGE_URL,
      name: 'How to File an SR-22 in Tulsa & Reinstate Your Oklahoma License',
      description: 'Five-step workflow to obtain an owner or non-owner SR-22 certificate and avoid SR-26 lapses in Oklahoma.',
      totalTime: 'PT10M',
      steps: HOWTO_STEPS.map((s, idx) => ({ ...s, anchorId: `step-${idx + 1}` })),
    }),
    buildFaqNode(PAGE_URL, SR22_FAQS),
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
                <li className="text-white font-medium">SR-22 Insurance Oklahoma</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
                SR-22 Insurance in Tulsa &amp; Oklahoma (Same-Day E-Filing)
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 mb-7 leading-relaxed">
                Need an Oklahoma SR-22 filed with Service Oklahoma fast? Compare owner and non-owner SR-22 auto policies
                across {carrierCount} licensed carriers with transparent monthly payments and zero judgment (OK License #
                {agencyConfig.oklahomaLicenseNumber}).
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center"
                >
                  Compare SR-22 Quotes Online
                </Link>
                <a
                  href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Call {agencyConfig.phone} for Same-Day Filing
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
                What is SR-22 insurance in Oklahoma and how much does it cost?
              </h2>
              <p className="text-gray-800 leading-relaxed m-0">
                An <strong>Oklahoma SR-22</strong> is a Certificate of Financial Responsibility filed electronically by your
                insurer with <strong>Service Oklahoma</strong> proving you carry at least <strong>25/50/25 liability</strong>.
                The filing fee itself is typically <strong>$15–$35</strong>, while your policy premium depends on the
                underlying violation, driving history, and whether you choose an owner or non-owner policy.
              </p>
            </section>

            {/* Table 1: Oklahoma SR-22 Filing Types */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Types of SR-22 Insurance Filings in Oklahoma
              </h2>
              <p className="text-gray-600 mb-5">
                Selecting the exact SR-22 certificate type that matches your vehicle ownership saves money and prevents
                reinstatement delays:
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Oklahoma SR-22 filing types compared by eligibility, filing fee, duration, and e-filing speed
                  </caption>
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">SR-22 Filing Type</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Who Needs It in Oklahoma</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Typical Filing Fee</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Same-Day E-Filing?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Owner SR-22 Policy</th>
                      <td className="px-4 py-3 text-gray-700">Drivers who own or finance a vehicle registered in Oklahoma (25/50/25 liability or full coverage)</td>
                      <td className="px-4 py-3 text-gray-700">~$15–$35</td>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes — Direct to Service OK</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">
                        <Link href="/coverage/non-owner" className="text-blue-700 underline">Non-Owner SR-22 Policy</Link>
                      </th>
                      <td className="px-4 py-3 text-gray-700">Drivers reinstating an Oklahoma license who do NOT own a vehicle and have no regular household car</td>
                      <td className="px-4 py-3 text-gray-700">~$15–$35</td>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes — Lowest-cost option</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Owner-Operator SR-22</th>
                      <td className="px-4 py-3 text-gray-700">Drivers who own a vehicle AND regularly operate non-owned or borrowed vehicles</td>
                      <td className="px-4 py-3 text-gray-700">~$15–$35</td>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes — Carrier dependent</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Out-of-State SR-22 Filing</th>
                      <td className="px-4 py-3 text-gray-700">Tulsa/OK residents clearing a suspension hold from another state (e.g., TX, KS, AR, MO)</td>
                      <td className="px-4 py-3 text-gray-700">~$15–$35</td>
                      <td className="px-4 py-3 text-gray-700">Yes — Verify cross-state carrier</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Table 2: Common Oklahoma SR-22 Triggers & SR-26 Warning */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Common Oklahoma SR-22 Triggers &amp; SR-26 Lapse Rules
              </h2>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Common reasons Service Oklahoma requires an SR-22 and consequences of an SR-26 lapse
                  </caption>
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Trigger / Compliance Event</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Oklahoma Requirement</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Key Cost-Control Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Uninsured At-Fault Accident</th>
                      <td className="px-4 py-3 text-gray-700">Proof of financial responsibility + damage release to lift Service OK suspension</td>
                      <td className="px-4 py-3 text-gray-700">Compare non-standard carriers (Bristol West, Equity, Assurance America)</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">DUI / APC / IDAP Compliance</th>
                      <td className="px-4 py-3 text-gray-700">Court or Service OK reinstatement terms + ignition interlock (IDAP) where ordered</td>
                      <td className="px-4 py-3 text-gray-700">Shop all {carrierCount} carriers—DUI lookback surcharges vary by hundreds</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Driving Suspended / Excessive Points</th>
                      <td className="px-4 py-3 text-gray-700">Mandatory continuous 25/50/25 proof during reinstatement window</td>
                      <td className="px-4 py-3 text-gray-700">Use non-owner SR-22 if you do not currently own a vehicle</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-red-800">SR-26 Policy Cancellation / Lapse</th>
                      <td className="px-4 py-3 text-gray-700">Insurer notifies Service Oklahoma immediately; license re-suspends</td>
                      <td className="px-4 py-3 text-gray-700">Enable autopay &amp; NEVER cancel your old SR-22 before the new carrier files</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* HowTo Ordered Steps */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                How to File an SR-22 in Tulsa &amp; Reinstate Your Oklahoma License (5 Steps)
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
                Oklahoma SR-22 Insurance FAQs
              </h2>
              <div className="space-y-4">
                {SR22_FAQS.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed m-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <CoveragePillarLinks currentHref={PATH} title="Compare Related Oklahoma Auto Coverage Guides" />
            <TulsaCityHubLinks title="Local SR-22 Filing Support Across Tulsa & Oklahoma" variant="compact" showStatewide />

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
