import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, authoritativeSources, carrierCount, oklahomaCompliance } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildGraph,
  buildQuestionNodes,
  buildWebPageNode,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/faq';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Oklahoma & Tulsa Car Insurance FAQ (2026–2027) | Complete Guide',
  absoluteTitle: true,
  description:
    'Answers to 34 frequently asked questions about Oklahoma & Tulsa car insurance: 25/50/25 minimums, UVED, SR-22, rates, discounts, DUI, teen drivers, claims & switching.',
  path: PAGE_PATH,
  keywords: [
    'oklahoma car insurance faq',
    'tulsa auto insurance questions',
    'oklahoma 25/50/25 minimum coverage',
    'oklahoma sr22 insurance faq',
    'cheap car insurance tulsa questions',
    'oklahoma uved uninsured vehicle program',
  ],
});

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqCategory {
  id: string;
  category: string;
  summary: string;
  faqs: FaqItem[];
}

const faqCategories: FaqCategory[] = [
  {
    id: 'oklahoma-requirements',
    category: 'Oklahoma Car Insurance Laws, 25/50/25 Minimums & UVED',
    summary:
      'State statutory liability limits, tort fault rules, compulsory verification (OKIVS), and Oklahoma Uninsured Vehicle Enforcement Diversion (UVED) penalties.',
    faqs: [
      {
        question: 'What is the minimum car insurance required in Oklahoma for 2026–2027?',
        answer:
          'Oklahoma law requires every driver to maintain at least 25/50/25 liability coverage: $25,000 for bodily injury or death per person, $50,000 for bodily injury or death per accident when two or more people are hurt, and $25,000 for property damage per accident. This covers injuries and vehicle damage you cause to others, not your own vehicle repairs.',
      },
      {
        question: 'Is Oklahoma a no-fault or at-fault (tort) state for car insurance?',
        answer:
          'Oklahoma is an at-fault (tort) state with modified comparative negligence (51% bar rule). The driver responsible for causing a crash—and their liability insurer—pays for the other party’s injuries and property damage. If you are found 51% or more at fault, you cannot recover damages from the other driver’s liability policy.',
      },
      {
        question: 'Is it illegal to drive without car insurance in Oklahoma, and what are the penalties?',
        answer:
          'Yes, driving uninsured is a misdemeanor in Oklahoma. Penalties include fines up to $250 plus court costs, possible license and vehicle registration suspension, vehicle impoundment, Service Oklahoma reinstatement fees, and enrollment notices through the UVED camera diversion program. A lapse also raises future premiums across most carriers.',
      },
      {
        question: 'How does Oklahoma verify car insurance (OKIVS and the UVED camera program)?',
        answer:
          'Oklahoma continuously verifies active policies through the Oklahoma Insurance Verification System (OKIVS). License plate recognition cameras operated under the Uninsured Vehicle Enforcement Diversion (UVED) program cross-check passing vehicles against OKIVS and mail a Notice to Respond to uninsured vehicle owners, offering a diversion fee path instead of criminal prosecution.',
      },
      {
        question: 'Is uninsured motorist (UM) coverage required in Oklahoma?',
        answer:
          'No, uninsured motorist coverage is not mandatory, but Oklahoma insurers must offer it in writing and you must sign a written rejection to decline it. Because Oklahoma consistently ranks among states with higher shares of uninsured drivers, carrying at least 25/50 UM/UIM protection is strongly recommended to safeguard you and your passengers after a hit-and-run or uninsured crash.',
      },
      {
        question: 'Can I pause or suspend my car insurance in Oklahoma if I am not driving my car?',
        answer:
          'If a vehicle keeps an active Oklahoma license plate and registration, Oklahoma compulsory insurance law requires continuous liability coverage even if the car sits parked. To legally stop carrying liability coverage, you must file an Affidavit of Non-Use with Service Oklahoma before canceling or switching to storage-only comprehensive coverage.',
      },
    ],
  },
  {
    id: 'tulsa-rates-costs',
    category: 'Tulsa & Oklahoma Car Insurance Rates and Cost Factors',
    summary:
      'What drives monthly premiums in Tulsa County vs. statewide Oklahoma, ZIP code variation, weather/hail impact, and credit-based insurance scoring.',
    faqs: [
      {
        question: 'How much does car insurance cost in Tulsa, OK?',
        answer:
          'Tulsa auto insurance rates depend heavily on coverage level, driving record, age, credit-based insurance score, vehicle value, and ZIP code. Minimum 25/50/25 liability policies typically cost substantially less than full coverage (liability plus comprehensive and collision). Because each carrier weights Tulsa ZIP codes and risk factors differently, comparing quotes from 10 carriers side by side is the only reliable way to find your lowest real price.',
      },
      {
        question: 'Why is car insurance so expensive in Oklahoma compared to some neighboring states?',
        answer:
          'Three primary factors push Oklahoma premiums upward: frequent severe weather (spring hailstorms, straight-line winds, and tornadoes driving comprehensive claims), elevated uninsured motorist rates on Oklahoma highways, and higher modern vehicle repair costs for ADAS sensors, aluminum panels, and glass. Comparing independent carriers helps offset statewide trend increases.',
      },
      {
        question: 'How do Tulsa car insurance rates compare to Oklahoma City and rural Oklahoma?',
        answer:
          'Tulsa and Oklahoma City generally price higher than smaller rural Oklahoma counties because metro corridors like I-44, US-169, US-75, the Broken Arrow Expressway (SH-51), I-35, and I-40 carry heavier daily traffic, higher crash density, and greater vehicle theft exposure. Suburban Tulsa ZIP codes in Broken Arrow, Owasso, Jenks, and Bixby often price differently than central urban ZIPs.',
      },
      {
        question: 'What Tulsa ZIP codes tend to have lower car insurance rates?',
        answer:
          'ZIP codes with lower theft claims, fewer dense urban intersection collisions, and more garaged residential parking—such as parts of South Tulsa (74137, 74133), West Tulsa edges (74131), and surrounding suburbs like Bixby (74008), Jenks (74037), and Owasso (74055)—often receive more favorable territory factors than dense downtown or high-corridor ZIPs. However, every insurer draws its own rating territories.',
      },
      {
        question: 'How does Tulsa weather and hail impact my auto insurance rate?',
        answer:
          'Tulsa sits in a high-frequency hail and severe thunderstorm corridor. Hail, wind, falling tree limbs, and flash flooding are covered under comprehensive insurance—not liability or collision. Raising your comprehensive deductible from $250 or $500 to $1,000 can reduce premiums, while garaging your vehicle lowers real-world claim frequency.',
      },
      {
        question: 'Does my credit score affect my car insurance rate in Oklahoma?',
        answer:
          'Yes. Oklahoma permits insurers to use credit-based insurance scores when pricing personal auto policies. Drivers with stronger credit histories typically qualify for significantly lower tiers, while drivers rebuilding credit benefit most from comparing non-standard and standard carriers—since some Oklahoma carriers weight credit far less heavily than others.',
      },
    ],
  },
  {
    id: 'coverage-types',
    category: 'Coverage Types: Liability, Full Coverage, Comprehensive & MedPay',
    summary:
      'Understanding what each coverage line pays for, when to drop collision on an older car, permissive use rules, and lender requirements.',
    faqs: [
      {
        question: 'What is the difference between liability-only and full coverage car insurance?',
        answer:
          'Liability-only insurance pays only for injuries and property damage you cause to other people in an at-fault accident; it pays $0 toward your own car. Full coverage pairs liability limits (25/50/25 or higher) with collision coverage (crash repairs to your car) and comprehensive coverage (hail, theft, fire, vandalism, glass, and animal strikes).',
      },
      {
        question: 'What is the difference between collision and comprehensive coverage?',
        answer:
          'Collision covers damage to your vehicle from hitting another vehicle or stationary object (like a guardrail or pole) or rolling over, regardless of fault. Comprehensive covers non-collision events—most notably Oklahoma hailstorms, wind, flood, theft, vandalism, falling objects, and hitting a deer. Both carry deductibles you choose.',
      },
      {
        question: 'What is Medical Payments (MedPay) coverage in Oklahoma?',
        answer:
          'Medical Payments (MedPay) is optional coverage that pays reasonable medical, ambulance, hospital, and funeral expenses for you and your passengers after an auto accident regardless of who caused the crash. It can help cover health insurance deductibles and copays immediately without waiting on an at-fault claim settlement.',
      },
      {
        question: 'When does it make sense to drop full coverage on an older vehicle?',
        answer:
          'If your car is completely paid off (no loan or lease requirement) and its actual cash value is relatively low—often under $4,000 to $5,000—compare your annual comprehensive and collision premium plus deductible against the vehicle’s market value. If you could replace the car out of pocket without financial hardship, switching to higher-limit liability plus uninsured motorist can lower costs.',
      },
      {
        question: 'Is my girlfriend, boyfriend, or friend covered if they drive my car in Oklahoma?',
        answer:
          'In Oklahoma, auto insurance generally follows the vehicle under “permissive use,” meaning an occasional licensed driver who does not live in your household and has your permission is usually covered under your policy—unless your policy is a “named-driver-only” policy or specifically excludes that person. Anyone living in your household or driving your car regularly must be listed on the policy to avoid a denied claim.',
      },
      {
        question: 'What is non-owner car insurance in Oklahoma and who needs it?',
        answer:
          'Non-owner auto insurance provides secondary liability coverage for licensed drivers who do not own a vehicle but frequently borrow or rent cars, or who need an Oklahoma SR-22 filing to reinstate a suspended driver’s license without owning a car. It typically costs less than a standard owner policy because it excludes physical damage coverage.',
      },
    ],
  },
  {
    id: 'sr22-high-risk',
    category: 'SR-22 Filings, DUI, Tickets & High-Risk Oklahoma Drivers',
    summary:
      'Electronic SR-22 filings with Service Oklahoma, DUI/DWI rate surcharges, speeding tickets, at-fault accidents, and coverage without a license.',
    faqs: [
      {
        question: 'What is SR-22 insurance in Oklahoma and how much is the filing fee?',
        answer:
          'An SR-22 is not a separate type of insurance policy—it is a Certificate of Financial Responsibility that your insurer files electronically with Service Oklahoma proving you carry at least 25/50/25 liability coverage. The administrative filing fee itself is typically modest (often $15 to $50), though the underlying violation (DUI, uninsured crash, or license suspension) increases your base insurance rate.',
      },
      {
        question: 'How long do I have to carry an SR-22 in Oklahoma?',
        answer:
          'Most Oklahoma SR-22 requirements last 3 years from your license reinstatement date, though exact terms depend on the court or Service Oklahoma order. If your policy lapses or cancels for even one day during the filing period, the insurer is legally required to submit an SR-26 notice to the state, which can re-suspend your license and restart the clock.',
      },
      {
        question: 'Does SR-22 require full coverage in Oklahoma?',
        answer:
          'No. Oklahoma SR-22 law only requires state-minimum 25/50/25 liability insurance. You only need full coverage (comprehensive and collision) if your vehicle is financed or leased and your lender requires physical damage protection.',
      },
      {
        question: 'Can I get affordable car insurance in Tulsa after a DUI, speeding ticket, or accident?',
        answer:
          'Yes. Standard preferred insurers often surcharge heavily or decline drivers with a recent DUI, multiple tickets, or an at-fault accident, while non-standard carriers specialize in high-risk profiles. Our independent agency compares both standard and non-standard Oklahoma insurers—including Progressive, Equity, Harbor, Bristol West, National General, Falcon, and Assurance America—to find competitive options.',
      },
      {
        question: 'Can I buy car insurance in Oklahoma without a driver’s license or with a suspended license?',
        answer:
          'Yes, several non-standard insurers write policies for vehicle owners with a suspended, expired, international, or matricula license, or where a licensed family member is listed as the primary driver. If you need to reinstate a suspended Oklahoma license, an agent can pair a compliant policy with an electronic SR-22 filing the same day.',
      },
    ],
  },
  {
    id: 'young-drivers-vehicles',
    category: 'Teen Drivers, Students, Older Cars & Vehicle Types',
    summary:
      'Saving on teen and college drivers in Tulsa, vehicle age vs. repair cost, sports cars, trucks, and electric vehicles.',
    faqs: [
      {
        question: 'How can Tulsa families get cheaper car insurance for teen and young drivers?',
        answer:
          'Adding a teen driver to an existing family policy is almost always far less expensive than buying a standalone policy. Combine good student discounts (typically B average / 3.0 GPA), driver’s education or defensive driving certificates, assigning the teen to the safest modest-value vehicle in the household, and telematics safe-driving apps to offset youth risk surcharges.',
      },
      {
        question: 'Are older cars always cheaper to insure in Tulsa?',
        answer:
          'Usually yes for comprehensive and collision coverage because replacement value is lower—and paid-off older cars can optionally carry liability-only coverage. However, very old cars lacking modern anti-theft immobilizers or safety features can sometimes price higher for liability or theft than slightly newer, high-safety-rated sedans.',
      },
      {
        question: 'Do electric cars (EVs) and sports cars cost more to insure in Oklahoma?',
        answer:
          'Typically yes. Electric vehicles often carry higher collision and comprehensive premiums due to expensive battery packs, specialized repair shops, and longer parts lead times. Sports cars and high-horsepower trucks also cost more because of elevated claim severity and repair costs. Comparing quotes before you buy a specific VIN prevents billing surprises.',
      },
    ],
  },
  {
    id: 'discounts-savings',
    category: 'Discounts, Bundling, Deductibles & Payment Options',
    summary:
      'Stackable discounts, home + auto bundles, low down payment myths ("no deposit"), pay-per-mile telematics, and tax rules.',
    faqs: [
      {
        question: 'How can I lower my car insurance bill in Tulsa without losing essential protection?',
        answer:
          'Start by comparing identical coverage limits across multiple carriers every 6 to 12 months. Stack eligible discounts (multi-car, home or renters bundle, defensive driving, good student, paperless/auto-pay, paid-in-full), consider raising your comp/collision deductible from $500 to $1,000 if you have an emergency fund, maintain continuous coverage, and enroll in a safe-driver telematics program if you drive smoothly and avoid late-night mileage.',
      },
      {
        question: 'Does a true "no deposit" ($0 down) car insurance policy exist in Oklahoma?',
        answer:
          'No licensed Oklahoma insurer activates a car insurance policy for $0 down; state underwriting rules require an initial payment—usually your first month’s installment—to bind coverage. Ads promising "no deposit" actually refer to low down payment plans where you pay only the first monthly installment rather than two months upfront.',
      },
      {
        question: 'Can I use EBT, SNAP, or Oklahoma state assistance to pay for car insurance?',
        answer:
          'No. EBT and SNAP benefits cannot be used to pay auto insurance premiums, and Oklahoma does not currently run a state-subsidized free car insurance program for low-income drivers. The most effective legal ways for budget-conscious drivers to keep coverage affordable are comparing non-standard liability carriers, paying only for state-minimum 25/50/25 on paid-off cars, and qualifying for low-mileage or auto-pay discounts.',
      },
      {
        question: 'Is it cheaper to bundle home and auto insurance in Oklahoma?',
        answer:
          'In many households, bundling homeowners or renters insurance with auto insurance earns a multi-policy discount on both policies (exact percentages vary by carrier and underwriting). Still, an independent agent should always compare the bundled total against separate best-in-class auto and home policies to confirm the bundle truly saves you money.',
      },
      {
        question: 'Can Tulsa drivers get pay-per-mile or usage-based car insurance?',
        answer:
          'Yes. Several national and regional carriers writing in Oklahoma offer telematics or usage-based programs (such as Progressive Snapshot, Safeco RightTrack, and GEICO DriveEasy) that reward smooth braking, low annual mileage, and safe daytime driving habits with participation and renewal discounts.',
      },
      {
        question: 'Are car insurance premiums tax-deductible in Oklahoma?',
        answer:
          'Personal commuting car insurance is generally not tax-deductible. However, self-employed drivers, rideshare/delivery contractors, or business owners who use a vehicle for documented business mileage may deduct the business-use portion of auto insurance expenses (or claim the IRS standard mileage rate) under federal tax rules—consult a qualified CPA for your situation.',
      },
    ],
  },
  {
    id: 'claims-switching-agency',
    category: 'Claims, Switching Carriers & About Cheapest Car Insurance Tulsa',
    summary:
      'Filing claims after an accident, switching mid-term without penalty, our 10 Oklahoma carriers, and OID License #3003308992.',
    faqs: [
      {
        question: 'How often should I shop for car insurance, and can I switch before my policy expires?',
        answer:
          'Review your policy at least once a year—or immediately after a renewal rate hike, moving ZIP codes, buying a car, turning 25, improving credit, or having a ticket/accident fall off after 3 to 5 years. You can switch carriers at any time mid-term; your old insurer refunds unearned prepaid premium on a pro-rata or short-rate basis. Always bind your new policy BEFORE canceling the old one so you never trigger an OKIVS coverage lapse.',
      },
      {
        question: 'What carriers does Cheapest Car Insurance Tulsa compare, and are you licensed in Oklahoma?',
        answer: `Yes. ${agencyConfig.legalName} (${agencyConfig.name}) is a licensed independent Oklahoma insurance agency (Oklahoma Insurance Department License #${agencyConfig.oklahomaLicenseNumber}, verifiable at oid.ok.gov) located at ${agencyConfig.address.street}, ${agencyConfig.address.city}, ${agencyConfig.address.state} ${agencyConfig.address.zip}. We compare personal auto quotes from ${carrierCount} carriers: GEICO, Progressive, Equity Insurance, Harbor Insurance, Bristol West, National General, Mercury Insurance, Safeco, Falcon Insurance, and Assurance America.`,
      },
    ],
  },
];

