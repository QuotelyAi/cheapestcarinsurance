import { Metadata } from 'next';
import Link from 'next/link';
import { getPublishedPosts } from '@/lib/wordpress';
import {
  agencyConfig,
  authoritativeSources,
  carrierCount,
  founderConfig,
  oklahomaCompliance,
} from '@/lib/config';
import HeroSection from '@/components/HeroSection';
import LazyPricingCalculator from '@/components/LazyPricingCalculator';
import WhyChooseUs from '@/components/WhyChooseUs';
import SavingsComparison from '@/components/SavingsComparison';
import Testimonials, { getTestimonialsData } from '@/components/Testimonials';
import FAQSection, { HOMEPAGE_FAQS } from '@/components/FAQSection';
import ModernCTA from '@/components/ModernCTA';
import PostCard from '@/components/PostCard';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import { COVERAGE_PILLAR_LINKS } from '@/lib/linkGraph';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/seo';
import {
  buildCityAreaServed,
  buildFaqNode,
  buildGraph,
  buildHowToNode,
  buildItemListNode,
  buildOrgReviewExtensionNode,
  buildServiceNode,
  buildWebPageNode,
  SCHEMA_IDS,
  SITE_HOME_URL,
} from '@/lib/schema';

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: 'Cheap Car Insurance Tulsa, OK (2026–2027) | 10 Carriers',
  absoluteTitle: true,
  description: `Compare cheap car insurance in Tulsa, OK across ${carrierCount} carriers (GEICO, Progressive, Safeco, Mercury & more). Fast 25/50/25 liability, full coverage & SR-22 quotes.`,
  path: '/',
  keywords: [
    'cheapest car insurance tulsa',
    'cheap car insurance tulsa ok',
    'auto insurance tulsa oklahoma',
    'compare car insurance tulsa',
    'oklahoma 25/50/25 liability insurance',
    'sr22 car insurance tulsa',
  ],
  ogType: 'website',
});

interface TulsaZipProfile {
  area: string;
  zips: string;
  corridors: string;
  ratingFactors: string;
  recommendedCheck: string;
}

const tulsaZipProfiles: TulsaZipProfile[] = [
  {
    area: 'Midtown, Brookside & Cherry Street',
    zips: '74104, 74105, 74114',
    corridors: 'I-44, Peoria Ave, Utica Ave, Riverside Dr',
    ratingFactors: 'Mature tree canopy (storm/limb claims), dense neighborhood parking, commuter traffic',
    recommendedCheck: 'Comprehensive hail & glass deductibles + UM/UIM',
  },
  {
    area: 'Downtown Tulsa & Arts District',
    zips: '74103, 74119, 74120',
    corridors: 'I-244 Inner Dispersal Loop, US-75, US-412',
    ratingFactors: 'Higher urban traffic density, garage vs. street parking, theft/vandalism exposure',
    recommendedCheck: 'Full coverage with anti-theft & low-mileage discounts',
  },
  {
    area: 'South Tulsa & Riverside',
    zips: '74133, 74135, 74136, 74137',
    corridors: 'Memorial Dr, S Yale Ave, Creek Turnpike, US-169',
    ratingFactors: 'Multi-vehicle households, newer financed vehicles, spring hail corridors',
    recommendedCheck: 'Home + auto bundling, multi-car & higher liability limits',
  },
  {
    area: 'East Tulsa & Our Office Corridor',
    zips: '74129, 74134, 74145, 74146',
    corridors: 'I-44, US-169, E 61st St, S 66th E Ave, BA Expy (SH-51)',
    ratingFactors: 'Heavy highway commuting, uninsured motorist risk, severe spring wind & hail',
    recommendedCheck: 'Compare all 10 carriers for 25/50/25 vs. full coverage',
  },
  {
    area: 'North & West Tulsa',
    zips: '74106, 74107, 74115, 74126, 74127, 74131',
    corridors: 'US-75, Gilcrease Expy, I-244, I-44 West',
    ratingFactors: 'Budget-sensitive liability needs, varied carrier appetite across ZIP codes',
    recommendedCheck: 'Multi-carrier standard & non-standard quote comparison',
  },
  {
    area: 'Tulsa Metro Suburbs (Tulsa & Creek Counties)',
    zips: '74011–74014, 74055, 74008, 74037, 74063, 74066',
    corridors: 'SH-51, US-169, US-75, US-412, Creek Turnpike, Route 66',
    ratingFactors: 'Lower local accident density than core urban ZIPs, daily highway commutes into Tulsa',
    recommendedCheck: 'Telematics safe-driver programs & multi-policy bundles',
  },
];

