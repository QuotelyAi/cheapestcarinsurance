import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CarrierComparisonMatrix, { type CarrierProfile } from '@/components/CarrierComparisonMatrix';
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
  buildItemListNode,
  buildServiceNode,
  buildWebPageNode,
  OKLAHOMA_STATE_WIKIDATA,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/carriers';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: `Compare ${carrierCount} Oklahoma & Tulsa Car Insurance Companies (2026–2027)`,
  absoluteTitle: true,
  description: `Compare ${carrierCount} Tulsa & Oklahoma car insurance carriers side by side—Progressive, GEICO, Equity Insurance, Mercury, Safeco, Bristol West, Harbor, National General, Falcon & Assurance America.`,
  path: PAGE_PATH,
  keywords: [
    'best car insurance in oklahoma',
    'cheapest car insurance companies in oklahoma',
    'tulsa car insurance companies',
    'progressive vs geico oklahoma',
    'equity insurance tulsa',
    'compare car insurance carriers tulsa ok',
    'independent auto insurance agency tulsa',
  ],
});

// Reconciled 1:1 with agencyConfig.carriers (all 10 represented Oklahoma carriers)
const CARRIER_PROFILES: CarrierProfile[] = [
  {
    id: 'geico',
    name: 'GEICO',
    segment: 'Standard & Preferred',
    bestDriverProfile: 'Clean-record commuters, multi-car households, military & federal employees, and good students',
    sr22Availability: 'Available for eligible Oklahoma profiles (case-by-case underwriting)',
    localTulsaAccess: '24/7 digital & phone claims + local Tulsa quote comparison through our licensed office',
    discountStrength: 'DriveEasy telematics, Good Student (3.0+ GPA), Multi-Vehicle, Military & Federal Employee',
    localSummary:
      'GEICO is a frequent front-runner for Tulsa drivers with clean driving records, newer vehicles, or multi-car households who want streamlined digital claims and competitive full-coverage or liability pricing.',
    standoutFeatures: [
      'Strong pricing for clean-record commuters along I-44, US-169, and the Broken Arrow Expressway',
      'DriveEasy mobile telematics program rewards smooth braking and low-risk daytime trips',
      'Broad discount stack for Good Students, military/federal personnel, and multi-vehicle families',
    ],
    categories: ['young-drivers', 'full-coverage'],
  },
  {
    id: 'progressive',
    name: 'Progressive',
    segment: 'Standard & Non-Standard',
    bestDriverProfile: 'Broad Oklahoma fit: clean records, teens, home/auto bundles, tickets, and DUI / SR-22 drivers',
    sr22Availability: 'Yes — same-day electronic SR-22 filing with Service Oklahoma',
    localTulsaAccess: 'Tulsa-area claims network, 24/7 mobile claims + local independent agency support',
    discountStrength: 'Snapshot telematics, Home/Renters + Auto bundle, Continuous Insurance, Paid-in-Full',
    localSummary:
      'Progressive bridges both standard and non-standard markets in Oklahoma, making it one of the most versatile carriers for Tulsa drivers—whether bundling full coverage with a home policy or filing a same-day SR-22 after a violation.',
    standoutFeatures: [
      'Electronic SR-22 certificates filed directly with Service Oklahoma for fast license reinstatement',
      'Snapshot usage-based program lets safe Tulsa commuters earn personalized renewal discounts',
      'Flexible deductible and coverage customization for hail-prone Oklahoma comprehensive policies',
    ],
    categories: ['sr22', 'low-down', 'young-drivers', 'full-coverage', 'high-risk'],
    detailHref: '/progressive-car-insurance',
  },
  {
    id: 'equity',
    name: 'Equity Insurance',
    segment: 'Non-Standard Specialist',
    bestDriverProfile: 'Oklahoma budget liability shoppers, prior coverage lapses, bad credit, SR-22 & non-traditional licenses',
    sr22Availability: 'Yes — fast Oklahoma SR-22 filings for owner and reinstatement policies',
    localTulsaAccess: 'Deep Oklahoma regional roots with local Tulsa agency servicing and direct claims access',
    discountStrength: 'Accessible 25/50/25 liability tiers, low initial installment options, flexible underwriting',
    localSummary:
      'Equity Insurance is a well-known Oklahoma-focused non-standard carrier that specializes in getting Tulsa drivers legally insured quickly—including drivers dealing with lapses, imperfect credit, UVED notices, or foreign/non-standard IDs.',
    standoutFeatures: [
      'Built specifically for Oklahoma 25/50/25 compulsory liability and UVED compliance needs',
      'Flexible monthly payment structures with low initial first-month bind requirements',
      'Accepts drivers with prior lapses, credit challenges, tickets, or international/alternative licenses',
    ],
    categories: ['sr22', 'low-down', 'high-risk'],
  },
  {
    id: 'harbor',
    name: 'Harbor Insurance',
    segment: 'Non-Standard Specialist',
    bestDriverProfile: 'Tulsa drivers seeking low-cost 25/50/25 liability, low initial down payments, or coverage after a lapse',
    sr22Availability: 'Yes — Oklahoma SR-22 filing support available',
    localTulsaAccess: 'Local independent Tulsa agency servicing + dedicated regional claims handling',
    discountStrength: 'Budget monthly billing plans, Paperless / Auto-Pay savings, Prior-Lapse acceptance',
    localSummary:
      'Harbor Insurance gives budget-conscious Tulsa and Creek County drivers a straightforward path to state-minimum 25/50/25 liability or essential physical damage coverage without strict preferred-tier credit hurdles.',
    standoutFeatures: [
      'Competitive minimum-liability pricing for older paid-off commuter cars',
      'Straightforward monthly installment plans with lower upfront payments at bind',
      'Welcomes drivers rebuilding driving history or returning after an uninsured gap',
    ],
    categories: ['sr22', 'low-down', 'high-risk'],
  },
  {
    id: 'bristol-west',
    name: 'Bristol West',
    segment: 'Non-Standard Specialist',
    bestDriverProfile: 'High-risk drivers with DUI/DWI, multiple tickets, at-fault accidents, SR-22, or non-owner needs',
    sr22Availability: 'Yes — owner & non-owner Oklahoma SR-22 filings with rapid electronic submission',
    localTulsaAccess: 'Backed by Farmers Insurance Group claims infrastructure + local Tulsa agent service',
    discountStrength: 'High-risk forgiveness tiers, Paperless, Multi-Car, Paid-in-Full & Auto-Pay options',
    localSummary:
      'As part of the Farmers Insurance Group, Bristol West combines national claims stability with non-standard underwriting designed for Oklahoma drivers recovering from DUIs, suspended licenses, or multiple moving violations.',
    standoutFeatures: [
      'Strong option for DUI/DWI reinstatements, IDAP compliance, and non-owner SR-22 policies',
      'Backed by Farmers Insurance Group claims resources while writing high-risk profiles',
      'Offers flexible billing plans and competitive rates for drivers declined by preferred carriers',
    ],
    categories: ['sr22', 'low-down', 'high-risk'],
  },
  {
    id: 'national-general',
    name: 'National General',
    segment: 'Standard & Non-Standard',
    bestDriverProfile: 'Standard & high-risk drivers, SR-22 filings, young drivers, and households wanting flexible deductibles',
    sr22Availability: 'Yes — fast electronic SR-22 filing for Oklahoma drivers',
    localTulsaAccess: 'Allstate-affiliated national claims network + local Tulsa independent agency support',
    discountStrength: 'Multi-Policy, Safe Driver, Low-Mileage, Good Student & Paid-in-Full discounts',
    localSummary:
      'National General (an Allstate company) underwrites a wide spectrum of Oklahoma households—from standard full-coverage and teen-driver policies to high-risk SR-22 and rebuilt-credit profiles.',
    standoutFeatures: [
      'Wide underwriting appetite bridges standard full coverage and non-standard SR-22 policies',
      'Recognized discounts for Good Students, low annual mileage, and paperless auto-pay',
      'Backed by Allstate-affiliated claims service and 24/7 roadside assistance options',
    ],
    categories: ['sr22', 'young-drivers', 'full-coverage', 'high-risk'],
  },
  {
    id: 'mercury',
    name: 'Mercury Insurance',
    segment: 'Standard & Preferred',
    bestDriverProfile: 'Value-focused safe drivers, Tulsa homeowners bundling home + auto, and families with teen drivers',
    sr22Availability: 'Limited to eligible existing or qualifying standard profiles',
    localTulsaAccess: 'Independent agent-first support in Tulsa + 24/7 claims and guaranteed repair network',
    discountStrength: 'Home + Auto Bundle, Good Student, RealDrive telematics, Multi-Car & Anti-Theft',
    localSummary:
      'Mercury Insurance consistently delivers strong value in Oklahoma for full-coverage drivers, homeowners bundling property and auto policies, and families adding high-achieving teen or college students.',
    standoutFeatures: [
      'Competitive Oklahoma full-coverage rates with strong comprehensive hail/wind protection',
      'Multi-policy bundling with Oklahoma homeowners or renters policies',
      'Good Student and RealDrive telematics discounts help reduce teen and young adult premiums',
    ],
    categories: ['young-drivers', 'full-coverage'],
  },
  {
    id: 'safeco',
    name: 'Safeco',
    segment: 'Standard & Preferred',
    bestDriverProfile: 'Tulsa & suburb homeowners, financed/newer vehicles needing full coverage, and family teen policies',
    sr22Availability: 'Select qualifying profiles (primarily preferred/standard underwriting)',
    localTulsaAccess: 'Liberty Mutual claims backing + dedicated local Tulsa independent agent advocacy',
    discountStrength: 'RightTrack telematics, Home + Auto bundle, Diminishing Deductible, Teen Safety Rewards',
    localSummary:
      'Safeco (a Liberty Mutual company) shines for Broken Arrow, Bixby, Jenks, Owasso, and South Tulsa households looking for robust full-coverage protection, hail claim reliability, and multi-policy home + auto bundles.',
    standoutFeatures: [
      'RightTrack safe-driving program provides immediate participation savings and renewal rewards',
      'Strong full-coverage options including new-car replacement, roadside, and glass coverage',
      'Teen Safety Rewards and Good Student discounts built for Oklahoma families',
    ],
    categories: ['young-drivers', 'full-coverage'],
  },
  {
    id: 'falcon',
    name: 'Falcon Insurance',
    segment: 'Non-Standard Specialist',
    bestDriverProfile: 'Budget-minded Oklahoma liability shoppers, prior lapses, tickets, and lower initial bind payments',
    sr22Availability: 'Yes — Oklahoma SR-22 electronic filings supported',
    localTulsaAccess: 'Regional claims desk + in-person and phone support through our Tulsa office',
    discountStrength: 'Low upfront installment plans, 25/50/25 liability focus, Multi-Car & Renewal discounts',
    localSummary:
      'Falcon Insurance focuses on practical, affordable Oklahoma auto policies for drivers who need fast proof of insurance for Service Oklahoma tag renewals, UVED notices, or monthly budget stability.',
    standoutFeatures: [
      'Competitive entry-level 25/50/25 liability quotes for daily Tulsa commuters',
      'Low down payment installment options keep upfront cash-to-bind manageable',
      'Accepts drivers with credit challenges, lapses, or minor moving violations',
    ],
    categories: ['sr22', 'low-down', 'high-risk'],
  },
  {
    id: 'assurance-america',
    name: 'Assurance America',
    segment: 'Non-Standard Specialist',
    bestDriverProfile: 'High-risk & budget Oklahoma drivers, imperfect credit, prior lapses, SR-22 & alternative ID/license options',
    sr22Availability: 'Yes — rapid Oklahoma SR-22 filing support',
    localTulsaAccess: 'Direct independent agency servicing in Tulsa + streamlined digital ID cards & claims',
    discountStrength: 'Low initial payment options, Transfer/Prior Insurance credit, Auto-Pay & Paid-in-Full',
    localSummary:
      'Assurance America is a specialist non-standard insurer serving Oklahoma drivers who have been priced out of preferred carriers due to credit history, past lapses, violations, or non-traditional licensing.',
    standoutFeatures: [
      'Flexible underwriting for bad credit, prior uninsured lapses, and first-time buyers',
      'Same-day digital ID cards and electronic OKIVS reporting to keep registration compliant',
      'Accessible monthly installment structures for budget-sensitive households',
    ],
    categories: ['sr22', 'low-down', 'high-risk'],
  },
];

