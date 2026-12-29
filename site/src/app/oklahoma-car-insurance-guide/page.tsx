import { Metadata } from 'next';
import Link from 'next/link';
import AuthorByline from '@/components/AuthorByline';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import JsonLd from '@/components/JsonLd';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import {
  agencyConfig,
  authoritativeSources,
  carrierCount,
  oklahomaCompliance,
} from '@/lib/config';
import {
  buildArticleNode,
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildImageNode,
  buildWebPageNode,
  OKLAHOMA_STATE_WIKIDATA,
  SITE_URL,
} from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

const PAGE_PATH = '/oklahoma-car-insurance-guide';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PUBLISHED_DATE = '2026-01-01';
const UPDATED_DATE = '2026-12-29';

export const metadata: Metadata = buildMetadata({
  title: 'Oklahoma Car Insurance Guide (2026) | Laws, 25/50/25 & Rates',
  description:
    'Definitive 2026 Oklahoma car insurance guide: 47 O.S. § 7-601 (25/50/25) minimums, 36 O.S. § 3636 UM/UIM rules, OKIVS/UVED penalties, coverage tables & 12 FAQs.',
  path: PAGE_PATH,
  keywords: [
    'Oklahoma car insurance guide 2026',
    'Oklahoma auto insurance laws',
    '47 O.S. 7-601 minimum liability',
    '36 O.S. 3636 uninsured motorist Oklahoma',
    'Oklahoma 25/50/25 car insurance',
    'OKIVS UVED Oklahoma penalties',
    'cheap car insurance Oklahoma',
  ],
  ogType: 'article',
  publishedTime: `${PUBLISHED_DATE}T09:00:00-06:00`,
  modifiedTime: `${UPDATED_DATE}T09:00:00-06:00`,
});

const limitTiersTable = [
  {
    tier: 'Oklahoma State Minimum (25/50/25)',
    biPerson: '$25,000',
    biAccident: '$50,000',
    propertyDamage: '$25,000',
    statuteNote: 'Meets 47 O.S. § 7-601 legal floor',
    bestFor: 'Paid-off older vehicles & strict minimum budget compliance',
  },
  {
    tier: 'Mid-Tier Protection (50/100/50)',
    biPerson: '$50,000',
    biAccident: '$100,000',
    propertyDamage: '$50,000',
    statuteNote: 'Doubles statutory floor; stronger SUV/truck repair buffer',
    bestFor: 'Daily Tulsa/OKC highway commuters & moderate savings protection',
  },
  {
    tier: 'Recommended Asset Protection (100/300/100)',
    biPerson: '$100,000',
    biAccident: '$300,000',
    propertyDamage: '$100,000',
    statuteNote: 'Exceeds most single-crash medical & multi-vehicle repair totals',
    bestFor: 'Homeowners, families, newer vehicles & umbrella eligibility',
  },
];

const coverageTypesTable = [
  {
    coverage: 'Bodily Injury & Property Damage Liability',
    href: '/coverage/liability',
    status: 'Required by Law (47 O.S. § 7-601)',
    paysFor: 'Injuries and vehicle/property damage you cause to others when at fault',
    oklahomaNote: 'Minimum 25/50/25; never pays to repair your own vehicle.',
  },
  {
    coverage: 'Uninsured / Underinsured Motorist (UM/UIM)',
    href: '/coverage/uninsured-motorist',
    status: 'Mandatory Offer (36 O.S. § 3636)',
    paysFor: 'Your bodily injuries from an uninsured, underinsured, or hit-and-run driver',
    oklahomaNote: 'Must be rejected in writing on a statutory form to waive.',
  },
  {
    coverage: 'Collision Coverage',
    href: '/coverage/full-coverage',
    status: 'Optional (Required by Lenders)',
    paysFor: 'Damage to your own vehicle from hitting another car, barrier, or rollover',
    oklahomaNote: 'Common deductibles are $500 or $1,000; applies regardless of fault.',
  },
  {
    coverage: 'Comprehensive Coverage (Other-Than-Collision)',
    href: '/coverage/full-coverage',
    status: 'Optional (Required by Lenders)',
    paysFor: 'Hail, tornadoes, wind, flooding, theft, vandalism, glass & deer strikes',
    oklahomaNote: 'Critical in Oklahoma due to March–June Southern Plains hailstorms.',
  },
  {
    coverage: 'Medical Payments (MedPay)',
    href: '/coverage',
    status: 'Optional',
    paysFor: 'Immediate medical & funeral expenses for you and passengers regardless of fault',
    oklahomaNote: 'Helps bridge high health-insurance deductibles after a crash.',
  },
  {
    coverage: 'SR-22 Financial Responsibility Certificate',
    href: '/coverage/sr22',
    status: 'Court / Service OK Mandated',
    paysFor: 'Electronic proof of active 25/50/25 liability filed with Service Oklahoma',
    oklahomaNote: 'Typically required 3 continuous years after DUI, lapse, or suspension.',
  },
  {
    coverage: 'Non-Owner Liability Insurance',
    href: '/coverage/non-owner',
    status: 'Optional / SR-22 Compliant',
    paysFor: 'Secondary liability coverage when driving borrowed or rented vehicles',
    oklahomaNote: 'Maintains continuous insurance history and satisfies non-owner SR-22 orders.',
  },
];