const compareSteps = [
  {
    name: 'Gather Your Basic Tulsa Driver & Vehicle Details',
    text: 'Have your Tulsa ZIP code, vehicle year/make/model (or VIN), current coverage limits, and driver’s license details ready. Comparing quotes uses a soft insurance-score inquiry that does not affect your credit score.',
    anchorId: 'step-1-details',
  },
  {
    name: 'Choose Your Oklahoma Coverage Tier & Deductibles',
    text: 'Decide whether you need Oklahoma minimum 25/50/25 liability (47 O.S. § 7-601) for a paid-off vehicle or full coverage (comprehensive + collision with $500 or $1,000 deductibles) for a financed car and Tulsa hail protection.',
    anchorId: 'step-2-coverage',
  },
  {
    name: 'Compare All 10 Oklahoma-Licensed Carriers Side by Side',
    text: `Submit one online quote request or call ${agencyConfig.phone}. Our licensed Oklahoma agents (License #${agencyConfig.oklahomaLicenseNumber}) shop your exact limits across GEICO, Progressive, Safeco, Mercury, Bristol West, National General, Equity, Harbor, Falcon, and Assurance America.`,
    anchorId: 'step-3-compare',
  },
  {
    name: 'Stack Eligible Discounts & Get Same-Day Proof of Insurance',
    text: 'Apply multi-car, home/renters bundling, telematics, good-student, or paid-in-full discounts, pick the best value policy, and receive digital Oklahoma insurance ID cards (and electronic SR-22 filing if required) the same day your policy binds.',
    anchorId: 'step-4-bind',
  },
];

