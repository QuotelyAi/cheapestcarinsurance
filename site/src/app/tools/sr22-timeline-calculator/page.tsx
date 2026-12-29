import Link from 'next/link';
import Sr22Calculator from '@/components/tools/Sr22Calculator';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import {
  agencyConfig,
  authoritativeSources,
  carrierCount,
  founderConfig,
  oklahomaCompliance,
} from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildHowToNode,
  buildWebApplicationNode,
  buildWebPageNode,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/tools/sr22-timeline-calculator';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);
const LAST_UPDATED = '2026-05-01';

export const metadata = buildMetadata({
  title: 'Oklahoma SR-22 Timeline & Cost Calculator (2026–2027) | Service Oklahoma',
  absoluteTitle: true,
  description:
    'Calculate your projected 3-year Oklahoma SR-22 completion date, $15–$50 carrier filing fee, Owner vs Non-Owner monthly range, and SR-26 policy-lapse reset rules.',
  path: PAGE_PATH,
  keywords: [
    'oklahoma sr22 timeline calculator',
    'how long do you need sr22 in oklahoma',
    'service oklahoma sr22 calculator',
    'non owner sr22 oklahoma cost',
    'tulsa sr22 filing fee calculator',
  ],
});

const SR22_REQUIREMENTS_TABLE = [
  {
    violation: 'DUI / Actual Physical Control (APC)',
    duration: '3 Years (36 continuous months)',
    filingFee: '$15–$50 one-time',
    policyTypes: 'Owner or Non-Owner SR-22',
    lapseConsequence: 'SR-26 notice filed; license re-suspension & possible clock reset',
    illustrativeMonthly: '$76–$230 / mo',
  },
  {
    violation: 'Driving Uninsured / UVED Suspension',
    duration: 'Up to 3 Years (confirm w/ Service OK)',
    filingFee: '$15–$50 one-time',
    policyTypes: 'Owner or Non-Owner SR-22',
    lapseConsequence: 'OKIVS flag + SR-26 cancellation; reinstatement fees re-apply',
    illustrativeMonthly: '$56–$164 / mo',
  },
  {
    violation: 'At-Fault Uninsured Accident',
    duration: '3 Years (plus release/judgment terms)',
    filingFee: '$15–$50 one-time',
    policyTypes: 'Owner or Non-Owner SR-22',
    lapseConsequence: 'SR-26 cancellation re-suspends driving privileges',
    illustrativeMonthly: '$66–$200 / mo',
  },
  {
    violation: 'Suspended License / Excessive Points',
    duration: '3 Years standard financial responsibility',
    filingFee: '$15–$50 one-time',
    policyTypes: 'Owner or Non-Owner SR-22',
    lapseConsequence: 'Immediate SR-26 notification to Service Oklahoma',
    illustrativeMonthly: '$61–$180 / mo',
  },
];

const SR22_HOWTO_STEPS = [
  {
    anchorId: 'step-1',
    name: 'Confirm Your Reinstatement Conditions With Service Oklahoma',
    text: 'Check your Service Oklahoma compliance letter or driving record to verify whether an SR-22 certificate is mandated, your exact reinstatement fee, and any companion steps such as ADSAC or ignition interlock.',
  },
  {
    anchorId: 'step-2',
    name: 'Choose Owner vs. Non-Owner SR-22 & Compare 10 Oklahoma Carriers',
    text: `Decide whether you need an Owner SR-22 (for a titled vehicle) or a lower-cost Non-Owner SR-22 (if you do not own a car). Compare rates across ${carrierCount} Oklahoma carriers because high-risk pricing varies widely by insurer.`,
  },
  {
    anchorId: 'step-3',
    name: 'Bind Coverage & Trigger Same-Day Electronic SR-22 Filing',
    text: 'Pay your initial premium plus the $15–$50 carrier SR-22 filing fee so your insurer electronically submits the certificate to Service Oklahoma. Turn on autopay immediately so a missed bill never triggers an SR-26 lapse notice.',
  },
  {
    anchorId: 'step-4',
    name: 'Verify 36-Month Completion Before Removing the SR-22',
    text: 'Keep continuous 25/50/25+ coverage for the entire 3-year period. After your projected completion date, confirm with Service Oklahoma that your SR-22 obligation is satisfied before asking your insurer to drop the filing.',
  },
];