const penaltyScheduleTable = [
  {
    violation: 'Traffic Stop Without Valid Proof of Insurance',
    authority: '47 O.S. § 7-606',
    consequence: 'Misdemeanor fine up to $250 plus court costs, possible up to 30 days jail',
    resolution: 'Present active policy covering violation date or pay fines & reinstate with Service Oklahoma.',
  },
  {
    violation: 'UVED License Plate Camera Flag (No OKIVS Match)',
    authority: '47 O.S. § 7-606.1',
    consequence: 'Mailed Notice to Respond; potential misdemeanor prosecution if ignored',
    resolution: 'Submit proof of active coverage or complete UVED diversion at resolve.autonotice.com.',
  },
  {
    violation: 'Driver License & Vehicle Registration Suspension',
    authority: '47 O.S. § 7-605 / § 7-606',
    consequence: 'Driving privileges & tag suspended; administrative reinstatement fees required',
    resolution: 'Purchase active Oklahoma 25/50/25 policy, pay Service Oklahoma fees & file SR-22 if ordered.',
  },
  {
    violation: 'Roadside Vehicle Impoundment / Tow',
    authority: '47 O.S. § 7-606 (A)(1)(c)',
    consequence: 'Law enforcement may impound an uninsured vehicle; daily storage & tow fees accrue',
    resolution: 'Bind immediate compliant policy and present valid Oklahoma security verification form.',
  },
  {
    violation: 'At-Fault Uninsured Crash or Repeat Offense',
    authority: '47 O.S. § 7-324 & § 7-606',
    consequence: 'Personal financial liability for damages, longer suspension & 3-year SR-22 mandate',
    resolution: 'Secure SR-22 filing through an Oklahoma carrier and maintain zero lapses for 36 months.',
  },
];

const ratingFactorsTable = [
  {
    factor: 'Garaging ZIP Code & Local Claim Frequency',
    okStatus: 'Permitted',
    impact: 'Tulsa and OKC urban corridors generally rate higher than rural Oklahoma ZIPs due to traffic & theft.',
    action: 'Compare quotes across 10 carriers—each insurer prices Tulsa ZIPs differently.',
  },
  {
    factor: 'Driving Record & Violation History (3–5 Years)',
    okStatus: 'Permitted',
    impact: 'Tickets, at-fault crashes, and DUI convictions trigger carrier surcharges.',
    action: 'Ask about Oklahoma-approved defensive driving discounts and non-standard carriers.',
  },
  {
    factor: 'Prior Insurance Continuity (Lapse History)',
    okStatus: 'Permitted',
    impact: 'Even a short lapse in coverage can place a driver into higher-cost rate tiers.',
    action: 'Keep continuous coverage active; consider non-owner liability if temporarily car-free.',
  },
  {
    factor: 'Credit-Based Insurance Score',
    okStatus: 'Permitted (Soft Pull)',
    impact: 'Carriers use credit-based scores differently to predict future claim likelihood.',
    action: 'Shopping multiple carriers uses soft checks that do not hurt your credit score.',
  },
  {
    factor: 'Vehicle Type, Safety Tech & Repair Cost',
    okStatus: 'Permitted',
    impact: 'Newer trucks/SUVs with ADAS sensors cost more for collision and hail repairs.',
    action: 'Compare $500 vs. $1,000 deductibles and check anti-theft/safety discounts.',
  },
  {
    factor: 'Multi-Policy Bundling & Telematics',
    okStatus: 'Discount Lever',
    impact: 'Bundling Oklahoma home/renters + auto or using safe-driving apps can materially reduce rates.',
    action: 'Review bundle pricing vs. standalone multi-carrier quotes side by side.',
  },
];

