import { Metadata } from 'next';
import Link from 'next/link';
import AuthorByline from '@/components/AuthorByline';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import JsonLd from '@/components/JsonLd';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import {
  agencyConfig,
  carrierCount,
  oklahomaCompliance,
} from '@/lib/config';
import {
  buildBreadcrumbNode,
  buildCityAreaServed,
  buildFaqNode,
  buildGraph,
  buildImageNode,
  buildServiceNode,
  buildWebPageNode,
  SITE_URL,
} from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

const PAGE_PATH = '/progressive-car-insurance';
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
const PUBLISHED_DATE = '2026-01-01';
const UPDATED_DATE = '2026-12-29';

export const metadata: Metadata = buildMetadata({
  title: 'Progressive Car Insurance Tulsa, OK (2026) | Local Quotes',
  description:
    'Get Progressive car insurance in Tulsa, OK through a licensed local independent agency. Compare Progressive Snapshot, SR-22 & full coverage vs 9 other OK carriers.',
  path: PAGE_PATH,
  keywords: [
    'Progressive Tulsa OK',
    'Progressive car insurance Tulsa',
    'Progressive auto insurance Tulsa Oklahoma',
    'Progressive insurance agent Tulsa',
    'Progressive SR-22 Oklahoma',
    'Progressive Snapshot Oklahoma',
    'Progressive vs GEICO Tulsa',
  ],
  ogType: 'website',
});

const localVsDirectTable = [
  {
    feature: 'Carriers Compared in One Quote',
    localAgency: `Progressive + ${carrierCount - 1} other Oklahoma carriers side by side`,
    directOnline: 'Progressive rates only (single-carrier checkout)',
  },
  {
    feature: 'Policy Pricing & Agency Commission',
    localAgency: 'Same state-filed Progressive independent rate; carrier pays agency commission at no extra fee to you',
    directOnline: 'Progressive direct-channel rate; no local independent agent advocacy',
  },
  {
    feature: 'Tulsa Local Coverage Advice',
    localAgency: 'Licensed Oklahoma agent (#3003308992) advises on Tulsa hail deductibles, 36 O.S. § 3636 UM/UIM & ZIP tiers',
    directOnline: 'Self-service online forms or national call center',
  },
  {
    feature: 'Renewal Rate-Increase Protection',
    localAgency: 'We re-shop your renewal across all 10 carriers if Progressive raises rates in your Tulsa ZIP',
    directOnline: 'You must start over manually with other insurers if your renewal jumps',
  },
  {
    feature: 'Oklahoma SR-22 & UVED Proof Support',
    localAgency: 'Hands-on electronic SR-22 filing confirmation & OKIVS verification troubleshooting',
    directOnline: 'Self-managed online portal or call queue',
  },
  {
    feature: 'Home & Auto Bundling Flexibility',
    localAgency: 'Compare Progressive Home + Auto bundles against Safeco, Mercury & standalone options',
    directOnline: 'Limited to Progressive’s direct partner network',
  },
];

const progressiveOptionsTable = [
  {
    option: 'Oklahoma 25/50/25 Liability',
    availability: 'Standard Statewide',
    details: 'Meets 47 O.S. § 7-601 minimums ($25K/$50K/$25K) with higher 50/100/50 and 100/300/100 tiers available.',
    bestFor: 'Paid-off vehicles & budget-focused Tulsa drivers',
  },
  {
    option: 'Full Coverage (Collision + Comprehensive)',
    availability: 'Standard Statewide',
    details: 'Covers at-fault crashes plus Tulsa hail, straight-line winds, flood, theft, vandalism, glass & deer strikes.',
    bestFor: 'Financed/leased cars & newer trucks/SUVs exposed to Oklahoma storms',
  },
  {
    option: 'Uninsured / Underinsured Motorist (UM/UIM)',
    availability: 'Mandatory Offer (36 O.S. § 3636)',
    details: 'Protects you and passengers against uninsured or hit-and-run drivers unless rejected in writing.',
    bestFor: 'All Tulsa highway commuters on I-44, US-169, SH-51 & US-75',
  },
  {
    option: 'Progressive Snapshot (Telematics)',
    availability: 'Optional Enrollment',
    details: 'Mobile app or plug-in device tracks mileage, hard braking, and late-night driving to personalize renewal pricing.',
    bestFor: 'Safe, lower-mileage daytime Tulsa commuters (note: high-risk driving can raise renewal rates)',
  },
  {
    option: 'Oklahoma SR-22 Electronic Filing',
    availability: 'Available on Qualifying Policies',
    details: 'Progressive files SR-22 certificates electronically with Service Oklahoma to satisfy license reinstatement orders.',
    bestFor: 'Drivers reinstating after DUI/APC, uninsured ticket, or UVED/lapse suspension',
  },
  {
    option: 'Loyalty Perks (Small & Large Accident Forgiveness)',
    availability: 'Eligibility-Based',
    details: 'Earned benefits for qualifying continuous Progressive policyholders; availability depends on underwriting rules.',
    bestFor: 'Long-term clean-record drivers seeking surcharge protection',
  },
  {
    option: 'Home, Renters & Multi-Vehicle Bundles',
    availability: 'Available in Tulsa & OK',
    details: 'Combines personal auto with homeowners, condo, renters, motorcycle, or RV coverage for multi-policy savings.',
    bestFor: 'Tulsa County homeowners & multi-driver households',
  },
];

