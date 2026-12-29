import { Metadata } from 'next';
import Link from 'next/link';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import JsonLd from '@/components/JsonLd';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import {
  agencyConfig,
  authoritativeSources,
  carrierCount,
  editorialStandards,
  founderConfig,
  oklahomaCompliance,
} from '@/lib/config';
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildWebPageNode,
  SCHEMA_IDS,
} from '@/lib/schema';
import { buildMetadata } from '@/lib/seo';

const PAGE_PATH = '/about';
const PUBLISHED_DATE = '2026-01-01';
const UPDATED_DATE = '2026-12-29';

export const metadata: Metadata = buildMetadata({
  title: 'About Cheapest Car Insurance Tulsa | OID #3003308992',
  description: `Learn about ${agencyConfig.name} (${agencyConfig.legalName}), a licensed independent Oklahoma agency led by ${founderConfig.name} (OID #${agencyConfig.oklahomaLicenseNumber}) comparing ${carrierCount} carriers.`,
  path: PAGE_PATH,
  keywords: [
    'About Cheapest Car Insurance Tulsa',
    'Cheapest Car Insurance LLC Tulsa',
    'Dustin Wyzard Oklahoma insurance agent',
    'Oklahoma Insurance License 3003308992',
    'independent auto insurance agency Tulsa OK',
    '6010 S 66th E Ave Suite C Tulsa',
  ],
  ogType: 'website',
});

const carrierTransparencyTable = [
  {
    carrier: 'Progressive',
    segment: 'Standard, Non-Standard & SR-22',
    strengths: '25/50/25 liability, full coverage, Snapshot telematics, electronic SR-22 & home/auto bundles',
    pageHref: '/progressive-car-insurance',
  },
  {
    carrier: 'GEICO',
    segment: 'Standard & Preferred Personal Auto',
    strengths: 'Competitive multi-car, clean-record, good student & military/federal employee pricing',
    pageHref: '/quote',
  },
  {
    carrier: 'Mercury Insurance',
    segment: 'Standard & Preferred Auto + Home',
    strengths: 'Strong multi-policy bundling and full coverage options across Oklahoma suburbs',
    pageHref: '/coverage/full-coverage',
  },
  {
    carrier: 'Safeco',
    segment: 'Preferred Personal Lines & Bundles',
    strengths: 'Homeowners + auto bundling, higher liability limits (100/300/100) & diminishing deductible options',
    pageHref: '/home-insurance',
  },
  {
    carrier: 'Equity Insurance',
    segment: 'Oklahoma Regional & Budget Auto',
    strengths: 'Locally focused Oklahoma underwriting for 25/50/25 liability, lapses & flexible payment plans',
    pageHref: '/coverage/liability',
  },
  {
    carrier: 'Bristol West',
    segment: 'Non-Standard & High-Risk Auto',
    strengths: 'Flexible underwriting for prior coverage lapses, tickets, accidents & Oklahoma SR-22 filings',
    pageHref: '/coverage/sr22',
  },
  {
    carrier: 'National General',
    segment: 'Standard, Non-Standard & SR-22',
    strengths: 'Broad appetite spanning clean drivers, youthful operators, non-owner policies & SR-22 needs',
    pageHref: '/coverage/non-owner',
  },
  {
    carrier: 'Harbor Insurance',
    segment: 'Regional Minimum-Liability & Budget',
    strengths: 'Value-oriented Oklahoma state-minimum liability and straightforward billing options',
    pageHref: '/coverage/liability',
  },
  {
    carrier: 'Falcon Insurance',
    segment: 'Regional Non-Standard Auto',
    strengths: 'Practical options for drivers rebuilding continuous insurance history in Tulsa & OKC',
    pageHref: '/quote',
  },
  {
    carrier: 'Assurance America',
    segment: 'Non-Standard & Budget Liability',
    strengths: 'Accessible liability and SR-22 options for drivers declined by captive preferred carriers',
    pageHref: '/coverage/sr22',
  },
];