const faqs = [
  {
    question: 'What is the minimum car insurance required in Oklahoma?',
    answer:
      'Under Oklahoma Statute 47 O.S. § 7-601, all drivers must carry minimum liability insurance of 25/50/25: $25,000 for bodily injury per person, $50,000 for total bodily injury per accident, and $25,000 for property damage per accident. This covers injuries and damage you cause to others, not your own vehicle.',
  },
  {
    question: 'Is Oklahoma a no-fault or at-fault car insurance state?',
    answer:
      'Oklahoma is an at-fault (tort) state—not a no-fault state. The driver who causes an accident is financially responsible for resulting injuries and property damage. Under Oklahoma’s modified comparative negligence statute (23 O.S. § 13), you can recover damages if you are 50% or less at fault, reduced by your percentage of fault.',
  },
  {
    question: 'What happens if I drive without car insurance in Oklahoma?',
    answer:
      'Under 47 O.S. § 7-606, driving without valid liability insurance in Oklahoma is a misdemeanor punishable by a fine of up to $250 plus court costs, up to 30 days in jail, suspension of your driver’s license and vehicle registration, vehicle impoundment, and administrative reinstatement fees—often followed by an SR-22 requirement.',
  },
  {
    question: 'How does Oklahoma verify car insurance using OKIVS and UVED?',
    answer:
      'Oklahoma uses the Oklahoma Insurance Verification System (OKIVS, 47 O.S. § 7-600.2) to electronically track active auto policies in real time. The Uninsured Vehicle Enforcement Diversion (UVED, 47 O.S. § 7-606.1) program pairs roadside license plate recognition cameras with OKIVS to automatically mail a Notice to Respond to uninsured vehicle owners.',
  },
  {
    question: 'Is uninsured motorist coverage required in Oklahoma?',
    answer:
      'Uninsured/underinsured motorist (UM/UIM) bodily injury coverage is not strictly mandatory to buy, but under Oklahoma Statute 36 O.S. § 3636 every insurer must offer it at your liability limits and include it unless you sign an official written rejection form. Because Oklahoma has above-average uninsured motorist exposure, keeping UM/UIM is strongly recommended.',
  },
  {
    question: 'Why is car insurance so high in Oklahoma compared to some states?',
    answer:
      'Oklahoma premiums reflect severe spring hail and wind storms across the Southern Plains, elevated uninsured motorist claims, and rising repair costs for modern vehicles and pickups. Because each carrier prices hail and ZIP-code risk differently, comparing quotes across multiple Oklahoma-licensed insurers is the most effective way to avoid overpaying.',
  },
  {
    question: 'Can I pause my car insurance in Oklahoma if I am not driving my car?',
    answer:
      'Do not cancel liability coverage on a vehicle with an active Oklahoma registration, because OKIVS and UVED automatically flag registered vehicles without active liability insurance. If a vehicle is stored and not driven, ask your agent about filing a proper non-use affidavit with Service Oklahoma or carrying comprehensive-only storage coverage while keeping continuous insurance history.',
  },
  {
    question: 'When should I choose full coverage instead of liability-only in Oklahoma?',
    answer:
      'You must carry full coverage (liability plus comprehensive and collision) if your vehicle is financed or leased. Even on a paid-off vehicle, full coverage is generally worth keeping if your car’s market value is high enough that a Tulsa hailstorm, theft, or collision would be a major out-of-pocket financial hit.',
  },
  {
    question: 'What percentage of Oklahoma drivers are uninsured?',
    answer:
      'Insurance Research Council (IRC) estimates have historically ranked Oklahoma among states with higher uninsured driver rates—often cited around 13% to 14% of motorists—even with OKIVS and UVED camera enforcement. That statistic is why Oklahoma drivers frequently pair 25/50/25 or higher liability with UM/UIM protection.',
  },
  {
    question: 'What disqualifies you from standard car insurance in Oklahoma?',
    answer:
      'Drivers may be declined by preferred/standard carriers due to a recent DUI/APC, multiple at-fault crashes, suspended license, major coverage lapse, or no prior insurance history. However, Oklahoma has non-standard carriers—including several in our 10-carrier panel—that specialize in high-risk, lapse, and SR-22 policies.',
  },
  {
    question: 'How can I lower my Oklahoma car insurance rate in 2026?',
    answer:
      'Compare quotes across multiple independent carriers at renewal, bundle home or renters insurance with auto, evaluate $500 vs. $1,000 deductibles, enroll in safe-driving telematics programs, take an Oklahoma-approved defensive driving course, keep continuous coverage without lapses, and verify all eligible good student, multi-car, and paperless discounts.',
  },
  {
    question: 'How can I verify an Oklahoma car insurance agent or company license?',
    answer:
      'You can verify any Oklahoma insurance agent, agency, or carrier license directly through the Oklahoma Insurance Department (oid.ok.gov) or the NAIC State Based Systems (SBS) lookup tool. Cheapest Car Insurance LLC operates under Oklahoma Insurance Department License #3003308992.',
  },
];

