import Link from 'next/link';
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

const PAGE_PATH = '/coverage/high-risk-dui';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'High-Risk, DUI, Bad Credit & No-License Car Insurance in Tulsa, OK',
  absoluteTitle: true,
  description:
    'Compare affordable high-risk car insurance in Tulsa & Oklahoma after a DUI, speeding tickets, coverage lapse, bad credit, or suspended/no license. Same-day OK SR-22 filings across 10 carriers.',
  path: PAGE_PATH,
  keywords: [
    'high risk auto insurance oklahoma',
    'high risk car insurance tulsa',
    'dui car insurance oklahoma',
    'car insurance after dui tulsa',
    'car insurance for bad credit oklahoma',
    'low down payment car insurance tulsa',
    'car insurance without a license oklahoma',
    'oklahoma idap sr22 insurance',
  ],
});

const highRiskFaqs: Array<{ question: string; answer: string }> = [
  {
    question: 'What is high-risk car insurance?',
    answer:
      'High-risk (or non-standard) car insurance is personal auto coverage underwritten for drivers who pose a higher statistical claim risk to insurers—such as drivers with a DUI/DWI conviction, multiple speeding tickets, at-fault accidents, a prior coverage lapse, poor credit, an SR-22 filing requirement, or a suspended/foreign/non-traditional license. It provides the same legal Oklahoma 25/50/25 liability protection as standard policies while accepting profiles preferred insurers decline.',
  },
  {
    question: 'What is the cheapest car insurance after a DUI?',
    answer:
      'No single carrier is cheapest for every Oklahoma DUI driver because each insurer prices DUI surcharges and SR-22 filings differently. In Tulsa, non-standard and bridge carriers—including Progressive, Bristol West, Equity Insurance, National General, Harbor, Falcon, and Assurance America—frequently offer substantially lower post-DUI premiums than preferred-tier insurers. Comparing all 10 represented carriers side by side is the fastest way to avoid overpaying.',
  },
  {
    question: 'How long will a DUI affect your car insurance?',
    answer:
      'In Oklahoma, a DUI or DWI conviction typically affects your auto insurance rates for 3 to 5 years, depending on the carrier’s underwriting lookback window. Most Oklahoma SR-22 financial responsibility filings run 3 years from license reinstatement. Maintaining continuous coverage with zero new violations allows you to re-shop at the 36-month and 60-month marks to transition back toward standard rates.',
  },
  {
    question: 'Is it hard to get insurance with a DUI?',
    answer:
      'It is not hard when you work with an independent Oklahoma agency that contracts with non-standard carriers. While some preferred insurers automatically decline recent DUI convictions, carriers such as Progressive, Bristol West, Equity Insurance, National General, Harbor, Falcon, and Assurance America actively write DUI policies and submit electronic SR-22 filings to Service Oklahoma the same day.',
  },
  {
    question: 'Does your insurance go up if someone else gets a DUI in your car?',
    answer:
      'If a household member listed on your policy receives a DUI, your household renewal premium will usually increase unless that driver is formally excluded (where allowed by Oklahoma law and your lienholder). If a non-household friend drove your car with permission and received a DUI without causing a crash, the conviction typically follows their MVR, not yours—though an at-fault crash paid under your policy can impact your loss history.',
  },
  {
    question: 'What car insurance is best for bad credit?',
    answer:
      'Because Oklahoma law allows insurers to factor credit-based insurance scores into pricing, drivers with lower credit often face steep surcharges from preferred carriers. Non-standard carriers—including Equity Insurance, Harbor, Bristol West, Falcon, Assurance America, Progressive, and National General—weight credit far more flexibly, often producing much lower monthly quotes for Tulsa drivers rebuilding credit.',
  },
  {
    question: "Which auto insurance doesn't use credit score?",
    answer:
      'Unlike California, Hawaii, Massachusetts, and Michigan, Oklahoma permits insurers to use credit-based insurance scores under Oklahoma Insurance Department (OID) regulations, so most Oklahoma insurers consider credit to some degree. However, several non-standard Oklahoma carriers rely primarily on driving record, ZIP code, and vehicle type rather than strict credit tiers, and an independent agent can compare those carriers directly without a hard credit pull.',
  },
  {
    question: 'Can I get auto insurance without a down payment?',
    answer:
      'No licensed Oklahoma auto insurer can legally activate a policy for $0 upfront. When ads promise "no down payment" car insurance, they are referring to low down payment installment plans where you pay only your first monthly installment at bind instead of two months or a large percentage upfront. We compare low-initial-payment plans across carriers like Equity, Harbor, Falcon, Assurance America, and Progressive.',
  },
  {
    question: 'Is there any car insurance you can get without a license?',
    answer:
      'Yes. Several non-standard Oklahoma insurers write policies for vehicle owners who hold a suspended license (paired with an SR-22 for reinstatement), an expired license, a foreign driver’s license, a Matrícula Consular, or a state ID. Coverage rules depend on who actually drives the vehicle—and any unlicensed person cannot legally drive on Oklahoma public roads until properly licensed.',
  },
  {
    question: 'Can someone else insure my car without a license?',
    answer:
      'In most cases, the registered vehicle owner must have an insurable interest on the policy. If you own a vehicle in Tulsa without an active Oklahoma license, several non-standard carriers allow you to insure the car by listing yourself as the excluded vehicle owner while naming a licensed household member or caregiver as the primary rated driver.',
  },
];