const aboutFaqs = [
  {
    question: 'Is Cheapest Car Insurance Tulsa a licensed Oklahoma insurance agency?',
    answer: `Yes. ${agencyConfig.legalName} (operating as ${agencyConfig.name}) is licensed by the Oklahoma Insurance Department under License #${agencyConfig.oklahomaLicenseNumber}. You can verify our active license directly at oid.ok.gov or through the NAIC State Based Systems (SBS) lookup tool.`,
  },
  {
    question: 'Who is the founder and principal licensed agent at Cheapest Car Insurance Tulsa?',
    answer: `${founderConfig.name} is the Founder and Principal Licensed Oklahoma Insurance Agent (OID License #${agencyConfig.oklahomaLicenseNumber}). He leads agency operations, carrier comparisons, and statutory accuracy reviews for all Oklahoma auto insurance guides published on this site.`,
  },
  {
    question: 'Where is your official Tulsa office located?',
    answer: `Our sole official Tulsa office is located at ${agencyConfig.address.street}, ${agencyConfig.address.city}, ${agencyConfig.address.state} ${agencyConfig.address.zip} (near E 61st St & Memorial Dr / I-44 corridor), phone ${agencyConfig.phone}, open Monday–Friday 9:00 AM–5:00 PM. We are an independent local agency and are not affiliated with similarly named offices on 15th Street or elsewhere in Tulsa.`,
  },
  {
    question: 'How many insurance carriers does Cheapest Car Insurance Tulsa actually compare?',
    answer: `We maintain active independent appointments with exactly ${carrierCount} insurance carriers: GEICO, Progressive, Equity Insurance, Harbor Insurance, Bristol West, National General, Mercury Insurance, Safeco, Falcon Insurance, and Assurance America. We publish our exact carrier list for complete consumer transparency.`,
  },
  {
    question: 'Does using an independent Tulsa insurance agent cost more than buying online?',
    answer:
      'No. Independent insurance agencies are compensated by carrier commissions built into state-filed insurance rates—we do not add hidden consumer markup fees to your carrier premium. Comparing multiple carriers through one licensed local agent saves time and helps you see whether direct or independent carriers offer the best total value.',
  },
  {
    question: 'How do you verify the Oklahoma laws and statistics published on your website?',
    answer:
      'Every statutory requirement, penalty, and consumer guide on cheapestcarinsurancetulsa.com is researched from primary Oklahoma Statutes (Title 47, Title 36, Title 23), the Oklahoma Insurance Department (oid.ok.gov), UVED Oklahoma (uvedok.org), Service Oklahoma, and NAIC consumer publications, and reviewed by a licensed Oklahoma agent prior to publication.',
  },
];