const progressiveDiscountsTable = [
  {
    discount: 'Multi-Policy Bundle',
    howItWorks: 'Pair Progressive auto with homeowners, renters, condo, or motorcycle insurance.',
    oklahomaNote: 'We compare Progressive’s bundle total against splitting auto and home across separate carriers.',
  },
  {
    discount: 'Multi-Car Discount',
    howItWorks: 'Insure two or more household vehicles on the same Progressive policy.',
    oklahomaNote: 'Commonly stacked by families in Tulsa, Broken Arrow, Bixby, Jenks & Owasso.',
  },
  {
    discount: 'Continuous Insurance Discount',
    howItWorks: 'Rewards drivers switching with uninterrupted prior auto coverage.',
    oklahomaNote: 'Longer lapse-free history generally unlocks stronger Progressive underwriting tiers.',
  },
  {
    discount: 'Snapshot Safe-Driving Program',
    howItWorks: 'Monitors real driving habits via smartphone app or plug-in OBD device.',
    oklahomaNote: 'Best for smooth daytime drivers; frequent hard braking or late-night trips can increase renewal cost.',
  },
  {
    discount: 'Homeowner Discount',
    howItWorks: 'Available to drivers who own a home, townhouse, or condo—even without bundling home through Progressive.',
    oklahomaNote: 'Verify homeownership status during your Tulsa quote so this discount is never missed.',
  },
  {
    discount: 'Good Student & Distant Student',
    howItWorks: 'Rewards qualifying full-time students maintaining strong grades (typically B average or higher).',
    oklahomaNote: 'Helpful for TU, ORU, OSU-Tulsa, TCC & high-school household drivers.',
  },
  {
    discount: 'Paid-in-Full, AutoPay & Paperless',
    howItWorks: 'Reduces billing fees and applies payment-method discounts for 6-month lump-sum or automatic drafts.',
    oklahomaNote: 'Even monthly AutoPay + paperless e-delivery lowers installment fees vs. manual billing.',
  },
];