const SR22_FAQS = [
  {
    question: 'How long do you have to carry SR-22 insurance in Oklahoma?',
    answer:
      'Most Oklahoma drivers required to file an SR-22 must maintain continuous financial responsibility coverage for 3 consecutive years (36 months) from the filing effective date. Always confirm your exact end date with Service Oklahoma before canceling or removing the endorsement.',
  },
  {
    question: 'What happens if my Oklahoma SR-22 policy lapses for even one day?',
    answer:
      'If your policy cancels, expires, or lapses for non-payment, your insurance carrier is legally obligated to file an SR-26 cancellation notice with Service Oklahoma. Service Oklahoma can immediately re-suspend your driver license and restart your 3-year filing clock, requiring new reinstatement fees.',
  },
  {
    question: 'How much is the SR-22 filing fee in Oklahoma?',
    answer:
      'Insurance carriers in Oklahoma typically charge a one-time electronic SR-22 filing fee between $15 and $50 when attaching the certificate to your policy. The larger cost impact comes from the underlying violation (such as a DUI or uninsured driving conviction) rather than the certificate fee itself.',
  },
  {
    question: 'Can I get an Oklahoma SR-22 if I do not own a car?',
    answer:
      'Yes. Drivers who need to reinstate their Oklahoma driver license but do not own a vehicle or have regular access to a household car can purchase a Non-Owner SR-22 liability policy. Non-owner policies satisfy Oklahoma 25/50/25 filing rules and generally cost noticeably less than insuring an owned vehicle.',
  },
  {
    question: 'How fast does an SR-22 reach Service Oklahoma after I buy a policy?',
    answer:
      'Most contracted Oklahoma insurers transmit SR-22 certificates electronically to Service Oklahoma within minutes to one business day of policy binding, and provide a confirmation document you can keep for your reinstatement appointment.',
  },
  {
    question: 'Does an Oklahoma UVED letter automatically require an SR-22?',
    answer:
      'Not always. An initial Oklahoma Uninsured Vehicle Enforcement Diversion (UVED) notice typically gives you an opportunity to resolve the violation through the diversion program and prove active insurance. However, ignoring notices or receiving a license suspension can lead to formal Service Oklahoma reinstatement and SR-22 requirements.',
  },
  {
    question: 'Can I switch car insurance carriers during my 3-year Oklahoma SR-22 period?',
    answer:
      'Yes, you can shop and switch carriers to save money during your 3-year filing window—just make sure your new policy and new electronic SR-22 filing are active on or before the exact date your old policy ends so there is zero gap that triggers an SR-26 cancellation.',
  },
  {
    question: 'Does my SR-22 automatically drop off after 3 years in Oklahoma?',
    answer:
      'No—insurers do not always remove the SR-22 endorsement automatically. Once you pass your 36-month mark, verify with Service Oklahoma that your requirement is closed, then ask your agent to remove the SR-22 filing and re-shop your policy across multiple carriers as violations age off.',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Oklahoma SR-22 Timeline & Cost Calculator',
    description:
      'Interactive Service Oklahoma SR-22 3-year completion date calculator, carrier filing fee guide ($15–$50), Owner vs Non-Owner monthly estimates, and SR-26 lapse reset warning.',
    hasBreadcrumb: true,
    datePublished: '2026-04-15',
    dateModified: LAST_UPDATED,
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.speakable-answer'],
    mainEntity: { '@id': `${PAGE_URL}#app` },
  }),
  buildWebApplicationNode({
    pageUrl: PAGE_URL,
    name: 'Oklahoma SR-22 3-Year Timeline & Cost Calculator',
    description:
      'Free Oklahoma SR-22 calculator estimating your 3-year Service Oklahoma completion date, $15–$50 filing fee, illustrative Owner vs Non-Owner monthly cost ranges, and SR-26 lapse compliance checklist.',
    browserRequirements: 'Requires JavaScript; complete SSR requirement table, HowTo steps, and FAQs included.',
  }),
  buildHowToNode({
    pageUrl: PAGE_URL,
    name: 'How to Complete an Oklahoma SR-22 Filing Without Restarting the 3-Year Clock',
    description:
      'Four-step process for confirming Service Oklahoma requirements, comparing SR-22 carriers, filing electronically, and safely removing your SR-22 after 36 continuous months.',
    totalTime: 'PT15M',
    steps: SR22_HOWTO_STEPS,
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Interactive Tools', path: '/tools' },
    { name: 'Oklahoma SR-22 Timeline Calculator', path: PAGE_PATH },
  ]),
  buildFaqNode(PAGE_URL, SR22_FAQS),
]);