export default async function Home() {
  const [allPosts, testimonialsData] = await Promise.all([
    getPublishedPosts(),
    getTestimonialsData(),
  ]);
  const recentPosts = [...allPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  const homeGraph = buildGraph([
    buildWebPageNode({
      path: '/',
      name: 'Cheap Car Insurance in Tulsa, Oklahoma (2026–2027) | Compare 10 Carriers',
      description: `Licensed independent Tulsa insurance agency (OK License #${agencyConfig.oklahomaLicenseNumber}) comparing auto insurance quotes from ${carrierCount} Oklahoma carriers for 25/50/25 liability, full coverage, and SR-22.`,
      primaryImageId: SCHEMA_IDS.defaultImage,
      datePublished: '2024-09-13',
      dateModified: '2026-12-29',
      reviewedByFounder: true,
      speakableSelectors: ['h1', '.quick-answer', '[data-speakable="true"]'],
    }),
    buildServiceNode({
      pageUrl: SITE_HOME_URL,
      name: 'Tulsa & Oklahoma Car Insurance Rate Comparison',
      serviceType: 'Auto Insurance Comparison & Brokerage',
      category: 'Auto Insurance',
      description: `Compare personal auto insurance across ${carrierCount} Oklahoma-licensed carriers for Tulsa, Broken Arrow, Owasso, Bixby, Jenks, Sand Springs, Sapulpa, Glenpool, Collinsville, and statewide drivers.`,
      areaServed: buildCityAreaServed('tulsa'),
    }),
    buildFaqNode(SITE_HOME_URL, HOMEPAGE_FAQS),
    buildHowToNode({
      pageUrl: SITE_HOME_URL,
      name: 'How to Compare and Buy Cheap Car Insurance in Tulsa, OK',
      description: `Step-by-step guide to comparing 25/50/25 liability and full coverage quotes across ${carrierCount} Oklahoma carriers through a licensed independent Tulsa agency.`,
      totalTime: 'PT5M',
      steps: compareSteps,
    }),
    buildItemListNode({
      pageUrl: SITE_HOME_URL,
      idSuffix: 'coverage-guides',
      name: 'Tulsa & Oklahoma Auto Insurance Coverage Guides',
      items: COVERAGE_PILLAR_LINKS.map((c) => ({
        name: c.title,
        pathOrUrl: c.href,
        description: c.shortDescription,
      })),
    }),
    buildOrgReviewExtensionNode({
      ratingValue: testimonialsData.aggregateRating,
      reviewCount: testimonialsData.totalReviewCount,
      reviews: testimonialsData.reviews.map((r) => ({
        id: r.id,
        authorName: r.name,
        rating: r.rating,
        text: r.text,
        datePublished: r.datePublished,
        source: r.source,
      })),
    }),
  ]);

  return (
    <div>
      <JsonLd id="schema-page" data={homeGraph} />

      {/* 1. Primary Above-the-Fold Hero & Quote Entry */}
      <HeroSection />

      {/* 2. Featured Snippet Direct-Answer Box + Page Jump-Links (45–60w Answer for Snippets & AI Overviews) */}
      <section
        aria-label="Quick Answer"
        className="py-10 bg-white border-b border-gray-200"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            data-speakable="true"
            className="quick-answer rounded-2xl bg-blue-50/80 border border-blue-200 border-l-4 border-l-blue-700 p-6 md:p-8"
          >
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div className="max-w-4xl">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-800 mb-2">
                  Quick Answer &middot; Tulsa, Oklahoma Car Insurance (2026–2027)
                </p>
                <p className="text-base md:text-lg text-gray-900 leading-relaxed">
                  <strong>Direct Answer:</strong> To find the cheapest car insurance in Tulsa, OK, compare
                  identical <strong>Oklahoma 25/50/25 minimum liability</strong> (47 O.S. &sect;&nbsp;7-601) or{' '}
                  <strong>full coverage</strong> quotes across multiple carriers—because insurers weigh Tulsa ZIP
                  codes, spring hail risk, credit tiers, and driving records differently.{' '}
                  <strong>{agencyConfig.name}</strong> (OK License #{agencyConfig.oklahomaLicenseNumber}) compares{' '}
                  <strong>{carrierCount} Oklahoma-licensed carriers</strong> side by side online or at{' '}
                  <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`} className="text-blue-700 font-semibold underline">
                    {agencyConfig.phone}
                  </a>
                  .
                </p>
              </div>
              <div className="flex-shrink-0 flex flex-col gap-2 text-xs text-gray-700 bg-white rounded-xl p-4 border border-blue-100 min-w-[230px]">
                <div className="font-bold text-gray-900 text-sm">Verified Local Agency</div>
                <div>{agencyConfig.address.street}</div>
                <div>{agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}</div>
                <div>OK License #{agencyConfig.oklahomaLicenseNumber}</div>
                <div>Mon–Fri 9:00 AM – 5:00 PM</div>
              </div>
            </div>

            {/* Jump-Link Table of Contents for SERP Sitelinks */}
            <nav aria-label="On-page sections" className="mt-6 pt-5 border-t border-blue-200/70 flex flex-wrap gap-2 text-sm">
              <a href="#coverage-comparison" className="px-3 py-1.5 rounded-full bg-white text-blue-800 font-medium border border-blue-200 hover:bg-blue-100 transition-colors">
                Coverage &amp; Carrier Table
              </a>
              <a href="#tulsa-zip-rates" className="px-3 py-1.5 rounded-full bg-white text-blue-800 font-medium border border-blue-200 hover:bg-blue-100 transition-colors">
                Tulsa ZIP Code Factors
              </a>
              <a href="#how-to-compare" className="px-3 py-1.5 rounded-full bg-white text-blue-800 font-medium border border-blue-200 hover:bg-blue-100 transition-colors">
                4-Step Quote Process
              </a>
              <a href="#oklahoma-laws-tulsa-guide" className="px-3 py-1.5 rounded-full bg-white text-blue-800 font-medium border border-blue-200 hover:bg-blue-100 transition-colors">
                Oklahoma 25/50/25 &amp; UVED Laws
              </a>
              <a href="#tulsa-service-areas" className="px-3 py-1.5 rounded-full bg-white text-blue-800 font-medium border border-blue-200 hover:bg-blue-100 transition-colors">
                Tulsa Metro Cities
              </a>
              <a href="#tulsa-car-insurance-faq" className="px-3 py-1.5 rounded-full bg-white text-blue-800 font-medium border border-blue-200 hover:bg-blue-100 transition-colors">
                {HOMEPAGE_FAQS.length} Tulsa FAQs
              </a>
            </nav>
          </div>
        </div>
      </section>

      {/* 3. Why Compare With an Independent Tulsa Agency */}
      <WhyChooseUs />

      {/* 4. Semantic HTML Tables: Coverage Types, 10 Carriers & Independent vs Captive */}
      <SavingsComparison />

      {/* 5. Tulsa ZIP Code & Neighborhood Auto Insurance Rate Factors (Semantic HTML Table #3) */}
      <section id="tulsa-zip-rates" className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
              Hyper-Local Tulsa Rating Intelligence
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How Tulsa Neighborhoods &amp; ZIP Codes Affect Your Auto Insurance Rate
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Car insurance pricing in Tulsa County is calculated down to the ZIP code level. Highway collision
              corridors along <strong>I-44</strong>, <strong>US-169</strong>, <strong>US-75</strong>,{' '}
              <strong>I-244</strong>, and the <strong>Broken Arrow Expressway (SH-51)</strong>, along with local
              spring hail frequency and theft data, cause carriers to rank the exact same Tulsa driver very differently.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                <caption className="sr-only">
                  Tulsa, Oklahoma neighborhoods and ZIP codes with highway corridors, local auto insurance rating factors, and recommended coverage checks.
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Tulsa Area / Neighborhood</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Primary ZIP Codes</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Major Corridors</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Key Local Rating Factors</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Smart Coverage Check</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {tulsaZipProfiles.map((row) => (
                    <tr key={row.area} className="hover:bg-blue-50/40 transition-colors">
                      <th scope="row" className="px-6 py-4 font-semibold text-gray-900">{row.area}</th>
                      <td className="px-6 py-4 text-gray-700 font-mono text-xs">{row.zips}</td>
                      <td className="px-6 py-4 text-gray-700">{row.corridors}</td>
                      <td className="px-6 py-4 text-gray-700">{row.ratingFactors}</td>
                      <td className="px-6 py-4 text-blue-800 font-medium">{row.recommendedCheck}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 6. 4-Step HowTo Section (Matches HowTo JSON-LD 1:1) */}
      <section id="how-to-compare" className="py-16 bg-slate-50 border-y border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
              Step-by-Step Guide
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How to Compare and Buy Cheap Car Insurance in Tulsa in 4 Steps
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Follow these four steps to compare {carrierCount} Oklahoma carriers accurately without risking
              coverage gaps or unnecessary surcharges.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {compareSteps.map((step, index) => (
              <li
                key={step.anchorId}
                id={step.anchorId}
                className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center flex-shrink-0 text-lg">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{step.name}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Deep Tulsa & Oklahoma Authority Prose (Restoring Topical Depth & Local Pack Grounding) */}
      <section id="oklahoma-laws-tulsa-guide" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-a:text-blue-700">
              <h2>Oklahoma Auto Insurance Laws, Hail Protection &amp; Local Tulsa Guidance</h2>
              <p>
                Shopping for affordable auto insurance in Tulsa starts with understanding what Oklahoma law requires
                and where cheap policies can leave drivers exposed. Under{' '}
                <strong>Oklahoma Statutes Title 47 (&sect;&nbsp;7-601)</strong>, every motor vehicle operated on
                public roads must carry at least <strong>25/50/25 liability coverage</strong>—$25,000 for bodily
                injury per person, $50,000 for bodily injury per accident, and $25,000 for property damage per
                accident. Oklahoma is an <strong>at-fault (tort) state</strong>, meaning the driver responsible for
                a collision pays for the other party’s injuries and vehicle repairs through their liability limits.
              </p>

              <h3>Active Enforcement: OKIVS &amp; Oklahoma’s UVED Program</h3>
              <p>
                Oklahoma actively verifies insurance coverage through the{' '}
                <strong>Oklahoma Insurance Verification System (OKIVS)</strong> and the{' '}
                <a href={authoritativeSources.uvedok.url} target="_blank" rel="noopener noreferrer">
                  Uninsured Vehicle Enforcement Diversion (UVED) Program
                </a>
                . License plate recognition cameras across Tulsa County and statewide highways flag uninsured
                vehicles automatically, triggering fines ($250–$500+ for first offense), registration suspension,
                or vehicle impoundment. Maintaining continuous coverage—and avoiding even a short 1-day lapse—also
                protects you from steep prior-lapse surcharges when you renew or switch carriers.
              </p>

              <h3>Why Tulsa Weather Makes Comprehensive Deductible Shopping Essential</h3>
              <p>
                Northeast Oklahoma experiences severe spring thunderstorms, large hail, straight-line winds, and
                localized flash flooding along Arkansas River and Mingo Creek tributaries. Standard 25/50/25
                liability covers zero damage to your own vehicle. Adding{' '}
                <Link href="/coverage/full-coverage">comprehensive and collision coverage</Link> protects against hail
                dents, shattered windshields, fallen tree limbs in Midtown neighborhoods, theft, and deer strikes
                on suburban highways. Comparing $500 versus $1,000 deductibles across all {carrierCount} carriers
                helps Tulsa households keep monthly premiums manageable without sacrificing storm protection.
              </p>

              <h3>Coverage Options for Young Drivers, High-Risk Records &amp; SR-22 Filings</h3>
              <p>
                Not every Tulsa household fits a single preferred-carrier mold. Families adding teen drivers in
                Owasso, Jenks, or Broken Arrow face steep single-company rate jumps unless they compare good-student,
                driver-education, and multi-vehicle discounts across multiple insurers. Likewise, drivers rebuilding
                after a speeding ticket, at-fault accident, coverage lapse, or DUI often overpay when they only
                check one national brand. Because our independent brokerage works with both preferred and
                non-standard Oklahoma insurers—including Progressive, GEICO, Safeco, Mercury Insurance, Bristol West,
                National General, Equity Insurance, Harbor Insurance, Falcon Insurance, and Assurance America—we can
                compare standard policies,{' '}
                <Link href="/coverage/sr22">Oklahoma SR-22 filings</Link>, and{' '}
                <Link href="/coverage/non-owner">non-owner liability policies</Link> in one conversation.
              </p>

              <h3>Smart Ways Tulsa Drivers Lower Premiums Without Cutting Needed Protection</h3>
              <p>
                Lowering your auto premium starts with apples-to-apples quoting across identical limits and
                deductibles. Beyond shopping all {carrierCount} carriers every 6 to 12 months, Tulsa drivers can
                stack eligible savings such as{' '}
                <Link href="/home-insurance">homeowners or renters bundling</Link>, multi-car household pricing,
                usage-based telematics apps (Snapshot, DriveEasy, RightTrack, MercuryGO), Oklahoma-approved
                defensive driving certificates, paperless billing, automatic payments, and paid-in-full terms.
                Keeping continuous coverage without a single-day lapse and reviewing{' '}
                <Link href="/coverage/uninsured-motorist">uninsured motorist (UM/UIM)</Link> limits ensures you save
                on your monthly bill while protecting your household on Tulsa highways.
              </p>

              <h3>Local Tulsa Licensing, Transparency &amp; E-E-A-T</h3>
              <p>
                <strong>{agencyConfig.name}</strong> ({agencyConfig.legalName}) is led by founder{' '}
                <Link href="/about">{founderConfig.name}</Link>, a licensed Oklahoma insurance agent (
                <strong>Oklahoma Insurance Department License #{agencyConfig.oklahomaLicenseNumber}</strong>). Our
                Tulsa office at{' '}
                <strong>
                  {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state}{' '}
                  {agencyConfig.address.zip}
                </strong>{' '}
                serves drivers throughout Tulsa County, Rogers County, Wagoner County, Creek County, and statewide
                across Oklahoma. Because insurance rates are filed with the{' '}
                <a href={authoritativeSources.oid.url} target="_blank" rel="noopener noreferrer">
                  Oklahoma Insurance Department (OID)
                </a>
                , working with an independent Tulsa agency costs nothing extra—you receive carrier-filed pricing
                with side-by-side guidance from a local agent who knows Oklahoma underwriting rules.
              </p>
            </div>

            {/* Right Sidebar: Verified Local Office Card & Official Citations */}
            <aside id="tulsa-local-office" className="space-y-6">
              <div className="bg-slate-900 text-white rounded-2xl p-6">
                <h3 className="text-lg font-bold mb-3">Local Tulsa Insurance Office</h3>
                <address className="not-italic text-sm text-blue-100 space-y-1.5 mb-5">
                  <p className="font-semibold text-white">{agencyConfig.name}</p>
                  <p>{agencyConfig.address.street}</p>
                  <p>
                    {agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}
                  </p>
                  <p className="pt-2">
                    <strong className="text-white">Phone:</strong>{' '}
                    <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`} className="text-cyan-300 hover:underline">
                      {agencyConfig.phone}
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Email:</strong>{' '}
                    <a href={`mailto:${agencyConfig.email}`} className="text-cyan-300 hover:underline">
                      {agencyConfig.email}
                    </a>
                  </p>
                  <p>
                    <strong className="text-white">Hours:</strong> Mon–Fri, 9:00 AM – 5:00 PM
                  </p>
                  <p>
                    <strong className="text-white">OK License:</strong> #{agencyConfig.oklahomaLicenseNumber}
                  </p>
                </address>
                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/quote"
                    className="w-full text-center bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-3 px-4 rounded-xl transition-colors text-sm"
                  >
                    Start Free 10-Carrier Quote
                  </Link>
                  <Link
                    href="/contact"
                    className="w-full text-center bg-white/10 hover:bg-white/20 text-white font-semibold py-2.5 px-4 rounded-xl transition-colors text-sm"
                  >
                    Office Directions &amp; Carrier Phones
                  </Link>
                  <a
                    href={agencyConfig.google.businessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center text-xs text-blue-200 hover:text-white underline pt-1"
                  >
                    View Google Business Profile ({agencyConfig.google.rating.toFixed(1)}&#9733; &middot;{' '}
                    {agencyConfig.google.reviewCount} Google Reviews)
                  </a>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6">
                <h3 className="text-base font-bold text-gray-900 mb-3">
                  Official Oklahoma Insurance Resources
                </h3>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a
                      href={authoritativeSources.oid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline font-medium"
                    >
                      Oklahoma Insurance Department (OID) &rarr;
                    </a>
                    <p className="text-xs text-gray-600">Verify OK License #{agencyConfig.oklahomaLicenseNumber} &amp; consumer help</p>
                  </li>
                  <li>
                    <a
                      href={authoritativeSources.serviceOklahoma.vehicles.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline font-medium"
                    >
                      Service Oklahoma – Auto &amp; Vehicle Services &rarr;
                    </a>
                    <p className="text-xs text-gray-600">Tag, title, registration &amp; license reinstatement</p>
                  </li>
                  <li>
                    <a
                      href={authoritativeSources.uvedok.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline font-medium"
                    >
                      Oklahoma UVED Program &rarr;
                    </a>
                    <p className="text-xs text-gray-600">Uninsured vehicle verification &amp; compliance notices</p>
                  </li>
                  <li>
                    <Link href="/editorial-standards" className="text-blue-700 hover:underline font-medium">
                      Our Editorial &amp; Fact-Checking Standards &rarr;
                    </Link>
                    <p className="text-xs text-gray-600">How licensed Oklahoma agents verify every guide</p>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 8. Coverage Pillars & Tulsa Metro Service Areas Hub Mesh (Crawl Depth 1) */}
      <section id="tulsa-service-areas" className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <CoveragePillarLinks
            variant="grid"
            includeTools={true}
            title="Explore Oklahoma Auto Insurance Coverage Guides & Tools"
            subtitle="Jump directly to Oklahoma 25/50/25 liability rules, full coverage, SR-22 filing guides, uninsured motorist protection, non-owner policies, carrier comparisons, and our rate estimator."
          />

          <div className="pt-10 border-t border-gray-200">
            <TulsaCityHubLinks
              currentSlug="tulsa"
              variant="grid"
              showStatewide={true}
              title="Tulsa Metro & Statewide Oklahoma Cities We Serve"
              subtitle="Compare local auto insurance quotes for your exact city and ZIP code across Tulsa County, Creek County, Rogers County, Wagoner County, Oklahoma City, and all 77 Oklahoma counties."
            />
          </div>
        </div>
      </section>

      {/* 9. Lazy-Loaded Interactive Rate Estimator */}
      <LazyPricingCalculator />

      {/* 10. Real Customer Reviews (Google & Website) */}
      <Testimonials />

      {/* 11. 26-Question SSR-Visible Tulsa & Oklahoma FAQ Section (1:1 Match With FAQPage JSON-LD) */}
      <FAQSection />

      {/* 12. Recent Guides & Articles */}
      {recentPosts.length > 0 && (
        <section className="py-20 bg-gray-50 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Latest Tulsa &amp; Oklahoma Auto Insurance Guides
              </h2>
              <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
                In-depth articles on saving money, Oklahoma insurance requirements, SR-22 filings, and coverage comparisons.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:text-blue-800 transition-colors"
              >
                Browse All Oklahoma Insurance Articles
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 13. Final CTA */}
      <ModernCTA />

      {/* Homepage Compliance Footer Note */}
      <section className="py-6 bg-gray-100 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-xs text-gray-600 text-center space-y-1">
          <p>{oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}</p>
          <p>
            {agencyConfig.legalName} &middot; {agencyConfig.address.street}, {agencyConfig.address.city},{' '}
            {agencyConfig.address.state} {agencyConfig.address.zip} &middot; Oklahoma Insurance License #
            {agencyConfig.oklahomaLicenseNumber}
          </p>
        </div>
      </section>
    </div>
  );
}