export default function OklahomaCarInsuranceGuide() {
  const imageNode = buildImageNode({
    pageUrl: PAGE_URL,
    src: '/og-home.jpg',
    width: 1200,
    height: 630,
    caption: '2026 Oklahoma Car Insurance Statutory and Consumer Authority Guide',
  });

  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      name: 'Oklahoma Car Insurance Guide 2026: Statutes, Minimums, Penalties & Rates',
      description:
        'Definitive 2026 Oklahoma auto insurance statutory and consumer authority guide covering 47 O.S. § 7-601, 47 O.S. § 7-606, 36 O.S. § 3636, OKIVS/UVED enforcement, coverage tiers, and 12 live PAA answers.',
      hasBreadcrumb: true,
      primaryImageId: imageNode['@id'],
      datePublished: PUBLISHED_DATE,
      dateModified: UPDATED_DATE,
      reviewedByFounder: true,
      speakableSelectors: ['#direct-answer', '#statutory-summary', '#key-takeaways'],
      mainEntity: { '@id': `${PAGE_URL}#article` },
    }),
    imageNode,
    buildArticleNode({
      pageUrl: PAGE_URL,
      type: 'Article',
      headline: 'Oklahoma Car Insurance Guide 2026: Laws, 25/50/25 Minimums, UVED & Savings',
      description:
        'Complete 2026 Oklahoma auto insurance guide citing 47 O.S. § 7-601, 47 O.S. § 7-606, 36 O.S. § 3636, OKIVS/UVED verification rules, coverage comparison tables, and cost-saving strategies.',
      imageId: imageNode['@id'],
      datePublished: PUBLISHED_DATE,
      dateModified: UPDATED_DATE,
      wordCount: 2450,
      articleSection: [
        'Oklahoma Insurance Laws',
        '25/50/25 Minimum Liability',
        'Uninsured Motorist Coverage',
        'OKIVS & UVED Enforcement',
        'Auto Insurance Savings',
      ],
      keywords: [
        'Oklahoma car insurance',
        '47 O.S. § 7-601',
        '47 O.S. § 7-606',
        '36 O.S. § 3636',
        'OKIVS',
        'UVED Oklahoma',
        '25/50/25 liability Oklahoma',
      ],
      about: [
        { '@type': 'Thing', name: 'Auto Insurance' },
        { '@type': 'Thing', name: 'Oklahoma Compulsory Insurance Law (47 O.S. § 7-601)' },
        { '@type': 'Place', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA },
      ],
      mentions: [
        {
          '@type': 'Organization',
          name: 'Oklahoma Insurance Department',
          sameAs: 'https://www.oid.ok.gov/',
        },
        {
          '@type': 'Organization',
          name: 'Oklahoma Uninsured Vehicle Enforcement Diversion Program',
          sameAs: 'https://www.uvedok.org/',
        },
      ],
      speakableSelectors: ['#direct-answer', '#statutory-summary', '#key-takeaways'],
    }),
    buildBreadcrumbNode(PAGE_PATH, [
      { name: 'Home', path: '/' },
      { name: 'Oklahoma Car Insurance Guide', path: PAGE_PATH },
    ]),
    buildFaqNode(PAGE_PATH, faqs),
  ]);

  return (
    <>
      <JsonLd id="schema-page" data={graph} />

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-800 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-blue-200">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white font-medium" aria-current="page">
                  Oklahoma Car Insurance Guide
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <span className="inline-block bg-blue-800/80 border border-blue-500/40 text-blue-100 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                2026 Statutory &amp; Consumer Authority Guide &middot; OID #{agencyConfig.oklahomaLicenseNumber}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Oklahoma Car Insurance Guide 2026: Laws, 25/50/25 Minimums &amp; How to Save
              </h1>

              {/* 52-word Citation-Ready Direct Answer */}
              <div
                id="direct-answer"
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 mb-6"
              >
                <p className="text-base sm:text-lg text-blue-50 leading-relaxed">
                  Oklahoma law (<strong className="text-white">47 O.S. § 7-601</strong>) requires every driver to carry
                  at least <strong className="text-white">25/50/25 liability car insurance</strong> ($25,000 bodily
                  injury per person, $50,000 per accident, $25,000 property damage). Oklahoma is an at-fault state
                  enforced continuously through <strong className="text-white">OKIVS</strong> and{' '}
                  <strong className="text-white">UVED</strong> plate-reader cameras, with mandatory uninsured motorist
                  offers under <strong className="text-white">36 O.S. § 3636</strong>.
                </p>
              </div>

              <AuthorByline
                publishedDate={PUBLISHED_DATE}
                updatedDate={UPDATED_DATE}
                showFactCheck={true}
                showReviewedBy={true}
                darkMode={true}
              />
            </div>
          </div>
        </section>

        {/* Key Takeaways + Jump TOC */}
        <section className="py-8 bg-gray-50 border-b border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-6">
            <div id="key-takeaways" className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="text-base font-bold text-gray-900 mb-3">
                2026 Key Takeaways for Oklahoma Drivers
              </h2>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <strong>Compulsory 25/50/25 Floor (47 O.S. § 7-601):</strong> Liability pays for injuries and property
                  damage you cause to others—never your own vehicle repairs.
                </li>
                <li>
                  <strong>Real-Time Enforcement (47 O.S. § 7-606 &amp; § 7-606.1):</strong> Driving uninsured risks up
                  to $250 in statutory fines plus court costs, tag/license suspension, vehicle impoundment, and UVED
                  camera notices.
                </li>
                <li>
                  <strong>Uninsured Motorist Protection (36 O.S. § 3636):</strong> Carriers must include UM/UIM unless
                  you sign a statutory written rejection—keep it to guard against Oklahoma&apos;s uninsured driver risk.
                </li>
                <li>
                  <strong>Compare Independently:</strong> Shopping across all {carrierCount} Oklahoma carriers we
                  represent prevents overpaying for ZIP-code or hail-season surcharges.
                </li>
              </ul>
            </div>

            <nav aria-label="Guide Table of Contents" className="bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="text-base font-bold text-gray-900 mb-3">In This Guide</h2>
              <ol className="space-y-2 text-sm">
                <li>
                  <a href="#requirements" className="text-blue-700 hover:underline">
                    1. Statutory 25/50/25 Requirements
                  </a>
                </li>
                <li>
                  <a href="#coverage-types" className="text-blue-700 hover:underline">
                    2. Coverage Types &amp; 36 O.S. § 3636 UM
                  </a>
                </li>
                <li>
                  <a href="#penalties" className="text-blue-700 hover:underline">
                    3. OKIVS, UVED &amp; 47 O.S. § 7-606 Penalties
                  </a>
                </li>
                <li>
                  <a href="#costs" className="text-blue-700 hover:underline">
                    4. What Drives Oklahoma Rates
                  </a>
                </li>
                <li>
                  <a href="#save-money" className="text-blue-700 hover:underline">
                    5. How to Lower Your Premium
                  </a>
                </li>
                <li>
                  <a href="#resources" className="text-blue-700 hover:underline">
                    6. Official Oklahoma Regulators
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="text-blue-700 hover:underline">
                    7. 12 Oklahoma Auto Insurance FAQs
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Main Article Content */}
        <article className="py-14">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Section 1: Statutory Requirements */}
            <section id="requirements" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                1. Oklahoma Car Insurance Requirements (47 O.S. § 7-601)
              </h2>

              <div
                id="statutory-summary"
                className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-5 mb-6"
              >
                <p className="text-gray-800 leading-relaxed">
                  <strong>Quick Statutory Answer:</strong> Under Oklahoma&apos;s Compulsory Insurance Law (
                  <strong>47 O.S. § 7-601</strong>), every registered motor vehicle operated on public roads must
                  maintain continuous liability coverage of at least{' '}
                  <strong>
                    ${oklahomaCompliance.minimumCoverage.bodilyInjuryPerPerson.toLocaleString()}/$
                    {oklahomaCompliance.minimumCoverage.bodilyInjuryPerAccident.toLocaleString()}/$
                    {oklahomaCompliance.minimumCoverage.propertyDamage.toLocaleString()}
                  </strong>{' '}
                  and carry valid paper or electronic proof of security verification at all times.
                </p>
              </div>

              <p className="text-gray-700 leading-relaxed mb-6">
                Oklahoma operates under an <strong>at-fault (tort) system</strong> paired with a{' '}
                <strong>modified comparative negligence rule (23 O.S. § 13)</strong>. If you cause a crash in Tulsa,
                Broken Arrow, Oklahoma City, or anywhere across Oklahoma&apos;s 77 counties, your liability policy pays
                the other party&apos;s covered medical expenses and vehicle repairs up to your chosen limits. Any costs
                above your policy cap become your personal financial responsibility.
              </p>

              {/* Table 1: Minimum vs Recommended Tiers */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-6">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <caption className="sr-only">
                    Oklahoma 25/50/25 Statutory Minimum Auto Liability Limits vs Recommended Coverage Tiers
                  </caption>
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Coverage Tier</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">BI / Person</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">BI / Accident</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Property Damage</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Statutory / Risk Note</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Best Fit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {limitTiersTable.map((row) => (
                      <tr key={row.tier} className="hover:bg-blue-50/40">
                        <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                          {row.tier}
                        </th>
                        <td className="px-4 py-3 font-semibold text-gray-900">{row.biPerson}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{row.biAccident}</td>
                        <td className="px-4 py-3 font-semibold text-gray-900">{row.propertyDamage}</td>
                        <td className="px-4 py-3 text-gray-700">{row.statuteNote}</td>
                        <td className="px-4 py-3 text-gray-700">{row.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-sm text-gray-600">
                Want to explore state-minimum pricing in detail? Read our dedicated{' '}
                <Link href="/coverage/liability" className="text-blue-700 font-medium hover:underline">
                  Oklahoma 25/50/25 Liability Car Insurance Guide
                </Link>{' '}
                or browse our{' '}
                <Link href="/tulsa-car-insurance-data" className="text-blue-700 font-medium hover:underline">
                  2026 Tulsa &amp; Oklahoma Auto Insurance Data Hub
                </Link>
                .
              </p>
            </section>

            {/* Section 2: Coverage Types & 36 O.S. § 3636 */}
            <section id="coverage-types" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                2. Types of Auto Insurance Coverage in Oklahoma &amp; 36 O.S. § 3636 Rules
              </h2>

              <div className="bg-slate-50 border-l-4 border-slate-700 rounded-r-xl p-5 mb-6">
                <p className="text-gray-800 leading-relaxed">
                  <strong>Oklahoma UM/UIM Rule (36 O.S. § 3636):</strong> Every Oklahoma auto insurer must offer
                  uninsured and underinsured motorist bodily injury coverage equal to your liability limits. You may
                  only decline UM/UIM by signing Oklahoma&apos;s statutory written rejection form—otherwise the
                  coverage is automatically included to protect you from uninsured and hit-and-run drivers.
                </p>
              </div>

              {/* Table 2: Coverage Types */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-6">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <caption className="sr-only">
                    Oklahoma Auto Insurance Coverage Types, Legal Requirements and Local Protection Notes
                  </caption>
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Coverage Type</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Oklahoma Legal Status</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">What It Covers</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Oklahoma-Specific Guidance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {coverageTypesTable.map((row) => (
                      <tr key={row.coverage} className="hover:bg-blue-50/40">
                        <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                          <Link href={row.href} className="text-blue-700 hover:underline">
                            {row.coverage}
                          </Link>
                        </th>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="inline-block bg-blue-50 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                            {row.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-700">{row.paysFor}</td>
                        <td className="px-4 py-3 text-gray-700">{row.oklahomaNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Oklahoma Hail &amp; Storm Protection</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Liability and collision coverage do <strong>not</strong> pay for hail dents, shattered windshields
                    from storms, flash flooding, or fallen tree limbs. Only{' '}
                    <Link href="/coverage/full-coverage" className="text-blue-700 font-medium hover:underline">
                      comprehensive coverage
                    </Link>{' '}
                    protects your vehicle during Tulsa&apos;s March–June severe weather season.
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                  <h3 className="font-bold text-gray-900 mb-2">Financed &amp; Leased Vehicles</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    Oklahoma auto lenders and leasing companies require both collision and comprehensive coverage—often
                    with maximum deductibles of $500 or $1,000—until the loan is paid off. Consider gap coverage if
                    your loan balance exceeds the vehicle&apos;s actual cash value.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 3: OKIVS, UVED & Penalties */}
            <section id="penalties" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                3. Penalties for Driving Uninsured, OKIVS &amp; UVED Enforcement (47 O.S. § 7-606)
              </h2>

              <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-5 mb-6">
                <p className="text-amber-950 leading-relaxed">
                  <strong>How Oklahoma Enforces Coverage Electronically:</strong> Insurers report active policies to
                  the <strong>Oklahoma Insurance Verification System (OKIVS, 47 O.S. § 7-600.2)</strong>. Under{' '}
                  <strong>47 O.S. § 7-606.1</strong>, the{' '}
                  <a
                    href={authoritativeSources.uvedok.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-900 underline font-semibold"
                  >
                    Uninsured Vehicle Enforcement Diversion (UVED) Program
                  </a>{' '}
                  uses automated license plate recognition cameras statewide to scan plates against OKIVS and issue
                  official Notices to Respond.
                </p>
              </div>

              {/* Table 3: Penalties Schedule */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-6">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <caption className="sr-only">
                    Oklahoma Uninsured Driving Penalties, OKIVS and UVED Enforcement Schedule under 47 O.S. 7-606
                  </caption>
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Enforcement Event</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Statute</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Legal &amp; Financial Consequence</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">How to Resolve</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {penaltyScheduleTable.map((row) => (
                      <tr key={row.violation} className="hover:bg-amber-50/40">
                        <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                          {row.violation}
                        </th>
                        <td className="px-4 py-3 whitespace-nowrap font-mono text-xs text-blue-800">
                          {row.authority}
                        </td>
                        <td className="px-4 py-3 text-gray-700">{row.consequence}</td>
                        <td className="px-4 py-3 text-gray-700">{row.resolution}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed">
                Received a UVED Notice to Respond? You can verify status directly at{' '}
                <a
                  href={authoritativeSources.uvedok.resolveNotice}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 font-medium hover:underline"
                >
                  resolve.autonotice.com
                </a>{' '}
                or call UVED at {authoritativeSources.uvedok.phone}. If you need fast same-day proof of insurance or
                an{' '}
                <Link href="/coverage/sr22" className="text-blue-700 font-medium hover:underline">
                  electronic Oklahoma SR-22 filing
                </Link>
                , our licensed Tulsa agents can bind coverage across {carrierCount} carriers.
              </p>
            </section>

            {/* Section 4: Costs & Rating Factors */}
            <section id="costs" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                4. What Determines Car Insurance Rates in Oklahoma?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                There is no single fixed car insurance price in Oklahoma. Every insurer submits proprietary actuarial
                rate filings to the Oklahoma Insurance Department, meaning the same driver in Tulsa or Oklahoma City
                can receive dramatically different quotes across carriers.
              </p>

              {/* Table 4: Rating Factors */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-6">
                <table className="min-w-full divide-y divide-gray-200 text-sm">
                  <caption className="sr-only">
                    Oklahoma Auto Insurance Rating Factors Permitted by State Regulation
                  </caption>
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Rating Factor</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Oklahoma Status</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">How It Affects Your Rate</th>
                      <th scope="col" className="px-4 py-3 text-left font-semibold">Smart Consumer Move</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {ratingFactorsTable.map((row) => (
                      <tr key={row.factor} className="hover:bg-blue-50/40">
                        <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                          {row.factor}
                        </th>
                        <td className="px-4 py-3 whitespace-nowrap text-xs font-semibold text-blue-800">
                          {row.okStatus}
                        </td>
                        <td className="px-4 py-3 text-gray-700">{row.impact}</td>
                        <td className="px-4 py-3 text-gray-700">{row.action}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 5: How to Save Money */}
            <section id="save-money" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                5. Six Proven Ways to Save on Oklahoma Car Insurance in 2026
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                {[
                  {
                    step: '1. Compare Across Multiple Carriers',
                    body: `Never rely on one captive quote. An independent Oklahoma agency lets you compare Progressive, GEICO, Mercury, Safeco, Equity, Bristol West, National General, Harbor, Falcon, and Assurance America in one pass.`,
                  },
                  {
                    step: '2. Bundle Home or Renters With Auto',
                    body: 'Combining Oklahoma homeowners or renters coverage with personal auto often unlocks multi-policy discounts across both policies while simplifying renewal management.',
                  },
                  {
                    step: '3. Calibrate Your Deductibles',
                    body: 'Raising collision and comprehensive deductibles from $250 or $500 to $1,000 can reduce full-coverage premiums—just confirm you can cover the deductible after a hailstorm or crash.',
                  },
                  {
                    step: '4. Prevent Coverage Lapses',
                    body: 'Continuous insurance history is one of the strongest pricing signals in Oklahoma. Even a 1-day gap can forfeit prior-insurance discounts and trigger OKIVS/UVED flags.',
                  },
                  {
                    step: '5. Leverage Telematics & Defensive Driving',
                    body: 'Usage-based programs (like Progressive Snapshot) and Oklahoma-approved defensive driving courses reward low-mileage and low-risk driving habits.',
                  },
                  {
                    step: '6. Audit Discounts Every 6–12 Months',
                    body: 'Verify good student, multi-car, paid-in-full, AutoPay, paperless, homeowner, and vehicle safety-feature discounts every time your policy renews or life changes occur.',
                  },
                ].map((tip) => (
                  <div key={tip.step} className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                    <h3 className="font-bold text-gray-900 mb-2">{tip.step}</h3>
                    <p className="text-sm text-gray-700 leading-relaxed">{tip.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 6: Official Oklahoma Regulatory Resources */}
            <section id="resources" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                6. Official Oklahoma Insurance &amp; Motor Vehicle Resources
              </h2>
              <p className="text-gray-700 mb-6">
                Verify agent licenses, resolve UVED notices, or check official Oklahoma statutes through these
                authoritative government and regulatory portals:
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href={authoritativeSources.oid.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 bg-gray-50 rounded-xl hover:bg-blue-50/50 border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <span className="font-semibold text-blue-700">{authoritativeSources.oid.name}</span>
                  <p className="text-sm text-gray-600 mt-1">
                    Official state insurance regulator: verify Oklahoma agent licenses, read consumer alerts, and file
                    formal carrier inquiries.
                  </p>
                </a>
                <a
                  href={authoritativeSources.uvedok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 bg-gray-50 rounded-xl hover:bg-blue-50/50 border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <span className="font-semibold text-blue-700">{authoritativeSources.uvedok.name}</span>
                  <p className="text-sm text-gray-600 mt-1">
                    Official UVED portal for checking Notice to Respond letters, submitting OKIVS proof, or enrolling
                    in diversion.
                  </p>
                </a>
                <a
                  href={authoritativeSources.serviceOklahoma.vehicles.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 bg-gray-50 rounded-xl hover:bg-blue-50/50 border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <span className="font-semibold text-blue-700">Service Oklahoma — Vehicles &amp; Licensing</span>
                  <p className="text-sm text-gray-600 mt-1">
                    Driver license reinstatement, SR-22 compliance confirmation, titles, tags, and registration.
                  </p>
                </a>
                <a
                  href={authoritativeSources.naic.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-5 bg-gray-50 rounded-xl hover:bg-blue-50/50 border border-gray-200 hover:border-blue-300 transition-colors"
                >
                  <span className="font-semibold text-blue-700">{authoritativeSources.naic.name}</span>
                  <p className="text-sm text-gray-600 mt-1">
                    National consumer guides, insurer complaint index lookup, and State Based Systems (SBS) license
                    verification.
                  </p>
                </a>
              </div>
            </section>

            {/* Section 7: 12 Visible SSR PAA FAQs */}
            <section id="faqs" className="scroll-mt-24">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                7. Frequently Asked Questions About Oklahoma Car Insurance
              </h2>
              <p className="text-gray-600 mb-6">
                Straightforward, statute-backed answers to the top questions Oklahoma drivers search in 2026.
              </p>
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx < 3}
                    className="group bg-white rounded-xl border border-gray-200 p-5 open:border-blue-300 open:bg-blue-50/20"
                  >
                    <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-gray-900">
                      <span>{faq.question}</span>
                      <span className="text-blue-600 text-lg font-bold group-open:rotate-45 transition-transform">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-gray-700 leading-relaxed">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-2xl p-8 sm:p-10 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">
                Ready to Compare Oklahoma Car Insurance Rates Across {carrierCount} Carriers?
              </h2>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Compare 25/50/25 liability, full coverage with hail protection, UM/UIM, and SR-22 quotes with a
                licensed Oklahoma independent agency (OID #{agencyConfig.oklahomaLicenseNumber})—zero obligation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                >
                  Get Free Quotes
                </Link>
                <Link
                  href="/progressive-car-insurance"
                  className="inline-block bg-blue-800 text-white border border-blue-400/50 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Compare Progressive Tulsa
                </Link>
                <a
                  href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
                  className="inline-block bg-transparent text-white border border-white/60 px-8 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  Call {agencyConfig.phone}
                </a>
              </div>
            </section>

            {/* Author Box & Compliance */}
            <div>
              <AuthorByline
                variant="full"
                publishedDate={PUBLISHED_DATE}
                updatedDate={UPDATED_DATE}
                showFactCheck={true}
                showReviewedBy={true}
              />
              <div className="mt-6 text-xs text-gray-500 space-y-2 leading-relaxed">
                <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
                <p>
                  This guide is provided for consumer education and statutory reference only and does not constitute
                  legal advice. Verify current statutes and regulatory bulletins with the{' '}
                  <a
                    href={oklahomaCompliance.regulatoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-700 hover:underline"
                  >
                    Oklahoma Insurance Department
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Sitewide Hub Links */}
        <CoveragePillarLinks currentHref={PAGE_PATH} variant="grid" />
        <TulsaCityHubLinks variant="grid" />
      </div>
    </>
  );
}