const carrierFaqs: Array<{ question: string; answer: string }> = [
  {
    question: 'Who is the cheapest car insurance in Oklahoma?',
    answer:
      'There is no single cheapest car insurance company for every Oklahoma driver because each carrier weighs Tulsa ZIP codes, driving history, credit-based insurance score, vehicle VIN, and prior coverage differently. For clean-record commuters, GEICO, Progressive, Mercury, and Safeco often price very competitively; for drivers with lapses, tickets, bad credit, or SR-22 filings, non-standard specialists like Equity Insurance, Harbor, Bristol West, Falcon, and Assurance America frequently deliver lower rates. Comparing all 10 carriers side by side reveals your lowest real price.',
  },
  {
    question: 'Who is cheaper, GEICO or Progressive?',
    answer:
      'GEICO and Progressive trade the lead in Tulsa depending on driver profile. GEICO frequently offers strong rates for clean-record commuters, multi-car households, military members, and good students. Progressive often wins when drivers bundle home and auto, use Snapshot telematics, have a recent speeding ticket or accident, or need a same-day Oklahoma SR-22 filing. Because we represent both GEICO and Progressive alongside 8 other carriers, you can compare exact quotes side by side in one call.',
  },
  {
    question: 'Who has the highest rated car insurance?',
    answer:
      'Highest-rated car insurance depends on whether you prioritize financial strength (AM Best A/A+ ratings), low complaint ratios on the Oklahoma Insurance Department (OID) and NAIC Consumer Complaint Index, or local claims accessibility. Among carriers writing in Oklahoma, preferred companies like Safeco, Mercury, GEICO, and Progressive maintain strong financial ratings and 24/7 claims platforms, while regional specialists serve drivers who need flexible underwriting. Always check both AM Best financial strength and NAIC complaint indices before binding.',
  },
  {
    question: 'Who is the top 5 car insurance company?',
    answer:
      'Nationally by direct written auto premiums (NAIC market share data), the largest U.S. auto insurers typically include State Farm, Progressive, GEICO, Allstate (which owns National General), and USAA (limited to military families), with Liberty Mutual (parent of Safeco) and Farmers (parent of Bristol West) also ranking among major national groups. Through an independent Oklahoma agency, you can compare major national names like Progressive, GEICO, Safeco, National General, Bristol West, and Mercury alongside regional Oklahoma insurers in a single quote session.',
  },
  {
    question: 'What is the average cost of car insurance in Oklahoma?',
    answer:
      'Oklahoma auto insurance costs vary widely based on whether you carry state-minimum 25/50/25 liability or full coverage (liability plus comprehensive and collision). Tulsa and Oklahoma City metro ZIP codes, severe spring hail exposure, uninsured motorist frequency, credit tier, age, and driving record all shift premiums significantly. Rather than relying on statewide averages that may not match your ZIP code or vehicle, request a personalized multi-carrier comparison with identical limits and deductibles.',
  },
  {
    question: 'What car insurance company to stay away from?',
    answer:
      'Avoid any unlicensed seller, unverified online lead-trap promising "$0 down" policies that do not legally exist in Oklahoma, or carriers with consistently elevated NAIC complaint ratios for unpaid claims or abrupt cancellations. Before buying, confirm the insurer is licensed with the Oklahoma Insurance Department (oid.ok.gov), review the declarations page carefully for named-driver exclusions, and verify that your agent holds an active Oklahoma license (such as OID License #3003308992).',
  },
  {
    question: 'Is Equity Insurance a good car insurance company in Tulsa?',
    answer:
      'Equity Insurance is a well-established Oklahoma regional non-standard auto insurer frequently chosen by Tulsa drivers who want affordable 25/50/25 minimum liability, lower upfront down payment schedules, SR-22 filings, or coverage after a lapse, credit challenge, or non-traditional license situation. While Equity is tailored to budget and non-standard liability rather than luxury multi-line bundles, it provides practical, OKIVS-compliant coverage for thousands of Oklahoma commuters.',
  },
  {
    question: 'Who is cheaper, AAA or GEICO?',
    answer:
      'In Oklahoma, GEICO often prices lower than AAA for standalone auto liability or clean-record full coverage because GEICO does not require a paid motor club membership fee and runs streamlined digital underwriting. AAA can be competitive when bundled with homeowners insurance for qualifying members. Comparing GEICO alongside Progressive, Mercury, Safeco, and 6 other represented carriers lets you test whether switching beats your current renewal.',
  },
  {
    question: 'How do local Tulsa insurers compare with national companies for claims service?',
    answer:
      'National carriers (such as Progressive, GEICO, Safeco, National General, and Bristol West) typically offer 24/7 mobile photo-estimating apps, large preferred body-shop networks, and rapid rental-car coordination after Tulsa hailstorms or highway collisions. Regional Oklahoma non-standard carriers (such as Equity, Harbor, and Falcon) focus on accessible pricing and local agency accessibility. Working through a local Tulsa independent agent gives you a neighborhood advocate regardless of which carrier underwrites your policy.',
  },
  {
    question: 'Can I use EBT for car insurance in Oklahoma?',
    answer:
      'No. EBT and SNAP food assistance cards cannot be used to pay car insurance premiums, and Oklahoma does not currently operate a state-funded free auto insurance program for low-income drivers. To keep coverage as affordable as legally possible in Tulsa, compare non-standard 25/50/25 liability carriers (such as Equity, Harbor, Falcon, and Assurance America), maintain continuous coverage to avoid lapse penalties, and choose auto-pay or paperless billing discounts.',
  },
];

