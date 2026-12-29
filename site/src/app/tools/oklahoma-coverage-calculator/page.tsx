import Link from 'next/link';
import CoverageCalculator from '@/components/tools/CoverageCalculator';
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
  buildWebApplicationNode,
  buildWebPageNode,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/tools/oklahoma-coverage-calculator';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);
const LAST_UPDATED = '2026-05-01';

export const metadata = buildMetadata({
  title: 'Oklahoma Car Insurance Coverage Calculator (2026–2027) | Tulsa Rate Estimator',
  absoluteTitle: true,
  description:
    'Free interactive Oklahoma car insurance coverage calculator. Estimate illustrative monthly & 6-month ranges for 25/50/25 liability, full coverage, Tulsa ZIP codes, hail/UM protection & bundle discounts.',
  path: PAGE_PATH,
  keywords: [
    'oklahoma car insurance calculator',
    'tulsa auto insurance cost calculator',
    'oklahoma 25/50/25 liability calculator',
    'oklahoma full coverage insurance estimator',
    'tulsa hail car insurance coverage calculator',
  ],
});

const COVERAGE_BENCHMARKS = [
  {
    tier: 'Oklahoma 25/50/25 Liability Only',
    limits: '25/50/25 BI/PD',
    cleanRange: '$58–$96 / mo',
    ticketRange: '$70–$116 / mo',
    accidentRange: '$84–$138 / mo',
    sr22Range: '$108–$176 / mo',
    hailUm: 'State min only — no hail/collision',
  },
  {
    tier: 'Enhanced 50/100/50 Liability',
    limits: '50/100/50 BI/PD + UM',
    cleanRange: '$82–$130 / mo',
    ticketRange: '$98–$156 / mo',
    accidentRange: '$118–$186 / mo',
    sr22Range: '$148–$234 / mo',
    hailUm: 'Stronger liability + UM; no hail',
  },
  {
    tier: 'Full Coverage ($1,000 Deductible)',
    limits: '50/100/50 + Comp & Coll',
    cleanRange: '$148–$228 / mo',
    ticketRange: '$178–$274 / mo',
    accidentRange: '$210–$324 / mo',
    sr22Range: '$268–$412 / mo',
    hailUm: 'Covers OK hail, storm, theft & crash',
  },
  {
    tier: 'Full Coverage ($500 Deductible)',
    limits: '100/300/50 + Comp & Coll',
    cleanRange: '$172–$264 / mo',
    ticketRange: '$206–$318 / mo',
    accidentRange: '$244–$374 / mo',
    sr22Range: '$310–$476 / mo',
    hailUm: 'Max Oklahoma storm & lower out-of-pocket',
  },
];