const recoverySteps = [
  {
    name: 'Confirm Your Exact Service Oklahoma & Court Requirements',
    text: 'Check your Service Oklahoma reinstatement letter or court order to verify whether you need an owner SR-22, non-owner SR-22, Ignition Interlock under Oklahoma’s Impaired Driver Accountability Program (IDAP), or simple OKIVS proof of 25/50/25 liability.',
    anchorId: 'step-check-service-ok',
  },
  {
    name: 'Choose Only the Coverage Your Vehicle Actually Needs',
    text: 'Oklahoma SR-22 and compulsory insurance laws only require 25/50/25 liability—not full coverage—unless a lender finances your car. Choosing liability-only on a paid-off vehicle or raising comp/collision deductibles to $1,000 can significantly reduce monthly costs.',
    anchorId: 'step-right-size-coverage',
  },
  {
    name: 'Compare Both Non-Standard & Bridge Carriers Side by Side',
    text: 'Quote multiple high-risk specialists (Progressive, Equity Insurance, Bristol West, Harbor, National General, Falcon, and Assurance America) simultaneously—violation and credit surcharges vary dramatically between carriers.',
    anchorId: 'step-compare-nonstandard',
  },
  {
    name: 'Bind Coverage & File Electronic SR-22 Same Day',
    text: 'Pay your initial installment to activate OKIVS reporting immediately. If an SR-22 is required, your agent submits the electronic filing to Service Oklahoma and gives you digital proof for license reinstatement.',
    anchorId: 'step-bind-and-file',
  },
  {
    name: 'Keep Continuous Coverage & Re-Shop at Key Milestones',
    text: 'Never let a high-risk policy lapse (an SR-26 notice can re-suspend your license and restart your 3-year clock). Re-shop at 6 months continuous coverage, 36 months post-ticket/accident, and 3–5 years post-DUI to step back down into preferred pricing.',
    anchorId: 'step-reshop-milestones',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'High-Risk, DUI, Bad Credit & No-License Car Insurance in Tulsa, OK',
    description:
      'Complete Tulsa & Oklahoma guide to high-risk auto insurance after a DUI/DWI, speeding tickets, at-fault accidents, coverage lapses, bad credit, or suspended/no license, with violation lookback tables and same-day SR-22 carrier options.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer', "[data-speakable='true']"],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Coverage Options', path: '/coverage' },
    { name: 'High-Risk & DUI Insurance', path: PAGE_PATH },
  ]),
  buildServiceNode({
    pageUrl: PAGE_URL,
    name: 'Tulsa & Oklahoma High-Risk, DUI & Bad-Credit Auto Insurance',
    serviceType: 'High-Risk Auto Insurance',
    category: 'Auto Insurance',
    description: `Independent Oklahoma agency comparing high-risk, DUI/SR-22, bad-credit, low-down-payment, and non-traditional license auto insurance across ${carrierCount} represented carriers.`,
    areaServed: [
      ...buildCityAreaServed('tulsa'),
      { '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA },
    ],
  }),
  buildHowToNode({
    pageUrl: PAGE_URL,
    name: 'How to Get Insured in Oklahoma After a DUI, Violation, or Coverage Lapse',
    description:
      'Step-by-step Tulsa licensed agent checklist for securing affordable high-risk auto insurance and electronic SR-22 compliance with Service Oklahoma.',
    totalTime: 'PT15M',
    steps: recoverySteps,
  }),
  buildFaqNode(PAGE_URL, highRiskFaqs),
]);