const progressiveFaqs = [
  {
    question: 'Can I buy Progressive car insurance through a local agent in Tulsa, OK?',
    answer:
      'Yes. Cheapest Car Insurance Tulsa (Oklahoma Insurance Department License #3003308992) is a licensed local independent agency located at 6010 S 66th E Ave Suite C, Tulsa, OK 74145. We quote and bind Progressive personal auto policies directly alongside 9 other Oklahoma-licensed carriers so you get local service plus side-by-side pricing.',
  },
  {
    question: 'Is Progressive car insurance cheaper through a local Tulsa agent or direct online?',
    answer:
      'Buying Progressive through a local Tulsa independent agency does not add a broker surcharge—Progressive pays the agency commission directly as part of its filed Oklahoma rate structure. The major advantage of quoting locally is seeing whether Progressive actually beats GEICO, Mercury, Safeco, Equity, and Bristol West for your exact Tulsa ZIP code.',
  },
  {
    question: 'Does Progressive offer SR-22 car insurance in Tulsa and Oklahoma?',
    answer:
      'Yes. Progressive offers electronic SR-22 filings for qualifying Oklahoma drivers who need to reinstate a suspended license or prove financial responsibility to Service Oklahoma. Our Tulsa agents can compare Progressive’s SR-22 rate against Equity, Bristol West, National General, and Harbor so you see the lowest compliant total.',
  },
  {
    question: 'How does Progressive Snapshot work in Oklahoma, and can it raise my rate?',
    answer:
      'Progressive Snapshot tracks mileage, hard braking, rapid acceleration, phone use (via mobile app), and late-night driving hours. Safe, low-mileage daytime drivers can earn renewal discounts, while high-risk habits like frequent late-night driving or hard braking can result in a higher renewal rate in Oklahoma—so review your commute before enrolling.',
  },
  {
    question: 'Who is cheaper in Tulsa, OK: Progressive or GEICO?',
    answer:
      'Neither carrier is cheapest for every Tulsa driver. Progressive is frequently competitive for drivers with prior violations, SR-22 needs, multi-policy bundles, or Snapshot participation, while GEICO often prices aggressively for clean-record profiles in certain Tulsa ZIPs. Because we represent both Progressive and GEICO (plus 8 other carriers), we compare them side by side on one quote.',
  },
  {
    question: 'Does Progressive cover Oklahoma hail and storm damage on Tulsa vehicles?',
    answer:
      'Yes—when your Progressive policy includes Comprehensive (other-than-collision) coverage. Comprehensive pays for Tulsa hail dents, wind-blown debris, tornado damage, flood damage, cracked windshields, theft, and animal collisions, subject to your selected comprehensive deductible. Liability-only policies do not cover hail damage.',
  },
  {
    question: 'What are Progressive’s minimum liability limits in Oklahoma?',
    answer:
      'Progressive policies written in Oklahoma meet or exceed the state statutory minimum of 25/50/25 under 47 O.S. § 7-601 ($25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage per accident), with optional higher limits such as 50/100/50 and 100/300/100.',
  },
  {
    question: 'Can I bundle Progressive auto insurance with home or renters insurance in Tulsa?',
    answer:
      'Yes. Progressive allows Tulsa drivers to bundle auto insurance with homeowners, renters, condo, motorcycle, or RV coverage for multi-policy discounts. Our independent agents check both the Progressive bundle and split-carrier alternatives to make sure Oklahoma wind/hail roof deductibles fit your budget.',
  },
  {
    question: 'How do I compare Progressive against other Tulsa car insurance companies?',
    answer:
      'Request one free quote online or call our Tulsa office at (918) 794-6993. With one set of driver and vehicle details, our licensed Oklahoma agents run Progressive alongside GEICO, Equity Insurance, Harbor Insurance, Bristol West, National General, Mercury Insurance, Safeco, Falcon Insurance, and Assurance America.',
  },
  {
    question: 'How do I file a Progressive claim or speak with a local Tulsa Progressive agent?',
    answer:
      'For 24/7 Progressive claims reporting, policyholders can use the Progressive mobile app or Progressive’s 24-hour claims line (listed on our Oklahoma Carrier Directory at /contact). For local policy quotes, coverage changes, SR-22 filings, or renewal comparisons in Tulsa, call our office at (918) 794-6993 Monday–Friday, 9:00 AM–5:00 PM.',
  },
];