const CALCULATOR_FAQS = [
  {
    question: 'What is the minimum car insurance required by Oklahoma law (47 O.S. § 7-601)?',
    answer:
      'Oklahoma Statute 47 O.S. § 7-601 requires every registered motor vehicle to carry at least 25/50/25 liability coverage: $25,000 for bodily injury or death to one person, $50,000 for bodily injury or death to two or more people in one accident, and $25,000 for property damage per accident. Active policies are verified electronically through OKIVS.',
  },
  {
    question: 'How accurate is an Oklahoma car insurance coverage calculator?',
    answer:
      'An interactive coverage calculator provides illustrative planning ranges based on Oklahoma territory factors, driver age bands, driving history, coverage limits, and common discount structures. It is not a binding carrier quote because real underwriting also scores your exact VIN, credit-based insurance score, prior coverage length, and MVR/CLUE history across individual insurers.',
  },
  {
    question: 'How much more does full coverage cost than 25/50/25 liability in Tulsa, OK?',
    answer:
      'In the Tulsa metro area, full coverage (liability plus comprehensive and collision) commonly runs roughly two to two-and-a-half times the cost of bare 25/50/25 liability because comprehensive absorbs frequent spring hailstorms, wind, glass breakage, and theft claims. Choosing a $1,000 deductible instead of $500 often narrows that monthly difference.',
  },
  {
    question: 'Does Oklahoma liability-only insurance cover Tulsa hail damage?',
    answer:
      'No. Oklahoma 25/50/25 liability insurance only pays for injuries and property damage you cause to other people in an at-fault collision. Hail, straight-line winds, tornadoes, falling tree limbs, flooding, and animal strikes require comprehensive coverage on your policy.',
  },
  {
    question: 'Why do Tulsa ZIP codes like 74104, 74133, 74145, and Broken Arrow price differently?',
    answer:
      'Each Oklahoma insurer defines its own rating territories using local ZIP-level claim frequency, traffic density along corridors like I-44, US-169, and SH-51, vehicle theft statistics, and historical hail loss ratios. Suburban ZIP codes such as Bixby (74008), Owasso (74055), Jenks (74037), and South Tulsa (74137) often rate differently from dense central metro ZIPs.',
  },
  {
    question: 'Should I add Uninsured Motorist (UM) coverage in Oklahoma?',
    answer:
      'While Uninsured Motorist (UM) coverage is optional in Oklahoma and may be declined in writing, Oklahoma consistently experiences a high share of uninsured drivers. Adding 25/50 or higher UM bodily injury coverage protects you and your passengers after a hit-and-run or collision caused by an uninsured motorist—usually for a modest monthly amount.',
  },
  {
    question: 'How much can bundling home and auto or insuring multiple cars lower an Oklahoma policy?',
    answer:
      'Multi-car and home-or-renters bundle discounts are among the strongest levers for Oklahoma households, frequently trimming combined rates when placed with a carrier that rewards multi-policy customers. Exact percentage discounts vary by insurer and underwriting tier, so comparing bundled and standalone quotes side by side is always smart.',
  },
  {
    question: 'How do I turn my calculator estimate into a real Oklahoma car insurance quote?',
    answer:
      `Click "Lock In Real Carrier Quotes" to submit your vehicle and driver details online or call ${agencyConfig.phone}. Our licensed Oklahoma independent agency (OID License #${agencyConfig.oklahomaLicenseNumber}) compares live underwriting quotes across ${carrierCount} contracted carriers so you can bind the strongest coverage-to-price fit.`,
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Oklahoma Car Insurance Coverage & Cost Calculator',
    description:
      'Free interactive Oklahoma auto insurance coverage calculator estimating monthly and 6-month planning ranges for 25/50/25 liability, enhanced liability, and full coverage across Tulsa and Oklahoma ZIP codes.',
    hasBreadcrumb: true,
    datePublished: '2026-04-15',
    dateModified: LAST_UPDATED,
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.speakable-answer'],
    mainEntity: { '@id': `${PAGE_URL}#app` },
  }),
  buildWebApplicationNode({
    pageUrl: PAGE_URL,
    name: 'Oklahoma Car Insurance Coverage & Rate Range Calculator',
    description:
      'Interactive Oklahoma car insurance coverage calculator modeling 25/50/25 liability, 50/100/50 liability, full coverage ($500/$1,000 deductibles), Tulsa/Oklahoma ZIP territories, hail and uninsured motorist protection scores, and multi-policy discounts.',
    browserRequirements: 'Requires JavaScript; complete SSR benchmark tables and Q&As included.',
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Interactive Tools', path: '/tools' },
    { name: 'Oklahoma Coverage Calculator', path: PAGE_PATH },
  ]),
  buildFaqNode(PAGE_URL, CALCULATOR_FAQS),
]);