const allFaqs: FaqItem[] = faqCategories.flatMap((c) => c.faqs);

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    type: ['WebPage', 'FAQPage'],
    name: 'Oklahoma & Tulsa Car Insurance FAQ (2026–2027)',
    description:
      'Comprehensive answers to 34 frequently asked questions about Oklahoma 25/50/25 car insurance laws, Tulsa rates, UVED, SR-22 filings, discounts, claims, and carrier comparisons.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2024-11-07',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer', "[data-speakable='true']"],
    mainEntity: buildQuestionNodes(allFaqs),
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Oklahoma Car Insurance FAQ', path: PAGE_PATH },
  ]),
]);

export default function FAQPage() {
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
              <li className="text-white font-medium">Oklahoma Car Insurance FAQ</li>
            </ol>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Oklahoma &amp; Tulsa Car Insurance FAQ (2026–2027)
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mb-6">
            Plain-English answers to {allFaqs.length} of the most common auto insurance questions asked by Tulsa and Oklahoma drivers—reviewed by licensed Oklahoma insurance agents (OID License #{agencyConfig.oklahomaLicenseNumber}).
          </p>

          {/* Direct-Answer Featured Snippet Summary Box */}
          <div
            className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 max-w-4xl"
            data-speakable="true"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-200 mb-2">
              Quick Answer: Oklahoma Minimum Car Insurance Rules
            </p>
            <p className="text-white leading-relaxed">
              Oklahoma requires all drivers to carry at least <strong>25/50/25 liability insurance</strong> ($25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage) verified continuously through OKIVS and UVED license plate cameras. Comparing quotes across {carrierCount} independent Oklahoma carriers is the fastest way to lower your rate without sacrificing protection.
            </p>
          </div>
        </div>
      </section>

      {/* Jump Navigation */}
      <section className="bg-gray-50 border-b border-gray-200 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
            Jump to Topic ({allFaqs.length} Questions + 6 Oklahoma Reference Tables)
          </p>
          <div className="flex flex-wrap gap-2">
            {faqCategories.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.id}`}
                className="px-3.5 py-1.5 rounded-full bg-white border border-gray-300 text-sm font-medium text-blue-700 hover:bg-blue-50 hover:border-blue-400 transition-colors"
              >
                {cat.category.split(':')[0]} ({cat.faqs.length})
              </a>
            ))}
            <a
              href="#reference-tables"
              className="px-3.5 py-1.5 rounded-full bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
            >
              Oklahoma Reference Tables
            </a>
          </div>
        </div>
      </section>

      {/* Reference Tables Section (6 Semantic HTML Tables) */}
      <section id="reference-tables" className="py-14 bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma &amp; Tulsa Car Insurance Quick-Reference Tables
            </h2>
            <p className="text-gray-600 max-w-3xl">
              Use these six side-by-side tables to verify Oklahoma statutory coverage requirements, understand Tulsa pricing variables, plan SR-22 filings, and evaluate deductible or discount trade-offs.
            </p>
          </div>

          {/* Table 1: Oklahoma Statutory Minimums vs Recommended */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              1. Oklahoma Car Insurance Coverage Limits: Legal Minimum vs. Recommended
            </h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Coverage Type</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Oklahoma Law Requirement</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Recommended Standard</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">What It Pays For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Bodily Injury Liability (Per Person)</td>
                    <td className="px-4 py-3 text-gray-700">$25,000 minimum</td>
                    <td className="px-4 py-3 text-gray-700">$50,000 – $100,000</td>
                    <td className="px-4 py-3 text-gray-600">Medical bills, lost wages, and legal defense for one person you injure</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Bodily Injury Liability (Per Accident)</td>
                    <td className="px-4 py-3 text-gray-700">$50,000 minimum</td>
                    <td className="px-4 py-3 text-gray-700">$100,000 – $300,000</td>
                    <td className="px-4 py-3 text-gray-600">Total injury payout across all injured parties in one at-fault crash</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Property Damage Liability</td>
                    <td className="px-4 py-3 text-gray-700">$25,000 minimum</td>
                    <td className="px-4 py-3 text-gray-700">$50,000 – $100,000</td>
                    <td className="px-4 py-3 text-gray-600">Repairs or replacement of other drivers’ vehicles, fences, or structures</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Uninsured / Underinsured Motorist</td>
                    <td className="px-4 py-3 text-gray-700">Optional (written rejection required)</td>
                    <td className="px-4 py-3 text-gray-700">Match BI limits (25/50+)</td>
                    <td className="px-4 py-3 text-gray-600">Your injuries if struck by an uninsured or hit-and-run driver</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Comprehensive &amp; Collision</td>
                    <td className="px-4 py-3 text-gray-700">Optional (required by lenders)</td>
                    <td className="px-4 py-3 text-gray-700">$500 or $1,000 deductible</td>
                    <td className="px-4 py-3 text-gray-600">Your vehicle’s crash, hail, storm, glass, theft, and animal-strike losses</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Medical Payments (MedPay)</td>
                    <td className="px-4 py-3 text-gray-700">Optional</td>
                    <td className="px-4 py-3 text-gray-700">$2,000 – $10,000</td>
                    <td className="px-4 py-3 text-gray-600">No-fault medical bills and health deductibles for you and your passengers</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Tulsa vs Oklahoma Rate Factor Comparison */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              2. Key Factors Affecting Tulsa &amp; Oklahoma Auto Insurance Rates
            </h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Rating Factor</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Typical Impact Level</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Tulsa / Oklahoma Specifics</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">How Drivers Lower Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Driving Record (3–5 Years)</td>
                    <td className="px-4 py-3 text-red-700 font-semibold">Very High</td>
                    <td className="px-4 py-3 text-gray-600">At-fault crashes, speeding tickets, and DUIs trigger carrier surcharges</td>
                    <td className="px-4 py-3 text-gray-600">Shop non-standard carriers; re-quote as violations age past 36 months</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Coverage Tier &amp; Deductible</td>
                    <td className="px-4 py-3 text-red-700 font-semibold">Very High</td>
                    <td className="px-4 py-3 text-gray-600">Spring hail risk makes comprehensive deductibles a major pricing lever</td>
                    <td className="px-4 py-3 text-gray-600">Compare $500 vs. $1,000 deductibles; review liability-only on paid-off older cars</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Credit-Based Insurance Score</td>
                    <td className="px-4 py-3 text-amber-700 font-semibold">High (Permitted in OK)</td>
                    <td className="px-4 py-3 text-gray-600">Oklahoma allows credit scoring; weight varies dramatically across insurers</td>
                    <td className="px-4 py-3 text-gray-600">Compare carriers that weight credit lightly; ask for a credit re-tier at renewal</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">ZIP Code &amp; Garaging Address</td>
                    <td className="px-4 py-3 text-amber-700 font-semibold">Moderate – High</td>
                    <td className="px-4 py-3 text-gray-600">Central Tulsa &amp; OKC corridors price differently than Broken Arrow, Jenks, Bixby, or rural OK</td>
                    <td className="px-4 py-3 text-gray-600">Always compare 10 carriers after moving—each carrier prices ZIPs independently</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Prior Insurance History</td>
                    <td className="px-4 py-3 text-amber-700 font-semibold">Moderate – High</td>
                    <td className="px-4 py-3 text-gray-600">Even a 1-day lapse can remove continuous-insurance tier discounts and trigger UVED</td>
                    <td className="px-4 py-3 text-gray-600">Bind your new policy before canceling the old one; re-shop after 6 months continuous</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Vehicle Year, Make &amp; VIN</td>
                    <td className="px-4 py-3 text-blue-700 font-semibold">Moderate</td>
                    <td className="px-4 py-3 text-gray-600">ADAS sensor glass, theft-prone trims, and EV battery packs raise comp/collision</td>
                    <td className="px-4 py-3 text-gray-600">Run VIN quotes with an agent before signing at the dealership</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 3: Oklahoma SR-22 Filing Timeline & Requirements */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              3. Oklahoma SR-22 Filing Requirements &amp; Timeline
            </h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">SR-22 Component</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Oklahoma Rule / Typical Standard</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Important Compliance Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Minimum Liability Required</td>
                    <td className="px-4 py-3 text-gray-700">25/50/25 liability (full coverage not legally required)</td>
                    <td className="px-4 py-3 text-gray-600">Owner or Non-Owner SR-22 options available</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Filing Method &amp; Speed</td>
                    <td className="px-4 py-3 text-gray-700">Electronic filing to Service Oklahoma (often same-day)</td>
                    <td className="px-4 py-3 text-gray-600">Digital proof of filing issued immediately after binding</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Typical Carrier Filing Fee</td>
                    <td className="px-4 py-3 text-gray-700">~$15 – $50 one-time administrative fee (varies by carrier)</td>
                    <td className="px-4 py-3 text-gray-600">Separate from Service Oklahoma license reinstatement fees</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Required Duration</td>
                    <td className="px-4 py-3 text-gray-700">Commonly 3 years (verify exact court/DPS notice)</td>
                    <td className="px-4 py-3 text-gray-600">Any lapse triggers an SR-26 cancellation notice and re-suspension</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 4: Violation & Claim Impact */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              4. How Violations, Accidents &amp; Lapses Affect Oklahoma Insurance Pricing
            </h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Incident Type</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Typical Lookback Window</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Expected Rate Impact</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Best Strategy in Tulsa</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Minor Speeding Ticket</td>
                    <td className="px-4 py-3 text-gray-700">3 years</td>
                    <td className="px-4 py-3 text-gray-700">Moderate increase (varies by mph over limit)</td>
                    <td className="px-4 py-3 text-gray-600">Complete defensive driving course; compare carriers at next renewal</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">At-Fault Accident</td>
                    <td className="px-4 py-3 text-gray-700">3 – 5 years</td>
                    <td className="px-4 py-3 text-gray-700">Significant surcharge + loss of accident-free discount</td>
                    <td className="px-4 py-3 text-gray-600">Shop across 10 carriers; surcharge schedules differ sharply by insurer</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Not-at-Fault / Weather Hail Claim</td>
                    <td className="px-4 py-3 text-gray-700">3 years (claims history)</td>
                    <td className="px-4 py-3 text-gray-700">Lower than at-fault; multiple claims can affect tier</td>
                    <td className="px-4 py-3 text-gray-600">Avoid small claims near your deductible threshold</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">DUI / DWI Conviction</td>
                    <td className="px-4 py-3 text-gray-700">3 – 5+ years</td>
                    <td className="px-4 py-3 text-gray-700">High surcharge + SR-22 requirement</td>
                    <td className="px-4 py-3 text-gray-600">Compare specialized non-standard Oklahoma SR-22 carriers</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Coverage Lapse (&gt;30 Days)</td>
                    <td className="px-4 py-3 text-gray-700">6 – 12 months</td>
                    <td className="px-4 py-3 text-gray-700">Loss of prior-insurance tier + UVED notice risk</td>
                    <td className="px-4 py-3 text-gray-600">Re-shop after 6 consecutive months of uninterrupted coverage</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 5: Oklahoma Car Insurance Discount Checklist */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              5. Oklahoma Car Insurance Discount Checklist
            </h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Discount Category</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Typical Eligibility Requirement</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Documentation Helpful When Quoting</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Multi-Policy Bundle (Home / Renters + Auto)</td>
                    <td className="px-4 py-3 text-gray-700">Insure home or renters policy with same carrier group</td>
                    <td className="px-4 py-3 text-gray-600">Current homeowners/renters declarations page</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Multi-Vehicle Household</td>
                    <td className="px-4 py-3 text-gray-700">2 or more vehicles garaged at the same Oklahoma address</td>
                    <td className="px-4 py-3 text-gray-600">All household VINs and licensed driver info</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Safe / Accident-Free Driver</td>
                    <td className="px-4 py-3 text-gray-700">3 to 5 years without at-fault crashes or moving violations</td>
                    <td className="px-4 py-3 text-gray-600">Verified automatically via MVR &amp; CLUE report</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Paid-in-Full &amp; Auto-Pay / Paperless</td>
                    <td className="px-4 py-3 text-gray-700">Pay 6-month term upfront or enroll in EFT + e-docs</td>
                    <td className="px-4 py-3 text-gray-600">Selected during policy binding</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Good Student &amp; Defensive Driving</td>
                    <td className="px-4 py-3 text-gray-700">Full-time student (3.0+ GPA) or approved OK safety course</td>
                    <td className="px-4 py-3 text-gray-600">Report card / transcript or course completion certificate</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Telematics / Low Mileage</td>
                    <td className="px-4 py-3 text-gray-700">Enroll in carrier mobile app or drive under ~7,500 miles/yr</td>
                    <td className="px-4 py-3 text-gray-600">App enrollment &amp; odometer reading</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Discount availability and percentages vary by carrier and individual underwriting. {oklahomaCompliance.disclosures.notAllCarriers}
            </p>
          </div>

          {/* Table 6: Deductible Trade-Off Guide */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              6. Comprehensive &amp; Collision Deductible Comparison Guide
            </h3>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Deductible Option</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Premium Level</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Out-of-Pocket at Claim</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Best Fit For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">$250 Deductible</td>
                    <td className="px-4 py-3 text-gray-700">Highest monthly cost</td>
                    <td className="px-4 py-3 text-gray-700">$250 per covered claim</td>
                    <td className="px-4 py-3 text-gray-600">Drivers prioritizing minimal repair outlay (often on comp/glass)</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">$500 Deductible</td>
                    <td className="px-4 py-3 text-gray-700">Balanced / Most common</td>
                    <td className="px-4 py-3 text-gray-700">$500 per covered claim</td>
                    <td className="px-4 py-3 text-gray-600">Most financed Tulsa vehicles meeting lender max-deductible caps</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">$1,000 Deductible</td>
                    <td className="px-4 py-3 text-gray-700">Lower monthly cost</td>
                    <td className="px-4 py-3 text-gray-700">$1,000 per covered claim</td>
                    <td className="px-4 py-3 text-gray-600">Drivers with an emergency fund seeking lower recurring premiums</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Split ($500 Comp / $1,000 Coll)</td>
                    <td className="px-4 py-3 text-gray-700">Optimized for Oklahoma</td>
                    <td className="px-4 py-3 text-gray-700">$500 hail/glass; $1,000 crash</td>
                    <td className="px-4 py-3 text-gray-600">Oklahoma drivers protecting against frequent spring hail while keeping collision affordable</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Full Categorized Visible SSR FAQ Sections */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {faqCategories.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
              <div className="mb-6 pb-3 border-b-2 border-blue-600">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {category.category}
                </h2>
                <p className="text-gray-600 mt-1">{category.summary}</p>
              </div>
              <div className="space-y-5">
                {category.faqs.map((faq) => (
                  <article
                    key={faq.question}
                    className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-2.5">
                      {faq.question}
                    </h3>
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}

          {/* Official Regulatory Resources */}
          <div className="bg-white rounded-xl border border-blue-200 p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Official Oklahoma Car Insurance Verification &amp; Consumer Resources
            </h2>
            <p className="text-gray-600 mb-4">
              Every answer on this page is aligned with current guidance from official Oklahoma and national insurance authorities:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <li>
                <a
                  href={authoritativeSources.oid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline font-medium"
                >
                  Oklahoma Insurance Department (oid.ok.gov)
                </a>{' '}
                – Verify agency license #{agencyConfig.oklahomaLicenseNumber}
              </li>
              <li>
                <a
                  href={authoritativeSources.uvedok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline font-medium"
                >
                  Oklahoma UVED Program (uvedok.org)
                </a>{' '}
                – Uninsured vehicle notice resolution
              </li>
              <li>
                <a
                  href={authoritativeSources.serviceOklahoma.vehicles.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline font-medium"
                >
                  Service Oklahoma Auto &amp; Vehicle Services
                </a>{' '}
                – Titles, tags, Affidavits of Non-Use &amp; SR-22 reinstatements
              </li>
              <li>
                <a
                  href={authoritativeSources.naic.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline font-medium"
                >
                  NAIC Consumer Insurance Guides (naic.org)
                </a>{' '}
                – National consumer auto education
              </li>
            </ul>
          </div>

          {/* Primary Quote CTA */}
          <div className="bg-blue-900 text-white rounded-2xl p-8 md:p-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Still Have a Question About Your Specific Oklahoma Rate?
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto mb-6">
              Compare live quotes from {carrierCount} carriers online in minutes, or call our licensed Tulsa office at {agencyConfig.phone} (Monday–Friday, 9 AM – 5 PM).
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-block bg-white text-blue-900 px-8 py-3.5 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                Compare {carrierCount} Carriers Online
              </Link>
              <Link
                href="/contact"
                className="inline-block bg-blue-700 text-white border border-blue-400 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                Carrier Phone Directory &amp; Office Info
              </Link>
            </div>
            <p className="text-xs text-blue-200 mt-5">
              {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}
            </p>
          </div>
        </div>
      </section>

      {/* Hub-and-Spoke Internal Links */}
      <CoveragePillarLinks currentHref="/faq" />
      <TulsaCityHubLinks variant="compact" />
    </div>
  );
}