export default function Sr22TimelineCalculatorPage() {
  return (
    <div className="bg-white">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* Breadcrumb + Hero */}
      <section className="bg-gradient-to-b from-slate-50 via-white to-white border-b border-gray-200 pt-8 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-gray-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/tools" className="hover:text-blue-600 transition-colors">
                  Interactive Tools
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-gray-900" aria-current="page">
                Oklahoma SR-22 Timeline Calculator
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold text-blue-800 mb-3">
              Service Oklahoma Financial Responsibility Tool &middot; 2026–2027
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Oklahoma SR-22 Timeline &amp; Cost Calculator
            </h1>

            {/* 40–60 Word Featured Snippet Quick Answer Box */}
            <div className="speakable-answer rounded-2xl border border-blue-200 bg-blue-50/70 p-5 text-gray-800 text-base leading-relaxed shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-1.5">
                Quick Answer: Oklahoma SR-22 Duration &amp; Filing Fee
              </p>
              <p>
                Most Oklahoma drivers required to carry an SR-22 must maintain continuous proof of
                25/50/25 liability coverage with Service Oklahoma for 3 consecutive years (36 months)
                without a single day of lapse. Carriers typically charge a $15 to $50 electronic
                filing fee, while a policy cancellation triggers an SR-26 notice that can re-suspend
                your license and restart the clock.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator Mount */}
      <section className="py-10 bg-gray-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Sr22Calculator />
        </div>
      </section>

      {/* SSR-Visible SR-22 Requirements & Timeline Table */}
      <section className="py-14 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Oklahoma SR-22 Filing Requirements &amp; Timeline by Violation
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Reference how Oklahoma SR-22 filing windows, electronic carrier fees, Owner vs.
              Non-Owner policy eligibility, and SR-26 lapse rules work across common Service Oklahoma
              reinstatement scenarios.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xs">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Oklahoma Violation / Trigger
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Typical SR-22 Window
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Carrier Filing Fee
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Eligible Policies
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Policy-Lapse Consequence
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Illustrative Range
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {SR22_REQUIREMENTS_TABLE.map((row) => (
                  <tr key={row.violation} className="hover:bg-blue-50/40 transition-colors">
                    <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                      {row.violation}
                    </th>
                    <td className="px-4 py-3.5 text-gray-700">{row.duration}</td>
                    <td className="px-4 py-3.5 text-emerald-700 font-semibold whitespace-nowrap">
                      {row.filingFee}
                    </td>
                    <td className="px-4 py-3.5 text-gray-700">{row.policyTypes}</td>
                    <td className="px-4 py-3.5 text-red-800">{row.lapseConsequence}</td>
                    <td className="px-4 py-3.5 font-medium text-gray-900 whitespace-nowrap">
                      {row.illustrativeMonthly}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Official reinstatement rules are administered by{' '}
            <a
              href={authoritativeSources.serviceOklahoma.driving.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline hover:text-blue-800"
            >
              Service Oklahoma
            </a>{' '}
            and{' '}
            <a
              href={authoritativeSources.uvedok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline hover:text-blue-800"
            >
              Oklahoma UVED
            </a>
            . Need deeper guidance? Read our{' '}
            <Link href="/coverage/sr22" className="text-blue-700 font-medium underline">
              Oklahoma SR-22 Insurance Guide
            </Link>{' '}
            or compare{' '}
            <Link href="/coverage/non-owner" className="text-blue-700 font-medium underline">
              Non-Owner Car Insurance in Oklahoma
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 4-Step HowTo Section (Visible SSR matching HowTo JSON-LD) */}
      <section className="py-14 bg-blue-50/40 border-t border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              How to Complete an Oklahoma SR-22 Filing in 4 Steps
            </h2>
            <p className="text-gray-600">
              Follow this exact sequence to get reinstated quickly and protect your 36-month
              continuous filing clock.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {SR22_HOWTO_STEPS.map((step, index) => (
              <li
                key={step.anchorId}
                id={step.anchorId}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shrink-0">
                    {index + 1}
                  </span>
                  <h3 className="text-base font-bold text-gray-900">{step.name}</h3>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700 transition-colors"
            >
              Compare SR-22 Quotes Across {carrierCount} Carriers &rarr;
            </Link>
            <Link
              href="/tools/oklahoma-coverage-calculator"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 hover:border-blue-400 hover:text-blue-700 transition-colors"
            >
              Try the Oklahoma Coverage Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* SSR-Visible 8 PAA Q&As (<details>/<summary>) */}
      <section className="py-14 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Oklahoma SR-22 Timeline &amp; Cost FAQ (People Also Ask)
            </h2>
            <p className="text-gray-600">
              Reviewed by {founderConfig.name}, Licensed Oklahoma Insurance Agent (OID #
              {agencyConfig.oklahomaLicenseNumber}).
            </p>
          </div>

          <div className="space-y-3">
            {SR22_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx < 2}
                className="group rounded-xl border border-gray-200 bg-gray-50/50 shadow-xs open:border-blue-300 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-left font-semibold text-gray-900 hover:text-blue-700">
                  <span>{faq.question}</span>
                  <svg
                    className="h-5 w-5 shrink-0 text-gray-400 transition-transform group-open:rotate-180 group-open:text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </summary>
                <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>

          {/* Compliance & Attribution Box */}
          <div className="mt-10 rounded-2xl border border-gray-200 bg-gray-50 p-6 text-xs text-gray-600 leading-relaxed">
            <p className="font-semibold text-gray-900 mb-1">
              Reviewed by {founderConfig.name} &middot; Oklahoma Insurance License #
              {agencyConfig.oklahomaLicenseNumber}
            </p>
            <p>
              This calculator and reference guide provide illustrative Oklahoma SR-22 planning
              information and do not constitute legal advice or binding insurance quotes. Always
              confirm your exact SR-22 end date and reinstatement requirements with Service Oklahoma.{' '}
              {oklahomaCompliance.disclosures.notAllCarriers} Need help filing today? Call{' '}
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