export default function ProgressiveCarInsurance() {
  const otherCarriers = agencyConfig.carriers.filter((c) => c.id !== 'progressive');

  const imageNode = buildImageNode({
    pageUrl: PAGE_URL,
    src: '/og-home.jpg',
    width: 1200,
    height: 630,
    caption: 'Compare Progressive Car Insurance in Tulsa, Oklahoma with 9 Other Carriers',
  });

  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      name: 'Progressive Car Insurance in Tulsa, OK (2026) — Local Independent Quotes & Comparison',
      description:
        'Compare Progressive car insurance in Tulsa, Oklahoma through a licensed independent agency. Local agent vs direct comparison, Snapshot, SR-22, discounts & 10 Tulsa FAQs.',
      hasBreadcrumb: true,
      primaryImageId: imageNode['@id'],
      datePublished: PUBLISHED_DATE,
      dateModified: UPDATED_DATE,
      reviewedByFounder: true,
      speakableSelectors: ['#direct-answer', '#local-vs-direct', '#key-takeaways'],
      mainEntity: { '@id': `${PAGE_URL}#service` },
    }),
    imageNode,
    buildServiceNode({
      pageUrl: PAGE_URL,
      name: 'Progressive Car Insurance Quotes & Independent Comparison in Tulsa, OK',
      serviceType: 'Progressive Auto Insurance Agency & Multi-Carrier Comparison',
      category: 'Auto Insurance',
      description:
        'Licensed Oklahoma independent agency quoting Progressive personal auto insurance (25/50/25 liability, full coverage, hail protection, Snapshot & SR-22) alongside 9 other carriers in Tulsa, OK.',
      areaServed: buildCityAreaServed('tulsa'),
    }),
    buildBreadcrumbNode(PAGE_PATH, [
      { name: 'Home', path: '/' },
      { name: 'Progressive Car Insurance Tulsa', path: PAGE_PATH },
    ]),
    buildFaqNode(PAGE_PATH, progressiveFaqs),
  ]);

  return (
    <>
      <JsonLd id="schema-page" data={graph} />

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 text-white py-16">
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
                  Progressive Car Insurance Tulsa, OK
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <span className="inline-block bg-blue-800/80 border border-blue-500/40 text-blue-100 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Local Tulsa Independent Agency &middot; OID #{agencyConfig.oklahomaLicenseNumber}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Progressive Car Insurance in Tulsa, OK: Local Quotes &amp; 10-Carrier Comparison
              </h1>

              {/* 54-word AI Overview Direct-Answer Block */}
              <div
                id="direct-answer"
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 mb-6"
              >
                <p className="text-base sm:text-lg text-blue-50 leading-relaxed">
                  Tulsa drivers can buy <strong className="text-white">Progressive car insurance</strong> through a
                  local licensed Oklahoma independent agency at{' '}
                  <strong className="text-white">{agencyConfig.address.street}, Tulsa, OK 74145</strong> with no extra
                  broker fee. Quoting through <strong className="text-white">{agencyConfig.name}</strong> lets you
                  compare Progressive 25/50/25 liability, full coverage, Snapshot, and SR-22 rates side by side against{' '}
                  <strong className="text-white">{otherCarriers.length} other Oklahoma carriers</strong>.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Link
                  href="/quote"
                  className="inline-block text-center bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-base hover:bg-blue-50 transition-colors"
                >
                  Compare Progressive + {otherCarriers.length} Carriers
                </Link>
                <a
                  href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
                  className="inline-block text-center bg-blue-800/80 text-white border border-blue-400/50 px-8 py-4 rounded-lg font-semibold text-base hover:bg-blue-800 transition-colors"
                >
                  Call Tulsa Office: {agencyConfig.phone}
                </a>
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

        {/* Quick Takeaways & Jump Navigation */}
        <section className="py-8 bg-gray-50 border-b border-gray-200">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-6">
            <div id="key-takeaways" className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="text-base font-bold text-gray-900 mb-3">
                Progressive Tulsa, OK — Quick Facts (2026)
              </h2>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <strong>Local Tulsa Support:</strong> Speak directly with a licensed Oklahoma agent at{' '}
                  {agencyConfig.phone} instead of navigating automated call trees.
                </li>
                <li>
                  <strong>Oklahoma Coverages Available:</strong> 25/50/25 liability (47 O.S. § 7-601), full coverage
                  with hail/wind comprehensive, UM/UIM (36 O.S. § 3636), Snapshot telematics &amp; electronic SR-22.
                </li>
                <li>
                  <strong>Built-In Rate Check:</strong> We quote Progressive alongside GEICO, Mercury, Safeco, Equity,
                  Bristol West, National General, Harbor, Falcon &amp; Assurance America in one pass.
                </li>
              </ul>
            </div>

            <nav aria-label="Progressive Guide Navigation" className="bg-white rounded-xl border border-gray-200 p-5">
              <h2 className="text-base font-bold text-gray-900 mb-3">On This Page</h2>
              <ol className="space-y-2 text-sm">
                <li>
                  <a href="#local-vs-direct" className="text-blue-700 hover:underline">
                    1. Local Tulsa Agent vs. Direct Online
                  </a>
                </li>
                <li>
                  <a href="#progressive-options" className="text-blue-700 hover:underline">
                    2. Coverages, Snapshot &amp; SR-22 Matrix
                  </a>
                </li>
                <li>
                  <a href="#progressive-discounts" className="text-blue-700 hover:underline">
                    3. Progressive Oklahoma Discounts
                  </a>
                </li>
                <li>
                  <a href="#compare-carriers" className="text-blue-700 hover:underline">
                    4. Progressive vs. 9 Other OK Carriers
                  </a>
                </li>
                <li>
                  <a href="#progressive-faqs" className="text-blue-700 hover:underline">
                    5. 10 Progressive Tulsa FAQs
                  </a>
                </li>
              </ol>
            </nav>
          </div>
        </section>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
          {/* Section 1: Local Independent Agent vs Direct Online */}
          <section id="local-vs-direct" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              1. Buying Progressive in Tulsa: Local Independent Agent vs. Direct Online
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Many Tulsa drivers searching for <em>Progressive Tulsa OK</em> wonder whether buying directly on
              Progressive.com is cheaper than working with a local independent Progressive agent. In Oklahoma,
              independent agencies do <strong>not</strong> tack on hidden agency fees—the carrier compensates the
              agency out of its filed rate while you gain multi-carrier comparison and local Tulsa claims guidance.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <caption className="sr-only">
                  Comparison of Buying Progressive Car Insurance Through a Local Tulsa Independent Agent vs Direct Online
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">Comparison Factor</th>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                      Local Tulsa Independent Agency ({agencyConfig.name})
                    </th>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">Progressive.com Direct Online</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {localVsDirectTable.map((row) => (
                    <tr key={row.feature} className="hover:bg-blue-50/40">
                      <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                        {row.feature}
                      </th>
                      <td className="px-4 py-3.5 text-gray-800 bg-blue-50/30 font-medium">{row.localAgency}</td>
                      <td className="px-4 py-3.5 text-gray-600">{row.directOnline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 2: Progressive Coverage, Snapshot & SR-22 Matrix */}
          <section id="progressive-options" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              2. Progressive Coverages, Snapshot &amp; SR-22 Options in Oklahoma (2026)
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Whether you need minimum Oklahoma 25/50/25 liability for an older commuter car, full coverage with
              comprehensive hail protection for a newer SUV in South Tulsa, or an electronic{' '}
              <Link href="/coverage/sr22" className="text-blue-700 font-medium hover:underline">
                Oklahoma SR-22 certificate
              </Link>
              , here is how Progressive&apos;s core auto features map to Oklahoma rules:
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <caption className="sr-only">
                  Progressive Auto Insurance Coverage Options, Snapshot Telematics and SR-22 Availability in Oklahoma
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">Progressive Option</th>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">Oklahoma Status</th>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">How It Works in Oklahoma</th>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">Best Fit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {progressiveOptionsTable.map((row) => (
                    <tr key={row.option} className="hover:bg-blue-50/40">
                      <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                        {row.option}
                      </th>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <span className="inline-block bg-blue-50 text-blue-800 text-xs font-semibold px-2.5 py-1 rounded-full">
                          {row.availability}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-gray-700">{row.details}</td>
                      <td className="px-4 py-3.5 text-gray-700">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: Progressive Discounts in Oklahoma */}
          <section id="progressive-discounts" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              3. Progressive Car Insurance Discounts for Tulsa &amp; Oklahoma Drivers
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Progressive offers multiple stackable discount categories in Oklahoma. Availability and exact savings
              percentages vary by underwriting profile and policy term—our licensed agents verify every applicable
              discount before binding.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <caption className="sr-only">
                  Progressive Auto Insurance Discounts Available to Oklahoma and Tulsa Drivers
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">Discount Program</th>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">How You Qualify</th>
                    <th scope="col" className="px-4 py-3.5 text-left font-semibold">Tulsa / Oklahoma Agent Tip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {progressiveDiscountsTable.map((row) => (
                    <tr key={row.discount} className="hover:bg-blue-50/40">
                      <th scope="row" className="px-4 py-3.5 text-left font-semibold text-gray-900">
                        {row.discount}
                      </th>
                      <td className="px-4 py-3.5 text-gray-700">{row.howItWorks}</td>
                      <td className="px-4 py-3.5 text-gray-700">{row.oklahomaNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 4: Compare Progressive with 9 Other Contracted Carriers */}
          <section id="compare-carriers" className="scroll-mt-24">
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-blue-950 mb-3">
                4. Compare Progressive Side by Side With {otherCarriers.length} Other Oklahoma Carriers
              </h2>
              <p className="text-blue-900 leading-relaxed mb-5">
                Progressive is a top choice for many Tulsa drivers—especially those with tickets, SR-22 requirements,
                or multi-policy bundles—but no single insurer wins every Tulsa ZIP code (74103–74146). With one quote
                request at {agencyConfig.name}, we benchmark Progressive directly against our entire {carrierCount}
                -carrier panel:
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="bg-blue-700 text-white text-sm font-semibold px-3.5 py-1.5 rounded-full">
                  Progressive
                </span>
                {otherCarriers.map((carrier) => (
                  <span
                    key={carrier.id}
                    className="bg-white text-blue-900 border border-blue-200 text-sm font-medium px-3.5 py-1.5 rounded-full"
                  >
                    {carrier.name}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 text-sm font-semibold">
                <Link href="/quote" className="text-blue-800 hover:underline">
                  Start 10-Carrier Comparison Quote &rarr;
                </Link>
                <Link href="/oklahoma-car-insurance-guide" className="text-blue-800 hover:underline">
                  Oklahoma 25/50/25 Law Guide &rarr;
                </Link>
                <Link href="/tulsa-car-insurance-data" className="text-blue-800 hover:underline">
                  2026 Tulsa ZIP &amp; Hail Risk Data &rarr;
                </Link>
              </div>
            </div>
          </section>

          {/* Section 5: 10 Visible SSR Progressive Tulsa FAQs */}
          <section id="progressive-faqs" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              5. Progressive Car Insurance in Tulsa, OK — Frequently Asked Questions
            </h2>
            <p className="text-gray-600 mb-6">
              Answers to the most common questions Tulsa and Oklahoma motorists ask about Progressive quotes,
              Snapshot, SR-22 filings, and local independent agents.
            </p>
            <div className="space-y-3">
              {progressiveFaqs.map((faq, idx) => (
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

          {/* Conversion CTA */}
          <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white rounded-2xl p-8 sm:p-10 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-3">
              Get Your Local Progressive Tulsa Quote — Benchmarked Against {otherCarriers.length} Rivals
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto mb-6">
              Visit our Tulsa office at {agencyConfig.address.street}, {agencyConfig.address.city},{' '}
              {agencyConfig.address.state} {agencyConfig.address.zip}, call {agencyConfig.phone}, or request a free
              multi-carrier quote online in minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-block bg-white text-blue-900 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Get Free Progressive Quote
              </Link>
              <Link
                href="/contact"
                className="inline-block bg-blue-800 text-white border border-blue-400/50 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                24/7 Carrier Claims Directory
              </Link>
              <a
                href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
                className="inline-block bg-transparent text-white border border-white/60 px-8 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Call {agencyConfig.phone}
              </a>
            </div>
          </section>

          {/* Author & Trademark Disclosure */}
          <div>
            <AuthorByline
              variant="full"
              publishedDate={PUBLISHED_DATE}
              updatedDate={UPDATED_DATE}
              showFactCheck={true}
              showReviewedBy={true}
            />
            <p className="mt-6 text-xs text-gray-500 leading-relaxed">
              {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}{' '}
              Progressive and Snapshot are registered trademarks of Progressive Casualty Insurance Company.{' '}
              {agencyConfig.name} ({agencyConfig.legalName}) is an independent insurance agency licensed by the
              Oklahoma Insurance Department (License #{agencyConfig.oklahomaLicenseNumber}).
            </p>
          </div>
        </main>

        {/* Sitewide Hub Links */}
        <CoveragePillarLinks currentHref={PAGE_PATH} variant="grid" />
        <TulsaCityHubLinks currentSlug="tulsa" variant="grid" />
      </div>
    </>
  );
}