export default function HighRiskDuiPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/coverage" className="hover:text-white transition-colors">
                  Coverage
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium">High-Risk, DUI &amp; Bad Credit</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-xs font-semibold uppercase tracking-wider text-amber-100 mb-4">
              Non-Standard Oklahoma Specialists &middot; Same-Day SR-22 E-Filing
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              High-Risk, DUI, Bad Credit &amp; No-License Car Insurance in Tulsa, OK
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Get back on Oklahoma roads legally without judgment or overpaying. We compare {carrierCount} standard and non-standard carriers—reviewed by licensed Oklahoma agent {founderConfig.name} (OID License #{agencyConfig.oklahomaLicenseNumber}).
            </p>

            {/* 40-60w Featured Snippet Answer Box */}
            <section
              aria-label="Quick Answer"
              className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 mb-8"
              data-speakable="true"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-2">
                Quick Answer: Can You Get Affordable High-Risk, DUI, Bad-Credit, or No-License Car Insurance in Oklahoma?
              </p>
              <p className="text-white leading-relaxed text-base md:text-lg">
                Yes. Tulsa and Oklahoma drivers with a DUI, multiple tickets, bad credit, a coverage lapse, or a suspended or foreign license can secure affordable 25/50/25 liability and same-day SR-22 coverage by comparing non-standard carriers—including <strong>Progressive, Equity Insurance, Bristol West, Harbor, National General, Falcon, and Assurance America</strong>—through a licensed independent agency.
              </p>
            </section>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center bg-white text-blue-900 px-7 py-3.5 rounded-lg font-semibold text-base hover:bg-blue-50 transition-colors"
              >
                Compare High-Risk Quotes Free
              </Link>
              <a
                href={`tel:${agencyConfig.phone.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center justify-center border-2 border-white/70 text-white px-7 py-3.5 rounded-lg font-semibold text-base hover:bg-white/10 transition-colors"
              >
                Call Now for Same-Day SR-22: {agencyConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Semantic Table 1: Oklahoma Violation Surcharge & 3-5 Year Lookback Matrix */}
      <section id="violation-lookback-matrix" className="py-14 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma Violation Surcharge, SR-22 &amp; 3–5 Year Lookback Matrix
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Different Oklahoma insurers charge vastly different penalties for the exact same ticket, crash, or DUI—and drop violations off your rating record on different 3-year vs. 5-year schedules.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <caption className="sr-only">
                Oklahoma auto insurance violation surcharges, SR-22 rules, and 3 to 5 year lookback periods by high-risk driver profile
              </caption>
              <thead className="bg-blue-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    High-Risk Profile / Violation
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    SR-22 Needed in OK?
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Lookback Period in Oklahoma
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Represented Non-Standard Options
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Fastest Way to Lower Premium
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    DUI / DWI Conviction
                  </th>
                  <td className="px-4 py-4 text-red-700 font-semibold">
                    Yes (commonly 3 years + IDAP / Interlock if ordered)
                  </td>
                  <td className="px-4 py-4 text-gray-700">3 – 5+ years (carrier-dependent)</td>
                  <td className="px-4 py-4 text-gray-700">
                    Progressive, Bristol West, Equity, National General, Harbor, Assurance America
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Carry 25/50/25 liability on paid-off cars or non-owner SR-22 if car-free; re-shop at Year 3 &amp; Year 5
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Reckless Driving / Excessive Speed (20+ mph over)
                  </th>
                  <td className="px-4 py-4 text-amber-700 font-semibold">
                    Sometimes (if license suspended by Service OK)
                  </td>
                  <td className="px-4 py-4 text-gray-700">3 – 5 years</td>
                  <td className="px-4 py-4 text-gray-700">
                    Progressive, Bristol West, National General, Equity, Falcon
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Enroll in safe-driver telematics (Snapshot/RightTrack) and complete defensive driving course
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    At-Fault Accident (Single or Multiple)
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Only if uninsured at time of crash or unsatisfied judgment
                  </td>
                  <td className="px-4 py-4 text-gray-700">3 – 5 years (CLUE &amp; MVR)</td>
                  <td className="px-4 py-4 text-gray-700">
                    Progressive, National General, Bristol West, Equity, Harbor
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Raise comp/collision deductible to $1,000 and compare carriers with 3-year vs. 5-year surcharges
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Minor Speeding Tickets (1–2 Citations)
                  </th>
                  <td className="px-4 py-4 text-emerald-700 font-semibold">No</td>
                  <td className="px-4 py-4 text-gray-700">3 years</td>
                  <td className="px-4 py-4 text-gray-700">
                    Progressive, GEICO, Mercury, National General, Safeco, Equity
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Compare standard vs. bridge carriers immediately at renewal; take an OID-approved safety course
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Driving Uninsured / UVED Camera Notice
                  </th>
                  <td className="px-4 py-4 text-amber-700 font-semibold">
                    Often required after conviction or registration suspension
                  </td>
                  <td className="px-4 py-4 text-gray-700">1 – 3 years</td>
                  <td className="px-4 py-4 text-gray-700">
                    Equity, Harbor, Falcon, Assurance America, Bristol West, Progressive
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Bind OKIVS-reported liability same day to satisfy UVED diversion notice and avoid impoundment
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Prior Coverage Lapse (&gt;30 Days)
                  </th>
                  <td className="px-4 py-4 text-emerald-700 font-semibold">No (unless suspended)</td>
                  <td className="px-4 py-4 text-gray-700">6 – 12 months continuous coverage</td>
                  <td className="px-4 py-4 text-gray-700">
                    Equity, Harbor, Falcon, Assurance America, Bristol West
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Keep uninterrupted coverage for 6 full months, then re-quote preferred/standard tiers
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Semantic Table 2: Bad Credit, Lapse, Low Down Payment & No-License Options */}
      <section id="bad-credit-no-license-matrix" className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Bad Credit, Low Down Payment &amp; No-License Auto Insurance Options in Oklahoma
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Many Tulsa drivers are treated as &ldquo;high risk&rdquo; even with a clean driving record because of credit history, prior uninsured gaps, or non-traditional identification. Here is how Oklahoma underwriting handles each situation honestly.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <caption className="sr-only">
                Oklahoma auto insurance options for bad credit, low down payments, coverage lapses, and foreign or suspended driver licenses
              </caption>
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Driver Situation
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Legal &amp; Underwriting Path in Oklahoma
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Represented Carriers to Quote
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Critical Compliance Note
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Bad Credit / Rebuilding Credit Score
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Oklahoma permits credit-based insurance scores, but non-standard carriers weight driving record &amp; ZIP more heavily than credit
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Equity, Harbor, Falcon, Assurance America, Bristol West, Progressive
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Insurance quotes use a soft inquiry—shopping does NOT lower your credit score
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    &ldquo;No Down Payment&rdquo; / Low Upfront Cash
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    First-month installment plans (1/6th of 6-month term) instead of 2 months upfront; EFT auto-pay reduces down payment
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Equity, Harbor, Falcon, Assurance America, Progressive, Bristol West
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    No licensed OK insurer binds for $0 down; first installment is legally required to activate coverage
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Suspended Oklahoma License (Reinstatement)
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Owner or Non-Owner liability policy paired with electronic SR-22 filing to Service Oklahoma
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Progressive, Bristol West, National General, Equity, Harbor, Assurance America
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Do not drive until Service Oklahoma confirms your driving privilege is reinstated
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Foreign License / Matrícula Consular / International ID
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Non-standard Oklahoma policies written using valid international license, passport, or consular ID documentation
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Equity Insurance, Assurance America, Bristol West, Falcon, Harbor
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Policy satisfies OKIVS vehicle coverage verification; verify state driving licensing rules separately
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Unlicensed Vehicle Owner (Caregiver / Spouse Drives)
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Owner listed as named insured/excluded operator while a licensed household member is rated as primary driver
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Equity, Bristol West, Assurance America, Harbor
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Excluded drivers have ZERO coverage if they operate the vehicle—strictly enforced in Oklahoma
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    No Prior Insurance / Long Coverage Lapse
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Start with a 6-month non-standard policy to establish continuous OKIVS insurance history
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Equity, Harbor, Falcon, Assurance America, Progressive
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Re-shop at 6 months continuous coverage to unlock standard prior-insurance tier discounts
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Oklahoma Regulatory Entity Deep-Dive + 5-Step HowTo */}
      <section className="py-14 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          {/* Local Oklahoma Regulatory Context */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">
              Oklahoma DUI, IDAP, Credit &amp; SR-22 Rules Every Tulsa Driver Should Know
            </h2>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
              <h3 className="font-bold text-blue-950 text-lg mb-2">
                Oklahoma Impaired Driver Accountability Program (IDAP) &amp; Interlock
              </h3>
              <p className="text-sm text-blue-900 leading-relaxed">
                Administered through{' '}
                <a
                  href={authoritativeSources.serviceOklahoma.driving.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-medium hover:no-underline"
                >
                  Service Oklahoma
                </a>
                , IDAP allows eligible drivers facing an impaired-driving revocation to retain driving privileges by installing an approved Ignition Interlock Device (IID) and maintaining uninterrupted Oklahoma liability insurance. Pairing IDAP compliance with an electronic{' '}
                <Link href="/coverage/sr22" className="underline font-medium hover:no-underline">
                  Oklahoma SR-22 filing
                </Link>{' '}
                keeps you legally mobile for work across Tulsa County.
              </p>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                Oklahoma Credit-Based Insurance Scores (OID Rules)
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Under{' '}
                <a
                  href={authoritativeSources.oid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline font-medium hover:no-underline"
                >
                  Oklahoma Insurance Department (OID)
                </a>{' '}
                guidelines, insurers may use credit-based insurance scores alongside driving history, but cannot deny coverage solely based on credit without other underwriting factors. Because non-standard carriers weight credit much more lightly than preferred insurers, comparing our{' '}
                <Link href="/carriers" className="text-blue-700 underline font-medium hover:no-underline">
                  {carrierCount} represented Oklahoma carriers
                </Link>{' '}
                often unlocks immediate relief.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
              <h3 className="font-bold text-amber-950 text-lg mb-2">
                No Car Right Now? Consider Non-Owner SR-22 Coverage
              </h3>
              <p className="text-sm text-amber-900 leading-relaxed">
                If Service Oklahoma requires an SR-22 to reinstate your license but you do not currently own a car, a{' '}
                <Link href="/coverage/non-owner" className="underline font-medium hover:no-underline">
                  Non-Owner Auto Insurance Policy
                </Link>{' '}
                satisfies your state filing requirement at a lower cost than an owner policy and starts your 3-year compliance clock right away.
              </p>
            </div>
          </div>

          {/* 5-Step Ordered List (HowTo) */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              5 Steps to Get Insured in Oklahoma After a DUI, Violation, or Lapse
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Follow this exact order to avoid Service Oklahoma delays, SR-26 re-suspensions, or unnecessary coverage surcharges:
            </p>
            <ol className="space-y-4 list-decimal list-inside">
              {recoverySteps.map((step) => (
                <li
                  key={step.anchorId}
                  id={step.anchorId}
                  className="bg-white rounded-xl border border-gray-200 p-4 text-sm text-gray-800"
                >
                  <span className="font-bold text-gray-900">{step.name}: </span>
                  <span className="text-gray-700">{step.text}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 pt-5 border-t border-gray-200 flex flex-wrap gap-3">
              <Link
                href="/coverage/sr22"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                Oklahoma SR-22 Filing Guide &rarr;
              </Link>
              <Link
                href="/coverage/liability"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                25/50/25 Liability Rules &rarr;
              </Link>
              <Link
                href="/carriers"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                Compare All {carrierCount} Carriers &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Live Google PAA Q&As (Visible SSR <details>/<summary>) */}
      <section id="high-risk-faq" className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              High-Risk, DUI, Bad Credit &amp; No-License FAQ (Oklahoma)
            </h2>
            <p className="text-gray-600">
              Straightforward answers to the 10 most searched high-risk auto insurance questions in Tulsa and Oklahoma.
            </p>
          </div>

          <div className="space-y-3">
            {highRiskFaqs.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx < 3}
                className="group bg-white rounded-xl border border-gray-200 overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-semibold text-gray-900 hover:bg-blue-50/40 transition-colors list-none">
                  <span>{faq.question}</span>
                  <span
                    className="text-blue-600 font-bold text-lg shrink-0 group-open:rotate-45 transition-transform"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 pt-1 text-gray-700 text-sm md:text-base leading-relaxed border-t border-gray-100">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + Compliance Disclosures */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl p-8 md:p-10 text-white text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Need High-Risk Coverage or a Same-Day Oklahoma SR-22?
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto mb-6">
              Our licensed Tulsa office compares non-standard and bridge carriers quietly and quickly—no judgment, no hard credit pull, and same-day digital proof of insurance for Service Oklahoma.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center bg-white text-blue-900 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Get Free High-Risk Quote
              </Link>
              <a
                href={`tel:${agencyConfig.phone.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center justify-center border-2 border-white/70 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Call {agencyConfig.phone}
              </a>
            </div>
          </div>

          <div className="mt-8 text-xs text-gray-500 space-y-2">
            <p>
              <strong>Oklahoma Licensing &amp; Disclosures:</strong> {agencyConfig.legalName} ({agencyConfig.name}) — Licensed Oklahoma Independent Insurance Agency (OID License #{agencyConfig.oklahomaLicenseNumber}), {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}. {oklahomaCompliance.disclosures.notAllCarriers}
            </p>
            <p>
              This page provides general Oklahoma insurance information and is not legal advice. Verify court, IDAP, or license reinstatement requirements directly with Service Oklahoma or qualified legal counsel. {agencyConfig.stats.savingsDisclaimer}
            </p>
          </div>
        </div>
      </section>

      <CoveragePillarLinks currentHref={PAGE_PATH} />
      <TulsaCityHubLinks />
    </div>
  );
}