const compareSteps = [
  {
    name: 'Match Exact Coverage Limits & Deductibles',
    text: 'Keep liability limits (25/50/25 minimum or 50/100/50+), uninsured motorist coverage, and comprehensive/collision deductibles ($500 vs. $1,000) identical across every carrier quote so lower prices are real savings rather than stripped-down protection.',
    anchorId: 'step-match-limits',
  },
  {
    name: 'Check Oklahoma Insurance Department (OID) & AM Best Standing',
    text: 'Verify the carrier is admitted and licensed in Oklahoma through the Oklahoma Insurance Department (oid.ok.gov), review NAIC complaint ratios, and confirm financial strength ratings so storm and hail claims are paid reliably.',
    anchorId: 'step-verify-oid',
  },
  {
    name: 'Compare Both Standard & Non-Standard Underwriting Tiers',
    text: 'If you have a ticket, accident, DUI, coverage lapse, or rebuilding credit, quote preferred carriers (GEICO, Safeco, Mercury) alongside non-standard Oklahoma specialists (Progressive, Equity, Bristol West, Harbor, National General, Falcon, Assurance America).',
    anchorId: 'step-compare-tiers',
  },
  {
    name: 'Stack Eligible Discounts & Bind Before Canceling',
    text: 'Apply multi-car, home/renters bundle, good student, telematics, and paid-in-full discounts. Always activate your new Oklahoma policy before canceling the old policy so OKIVS never records a coverage lapse.',
    anchorId: 'step-bind-safely',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: `Compare ${carrierCount} Oklahoma & Tulsa Car Insurance Companies (2026–2027)`,
    description: `Side-by-side comparison of ${carrierCount} Oklahoma auto insurance carriers represented by Cheapest Car Insurance Tulsa, including SR-22 availability, local Tulsa claims access, and discount strengths.`,
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer', "[data-speakable='true']"],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Oklahoma Car Insurance Carriers', path: PAGE_PATH },
  ]),
  buildServiceNode({
    pageUrl: PAGE_URL,
    name: 'Tulsa & Oklahoma Multi-Carrier Auto Insurance Comparison',
    serviceType: 'Auto Insurance Carrier Comparison',
    category: 'Auto Insurance',
    description: `Independent Oklahoma agency comparing personal auto insurance rates across ${carrierCount} represented carriers: ${CARRIER_PROFILES.map((c) => c.name).join(', ')}.`,
    areaServed: [
      ...buildCityAreaServed('tulsa'),
      { '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA },
    ],
  }),
  buildItemListNode({
    pageUrl: PAGE_URL,
    idSuffix: 'carriers-list',
    name: '10 Oklahoma Car Insurance Companies Compared in Tulsa',
    description:
      'Represented standard and non-standard personal auto insurance carriers compared side by side by Cheapest Car Insurance Tulsa.',
    items: CARRIER_PROFILES.map((carrier) => ({
      name: carrier.name,
      pathOrUrl: carrier.detailHref ?? `${PAGE_PATH}#carrier-${carrier.id}`,
      description: `${carrier.segment}: ${carrier.bestDriverProfile}.`,
    })),
  }),
  buildHowToNode({
    pageUrl: PAGE_URL,
    name: 'How to Compare Oklahoma Car Insurance Companies Apples-to-Apples',
    description:
      'Four-step independent agent checklist for comparing Tulsa and Oklahoma car insurance carriers fairly on limits, deductibles, OID standing, and discounts.',
    totalTime: 'PT10M',
    steps: compareSteps,
  }),
  buildFaqNode(PAGE_URL, carrierFaqs),
]);