export default function AboutPage() {
  // Note: Canonical #founder Person & #organization InsuranceAgency nodes are emitted ONCE
  // in RootLayout's global @graph. This page emits AboutPage referencing those canonical @ids
  // plus BreadcrumbList and FAQPage with zero duplicate Person/Org blocks.
  const graph = buildGraph([
    buildWebPageNode({
      path: PAGE_PATH,
      type: 'AboutPage',
      name: `About ${agencyConfig.name} — Licensed Oklahoma Independent Agency (#${agencyConfig.oklahomaLicenseNumber})`,
      description: `Official entity profile, OID #${agencyConfig.oklahomaLicenseNumber} licensing credentials, founder ${founderConfig.name}, 10-carrier transparency table, and editorial methodology for ${agencyConfig.name}.`,
      hasBreadcrumb: true,
      primaryImageId: SCHEMA_IDS.defaultImage,
      datePublished: PUBLISHED_DATE,
      dateModified: UPDATED_DATE,
      reviewedByFounder: true,
      mainEntity: { '@id': SCHEMA_IDS.organization },
      speakableSelectors: [
        '#about-direct-answer',
        '#founder-credentials',
        '#editorial-methodology',
      ],
    }),
    buildBreadcrumbNode(PAGE_PATH, [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: PAGE_PATH },
    ]),
    buildFaqNode(PAGE_PATH, aboutFaqs),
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
                  About Us
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <span className="inline-block bg-blue-800/80 border border-blue-500/40 text-blue-100 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                Verified Oklahoma Independent Agency &middot; OID License #{agencyConfig.oklahomaLicenseNumber}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
                About {agencyConfig.name}
              </h1>

              {/* Citation-Ready Entity Summary */}
              <div
                id="about-direct-answer"
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5"
              >
                <p className="text-base sm:text-lg text-blue-50 leading-relaxed">
                  <strong className="text-white">{agencyConfig.name}</strong> ({agencyConfig.legalName}) is a licensed
                  independent Oklahoma auto insurance agency led by founder{' '}
                  <strong className="text-white">{founderConfig.name}</strong> (OID License #
                  <strong className="text-white">{agencyConfig.oklahomaLicenseNumber}</strong>) at{' '}
                  <strong className="text-white">
                    {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state}{' '}
                    {agencyConfig.address.zip}
                  </strong>
                  . We compare real quotes across <strong className="text-white">{carrierCount} carriers</strong> for
                  Tulsa and Oklahoma drivers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
          {/* Official Entity & Knowledge Graph Verification Table */}
          <section id="entity-verification" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Official Agency Credentials &amp; Entity Verification
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              For complete consumer transparency—and to help Oklahoma drivers distinguish our agency from similarly
              named offices elsewhere in Tulsa—below are our verified legal, licensing, and location records:
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <caption className="sr-only">
                  Official Licensing, NAP Location and Knowledge Graph Verification for Cheapest Car Insurance LLC
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Verification Field</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Verified Record</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Source / Verification Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                      Legal Entity &amp; Brand Name
                    </th>
                    <td className="px-4 py-3 text-gray-800">
                      {agencyConfig.legalName} (DBA {agencyConfig.name})
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      <a
                        href={agencyConfig.social.dnb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        Dun &amp; Bradstreet Business Profile
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                      Oklahoma Insurance License
                    </th>
                    <td className="px-4 py-3 font-mono font-semibold text-blue-900">
                      OID #{agencyConfig.oklahomaLicenseNumber}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      <a
                        href={authoritativeSources.oid.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        Oklahoma Insurance Department (oid.ok.gov)
                      </a>{' '}
                      &middot;{' '}
                      <a
                        href={authoritativeSources.naic.sbs}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        NAIC SBS
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                      Principal Licensed Agent
                    </th>
                    <td className="px-4 py-3 text-gray-800">
                      {founderConfig.name} — {founderConfig.title}
                    </td>
                    <td className="px-4 py-3 text-gray-600">Author &amp; Statutory Content Reviewer</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                      Official Tulsa Office Address
                    </th>
                    <td className="px-4 py-3 text-gray-800">
                      {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state}{' '}
                      {agencyConfig.address.zip}
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      <a
                        href={agencyConfig.google.hasMap}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        Google Maps (CID {agencyConfig.google.cid})
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                      Direct Phone, Email &amp; Hours
                    </th>
                    <td className="px-4 py-3 text-gray-800">
                      <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`} className="text-blue-700 font-medium hover:underline">
                        {agencyConfig.phone}
                      </a>{' '}
                      &middot; {agencyConfig.email} &middot; Mon–Fri 9:00 AM–5:00 PM
                    </td>
                    <td className="px-4 py-3 text-gray-600">
                      <Link href="/contact" className="text-blue-700 hover:underline">
                        Contact &amp; Claims Directory
                      </Link>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                      Verified Google Reviews &amp; Profiles
                    </th>
                    <td className="px-4 py-3 text-gray-800">
                      {agencyConfig.google.rating.toFixed(1)} / 5.0 ({agencyConfig.google.reviewCount} verified Google
                      reviews)
                    </td>
                    <td className="px-4 py-3 text-gray-600 space-x-2">
                      <a
                        href={agencyConfig.google.businessUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        Google
                      </a>
                      <span>&middot;</span>
                      <a
                        href={agencyConfig.social.bbb}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        BBB
                      </a>
                      <span>&middot;</span>
                      <a
                        href={agencyConfig.social.yelp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline"
                      >
                        Yelp
                      </a>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Meet Our Founder (E-E-A-T) */}
          <section id="founder-credentials" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
              Meet Our Founder &amp; Licensed Principal Agent
            </h2>

            <div className="bg-gray-50 rounded-2xl border border-gray-200 p-6 sm:p-8">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-24 h-24 bg-blue-100 border border-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl text-blue-700 font-bold">
                    {founderConfig.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{founderConfig.name}</h3>
                    <p className="text-blue-700 font-medium">{founderConfig.title}</p>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{founderConfig.bio}</p>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="font-semibold text-gray-900 text-sm mb-2">Verified Credentials</h4>
                    {founderConfig.credentials.map((cred) => (
                      <p key={cred.number} className="text-sm text-gray-700">
                        <strong>{cred.name} #{cred.number}</strong> — Issued by{' '}
                        <a
                          href={cred.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-700 hover:underline"
                        >
                          {cred.issuedBy}
                        </a>
                      </p>
                    ))}
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="font-semibold text-gray-900 text-sm mb-2">Areas of Specialization</h4>
                    <div className="flex flex-wrap gap-2">
                      {founderConfig.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="bg-white border border-blue-200 text-blue-800 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Independent 10-Carrier Transparency Table */}
          <section id="carrier-transparency" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Our {carrierCount} Contracted Oklahoma Insurance Carriers (Full Transparency)
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Unlike websites that advertise vague or inflated carrier counts, we publish the exact list of{' '}
              <strong>{carrierCount} carriers</strong> our agency actively quotes for Oklahoma drivers—spanning
              preferred bundles, standard personal auto, regional budget liability, and high-risk SR-22 markets.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm mb-5">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <caption className="sr-only">
                  All 10 Oklahoma Auto Insurance Carriers Represented by Cheapest Car Insurance Tulsa
                </caption>
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Carrier</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Primary Market Tier</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Key Oklahoma Coverage Strengths</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Explore</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {carrierTransparencyTable.map((row) => (
                    <tr key={row.carrier} className="hover:bg-blue-50/40">
                      <th scope="row" className="px-4 py-3 text-left font-semibold text-gray-900">
                        {row.carrier}
                      </th>
                      <td className="px-4 py-3 whitespace-nowrap text-xs font-medium text-blue-800">
                        {row.segment}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.strengths}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <Link href={row.pageHref} className="text-blue-700 font-medium hover:underline">
                          Compare &rarr;
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-4 text-sm text-amber-950">
              <strong>Compensation &amp; Independence Disclosure:</strong> {editorialStandards.transparency.compensation}{' '}
              {oklahomaCompliance.disclosures.notAllCarriers}
            </div>
          </section>

          {/* Editorial & Data Verification Methodology */}
          <section id="editorial-methodology" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
              Editorial &amp; Data Verification Methodology
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Because auto insurance is a regulated financial product affecting your legal compliance and personal
              assets, every guide and dataset published on cheapestcarinsurancetulsa.com follows a strict four-stage
              verification process:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Step 1 &middot; Primary Sources</span>
                <h3 className="font-bold text-gray-900 mt-1 mb-2">Statutory &amp; Regulatory Research</h3>
                <p className="text-sm text-gray-700">{editorialStandards.process.research}</p>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Step 2 &middot; Practitioner Authorship</span>
                <h3 className="font-bold text-gray-900 mt-1 mb-2">Licensed Oklahoma Expertise</h3>
                <p className="text-sm text-gray-700">{editorialStandards.process.authorship}</p>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Step 3 &middot; Compliance Check</span>
                <h3 className="font-bold text-gray-900 mt-1 mb-2">Pre-Publication Fact Review</h3>
                <p className="text-sm text-gray-700">
                  {editorialStandards.process.review} We prohibit fabricated savings claims, fake testimonials, or
                  inflated carrier counts.
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl border border-gray-200 p-5">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">Step 4 &middot; Ongoing Accuracy</span>
                <h3 className="font-bold text-gray-900 mt-1 mb-2">Scheduled Statutory Audits</h3>
                <p className="text-sm text-gray-700">{editorialStandards.process.updates}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-sm font-semibold">
              <Link
                href="/editorial-standards"
                className="text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
              >
                Read Full Editorial Standards &rarr;
              </Link>
              <Link
                href="/tulsa-car-insurance-data"
                className="text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
              >
                Explore 2026 Tulsa Data Hub &rarr;
              </Link>
              <Link
                href="/oklahoma-car-insurance-guide"
                className="text-blue-700 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg"
              >
                Oklahoma Statutory Guide &rarr;
              </Link>
            </div>
          </section>

          {/* Local Tulsa Roots & Office Location */}
          <section className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Local Tulsa Roots — Serving All 77 Oklahoma Counties
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Located in South Tulsa near E 61st Street, Memorial Drive, and the I-44 / US-169 commuter corridors (
              <strong>{agencyConfig.address.street}, Tulsa, OK 74145</strong>), our office helps drivers across all 25
              core Tulsa ZIP codes (74103–74146) as well as Broken Arrow, Owasso, Bixby, Jenks, Sand Springs, Sapulpa,
              Glenpool, Collinsville, Oklahoma City, and statewide Oklahoma.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-white rounded-xl border border-gray-200 p-5">
                <h3 className="font-semibold text-gray-900 mb-2">Tulsa Office Details</h3>
                <address className="text-sm text-gray-700 not-italic space-y-1">
                  <p className="font-semibold text-gray-900">{agencyConfig.name}</p>
                  <p>{agencyConfig.address.street}</p>
                  <p>
                    {agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}
                  </p>
                  <p className="pt-2">
                    <strong>Phone:</strong>{' '}
                    <a
                      href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
                      className="text-blue-700 hover:underline"
                    >
                      {agencyConfig.phone}
                    </a>
                  </p>
                  <p>
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${agencyConfig.email}`} className="text-blue-700 hover:underline">
                      {agencyConfig.email}
                    </a>
                  </p>
                  <p>
                    <strong>Hours:</strong> Monday – Friday, 9:00 AM – 5:00 PM CT
                  </p>
                </address>
              </div>
              <div className="bg-blue-900 text-white rounded-xl p-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold mb-2">Compare {carrierCount} Carriers With Zero Pressure</h3>
                  <p className="text-sm text-blue-100 leading-relaxed mb-4">
                    Get transparent side-by-side Oklahoma auto insurance quotes from a licensed Tulsa independent
                    agency—online or by phone.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/quote"
                    className="inline-block bg-white text-blue-900 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-50 transition-colors"
                  >
                    Get Free Quote
                  </Link>
                  <a
                    href={agencyConfig.google.hasMap}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-blue-800 text-white border border-blue-400/50 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors"
                  >
                    View Google Profile
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* 6 Visible SSR Trust & Agency FAQs */}
          <section id="about-faqs" className="scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions About Our Tulsa Agency
            </h2>
            <div className="space-y-3">
              {aboutFaqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  open={idx < 2}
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

          {/* Compact Sitewide Hub Links */}
          <CoveragePillarLinks variant="compact" />
          <TulsaCityHubLinks variant="compact" />
        </main>
      </div>
    </>
  );
}