export default function OklahomaCoverageCalculatorPage() {
  return (
    <div className="bg-white">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* Breadcrumb + Hero */}
      <section className="bg-gradient-to-b from-blue-50 via-white to-white border-b border-gray-200 pt-8 pb-10">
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
                Oklahoma Coverage Calculator
              </li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-3.5 py-1 text-xs font-semibold text-blue-800 mb-3">
              Free Oklahoma Auto Planning Tool &middot; Updated 2026–2027
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
              Oklahoma Car Insurance Coverage &amp; Cost Calculator
            </h1>

            {/* 40–60 Word Featured Snippet Quick Answer Box */}
            <div className="speakable-answer rounded-2xl border border-blue-200 bg-blue-50/70 p-5 text-gray-800 text-base leading-relaxed shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-1.5">
                Quick Answer: Oklahoma Minimums &amp; Coverage Costs
              </p>
              <p>
                Oklahoma drivers must carry at least 25/50/25 liability coverage under 47 O.S. &sect;
                7-601, which pays up to $25,000 per injured person, $50,000 per accident, and $25,000
                for property damage. Use our free Oklahoma coverage calculator below to estimate
                monthly and 6-month planning ranges for liability or full coverage across Tulsa ZIP
                codes, driving records, and bundle discounts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Calculator Mount */}
      <section className="py-10 bg-gray-50/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <CoverageCalculator />
        </div>
      </section>

      {/* SSR-Visible Oklahoma Coverage Cost Benchmark Table */}
      <section className="py-14 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Oklahoma Auto Insurance Coverage Cost Benchmarks (Illustrative Planning Ranges)
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Use this Oklahoma baseline reference table to compare statutory 25/50/25 liability,
              enhanced 50/100/50 liability, and full coverage across common driving profiles for an
              experienced (age 35–54) Tulsa-area driver. Actual carrier quotes depend on your VIN,
              exact ZIP code, credit-based insurance score, and prior insurance history.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-xs">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-slate-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Coverage Tier
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Limits / Structure
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Clean Record
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    1 Ticket
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    1 At-Fault Crash
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    DUI / SR-22
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Oklahoma Hail &amp; UM Readiness
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {COVERAGE_BENCHMARKS.map((row) => (
                  <tr key={row.tier} className="hover:bg-blue-50/40 transition-colors">
                    <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                      {row.tier}
                    </th>
                    <td className="px-4 py-3.5 text-gray-700 whitespace-nowrap">{row.limits}</td>
                    <td className="px-4 py-3.5 font-medium text-emerald-700 whitespace-nowrap">
                      {row.cleanRange}
                    </td>
                    <td className="px-4 py-3.5 text-gray-700 whitespace-nowrap">{row.ticketRange}</td>
                    <td className="px-4 py-3.5 text-gray-700 whitespace-nowrap">
                      {row.accidentRange}
                    </td>
                    <td className="px-4 py-3.5 text-amber-800 font-medium whitespace-nowrap">
                      {row.sr22Range}
                    </td>
                    <td className="px-4 py-3.5 text-gray-600">{row.hailUm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs text-gray-500">
            Note: Illustrative Oklahoma monthly planning ranges for comparison only, not binding
            quotes. Statutory minimums follow{' '}
            <a
              href={authoritativeSources.oid.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline hover:text-blue-800"
            >
              Oklahoma Insurance Department (OID)
            </a>{' '}
            and 47 O.S. &sect; 7-601 requirements. Need multi-vehicle modeling? Try our{' '}
            <Link href="/estimate" className="text-blue-700 font-medium underline">
              Multi-Driver Premium Estimator
            </Link>{' '}
            or check your{' '}
            <Link href="/tools/sr22-timeline-calculator" className="text-blue-700 font-medium underline">
              Oklahoma SR-22 3-Year Timeline Calculator
            </Link>
            .
          </p>
        </div>
      </section>

      {/* SSR-Visible PAA FAQ Accordion (<details>/<summary>) */}
      <section className="py-14 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              Oklahoma Car Insurance Calculator FAQ (People Also Ask)
            </h2>
            <p className="text-gray-600">
              Answers reviewed by {founderConfig.name}, Licensed Oklahoma Insurance Agent (OID #
              {agencyConfig.oklahomaLicenseNumber}).
            </p>
          </div>

          <div className="space-y-3">
            {CALCULATOR_FAQS.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx < 2}
                className="group rounded-xl border border-gray-200 bg-white shadow-xs open:border-blue-300"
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

          {/* Editorial & Compliance Box */}
          <div className="mt-10 rounded-2xl border border-gray-200 bg-white p-6 text-xs text-gray-600 leading-relaxed">
            <p className="font-semibold text-gray-900 mb-1">
              Reviewed by {founderConfig.name} &middot; Oklahoma Insurance License #
              {agencyConfig.oklahomaLicenseNumber}
            </p>
            <p>
              {oklahomaCompliance.disclosures.quoteAccuracy}{' '}
              {oklahomaCompliance.disclosures.notAllCarriers} {agencyConfig.stats.savingsDisclaimer}{' '}
              Compare live rates from {carrierCount} carriers online via our{' '}
              <Link href="/quote" className="text-blue-700 underline font-medium">
                Tulsa &amp; Oklahoma Quote Form
              </Link>{' '}
              or call{' '}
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