export default function CarriersPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium">Oklahoma Car Insurance Carriers</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-600/60 border border-blue-400/40 text-xs font-semibold uppercase tracking-wider text-blue-100 mb-4">
              Independent Tulsa Agency &middot; OID License #{agencyConfig.oklahomaLicenseNumber}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Tulsa &amp; Oklahoma Auto Insurance Carrier Comparison Hub
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Compare all {carrierCount} standard and non-standard Oklahoma auto insurance companies we represent—side by side in one quote, reviewed by licensed Oklahoma agent {founderConfig.name}.
            </p>

            {/* 40-60w Featured Snippet Answer Box */}
            <section
              aria-label="Quick Answer"
              className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 mb-8"
              data-speakable="true"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-2">
                Quick Answer: Which Car Insurance Companies Are Cheapest &amp; Highest Rated in Oklahoma?
              </p>
              <p className="text-white leading-relaxed text-base md:text-lg">
                The cheapest Oklahoma car insurance company depends on your driver profile. <strong>GEICO, Progressive, Mercury, and Safeco</strong> regularly lead for clean records, teen drivers, and full-coverage bundles, while <strong>Equity Insurance, Bristol West, Harbor, National General, Falcon, and Assurance America</strong> specialize in affordable SR-22, bad-credit, and low-down-payment policies in Tulsa.
              </p>
            </section>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center bg-white text-blue-900 px-7 py-3.5 rounded-lg font-semibold text-base hover:bg-blue-50 transition-colors"
              >
                Compare All {carrierCount} Carriers Free
              </Link>
              <a
                href={`tel:${agencyConfig.phone.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center justify-center border-2 border-white/70 text-white px-7 py-3.5 rounded-lg font-semibold text-base hover:bg-white/10 transition-colors"
              >
                Call Local Tulsa Agent: {agencyConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Filterable 10-Carrier Comparison Matrix */}
      <section id="carrier-matrix" className="py-14 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Side-by-Side Comparison of All {carrierCount} Represented Oklahoma Carriers
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Filter by what matters most to your household—SR-22 filings, low upfront payments, teen drivers, full coverage bundles, or high-risk recovery—or inspect all {carrierCount} carriers side by side.
            </p>
          </div>

          <CarrierComparisonMatrix carriers={CARRIER_PROFILES} />

          <p className="text-xs text-gray-500 mt-4">
            {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}
          </p>
        </div>
      </section>

      {/* Standard vs Non-Standard Tier Comparison Table + OID & AM Best Guidance */}
      <section className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Preferred/Standard vs. Non-Standard Insurers in Oklahoma
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Understanding which underwriting tier matches your driving record prevents overpaying with a standard carrier that surcharges violations—or settling for bare-bones coverage when you qualify for preferred discounts.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm mb-10">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Comparison Dimension
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Preferred &amp; Standard Carriers
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Standard / Non-Standard Bridge
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Non-Standard Oklahoma Specialists
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                    Represented Carriers
                  </th>
                  <td className="px-4 py-3.5 text-gray-700">GEICO, Mercury Insurance, Safeco</td>
                  <td className="px-4 py-3.5 text-gray-700">Progressive, National General</td>
                  <td className="px-4 py-3.5 text-gray-700">
                    Equity Insurance, Bristol West, Harbor, Falcon, Assurance America
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                    Best Driver Fit
                  </th>
                  <td className="px-4 py-3.5 text-gray-700">
                    Clean 3–5 yr record, continuous prior coverage, strong credit, home/auto bundlers
                  </td>
                  <td className="px-4 py-3.5 text-gray-700">
                    Mixed households (clean + teen driver or 1–2 tickets), telematics shoppers, SR-22
                  </td>
                  <td className="px-4 py-3.5 text-gray-700">
                    DUI/DWI, multiple tickets, coverage lapses, bad credit, UVED notices, foreign/no license
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                    Coverage Strength
                  </th>
                  <td className="px-4 py-3.5 text-gray-700">
                    High liability limits (100/300/100+), hail/wind full coverage, home &amp; umbrella bundles
                  </td>
                  <td className="px-4 py-3.5 text-gray-700">
                    Full spectrum from 25/50/25 liability to full coverage, gap/loan-lease &amp; SR-22
                  </td>
                  <td className="px-4 py-3.5 text-gray-700">
                    Fast 25/50/25 state-minimum liability, owner &amp; non-owner SR-22, low initial installments
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                    Regulatory Verification
                  </th>
                  <td className="px-4 py-3.5 text-gray-600" colSpan={3}>
                    Every carrier we quote is regulated under Oklahoma Insurance Department (OID) rules and reports active liability policies electronically to OKIVS so your tag and registration stay compliant.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4-Step Ordered How-To List */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              How to Compare Oklahoma Car Insurance Companies Apples-to-Apples
            </h3>
            <p className="text-gray-600 mb-6">
              Follow this 4-step licensed-agent process before switching carriers in Tulsa or anywhere in Oklahoma:
            </p>
            <ol className="space-y-4 list-decimal list-inside">
              {compareSteps.map((step) => (
                <li
                  key={step.anchorId}
                  id={step.anchorId}
                  className="bg-gray-50 rounded-lg border border-gray-200 p-4 text-gray-800"
                >
                  <span className="font-bold text-gray-900">{step.name}: </span>
                  <span className="text-gray-700">{step.text}</span>
                </li>
              ))}
            </ol>
            <p className="text-xs text-gray-500 mt-5">
              Official verification resources:{' '}
              <a
                href={authoritativeSources.oid.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline hover:no-underline"
              >
                {authoritativeSources.oid.name}
              </a>{' '}
              &middot;{' '}
              <a
                href={authoritativeSources.naic.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline hover:no-underline"
              >
                {authoritativeSources.naic.name}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Carrier-by-Carrier Local Breakdown Cards */}
      <section id="carrier-breakdowns" className="py-14 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Carrier-by-Carrier Local Tulsa &amp; Oklahoma Breakdown
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Review how each of our {carrierCount} represented insurance partners performs for Tulsa commuters, families, homeowners, and high-risk drivers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CARRIER_PROFILES.map((carrier) => (
              <article
                key={carrier.id}
                id={`carrier-${carrier.id}`}
                className="bg-gray-50 rounded-xl border border-gray-200 p-6 flex flex-col justify-between hover:border-blue-300 transition-colors scroll-mt-24"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{carrier.name}</h3>
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        carrier.segment === 'Standard & Preferred'
                          ? 'bg-emerald-100 text-emerald-800'
                          : carrier.segment === 'Standard & Non-Standard'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {carrier.segment}
                    </span>
                  </div>

                  <p className="text-gray-700 text-sm leading-relaxed mb-4">
                    {carrier.localSummary}
                  </p>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white rounded-lg border border-gray-200 p-3.5 mb-4">
                    <div>
                      <dt className="font-semibold text-gray-500 uppercase tracking-wide">
                        SR-22 in OK
                      </dt>
                      <dd className="text-gray-800 mt-0.5">{carrier.sr22Availability}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-gray-500 uppercase tracking-wide">
                        Key Discounts
                      </dt>
                      <dd className="text-gray-800 mt-0.5">{carrier.discountStrength}</dd>
                    </div>
                  </dl>

                  <ul className="space-y-1.5 text-sm text-gray-700 mb-5">
                    {carrier.standoutFeatures.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="text-blue-600 font-bold mt-0.5" aria-hidden="true">
                          &bull;
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-gray-200">
                  <Link
                    href="/quote"
                    className="inline-flex items-center px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Quote {carrier.name}
                  </Link>
                  {carrier.detailHref && (
                    <Link
                      href={carrier.detailHref}
                      className="text-sm font-semibold text-blue-700 hover:underline"
                    >
                      Read Tulsa {carrier.name} Guide &rarr;
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Additional Oklahoma Carrier Reference Guides */}
          <div className="mt-8 bg-blue-50/70 border border-blue-100 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-blue-950 mb-1">
                Additional Oklahoma Carrier Reference Guides
              </h3>
              <p className="text-sm text-blue-900">
                Researching specific carriers writing or operating in Oklahoma? Read our dedicated carrier deep-dives:
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/progressive-car-insurance"
                className="px-4 py-2 rounded-lg bg-white border border-blue-200 text-sm font-semibold text-blue-800 hover:bg-blue-100 transition-colors"
              >
                Progressive in Tulsa &rarr;
              </Link>
              <Link
                href="/casualty-underwriters-insurance-company"
                className="px-4 py-2 rounded-lg bg-white border border-blue-200 text-sm font-semibold text-blue-800 hover:bg-blue-100 transition-colors"
              >
                Casualty Underwriters Insurance Company &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Live Google PAA Q&As (Visible SSR <details>/<summary>) */}
      <section id="carrier-faq" className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma Car Insurance Companies FAQ (People Also Ask)
            </h2>
            <p className="text-gray-600">
              Direct answers to the 10 most searched questions about comparing auto insurance companies in Tulsa and Oklahoma.
            </p>
          </div>

          <div className="space-y-3">
            {carrierFaqs.map((faq, idx) => (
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

      {/* High-Converting Local CTA & Compliance Footer */}
      <section className="py-14 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl p-8 md:p-10 text-white text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Compare All {carrierCount} Oklahoma Carriers in One Quote
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto mb-6">
              Why fill out 10 separate forms? Our licensed Tulsa agents compare GEICO, Progressive, Equity, Harbor, Bristol West, National General, Mercury, Safeco, Falcon, and Assurance America side by side at no cost to you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center bg-white text-blue-900 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Start Free Multi-Carrier Quote
              </Link>
              <Link
                href="/estimate"
                className="inline-flex items-center justify-center border-2 border-white/70 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Try Oklahoma Rate Estimator
              </Link>
            </div>
          </div>

          <div className="mt-8 text-xs text-gray-500 space-y-2">
            <p>
              <strong>Oklahoma Licensing &amp; Disclosures:</strong> {agencyConfig.legalName} ({agencyConfig.name}) is a licensed independent Oklahoma insurance agency (OID License #{agencyConfig.oklahomaLicenseNumber}), {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}. {oklahomaCompliance.disclosures.notAllCarriers}
            </p>
            <p>
              {agencyConfig.stats.savingsDisclaimer} Carrier names and trademarks belong to their respective owners.
            </p>
          </div>
        </div>
      </section>

      <CoveragePillarLinks currentHref={PAGE_PATH} />
      <TulsaCityHubLinks />
    </div>
  );
}
