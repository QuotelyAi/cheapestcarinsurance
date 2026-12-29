import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';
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

const PAGE_PATH = '/cheap-car-insurance-oklahoma';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Cheapest Car Insurance in Oklahoma (2026–2027) | Compare 10 Carriers',
  absoluteTitle: true,
  description:
    'Compare the cheapest car insurance across Oklahoma for 2026–2027. Side-by-side 25/50/25 liability, full coverage & SR-22 quotes from 10 Oklahoma-licensed carriers.',
  path: PAGE_PATH,
  keywords: [
    'cheapest car insurance oklahoma',
    'cheap car insurance in oklahoma',
    'affordable auto insurance oklahoma',
    'car insurance quotes oklahoma 2026',
    'oklahoma 25/50/25 liability insurance',
    'oklahoma car insurance laws uved',
  ],
});

const statewideSteps = [
  {
    anchorId: 'ok-step-1-compare',
    name: 'Compare 10 Oklahoma Carriers Side by Side',
    text: 'Start a free online quote or run our Oklahoma premium estimator to view multiple standard and non-standard insurers on the same coverage sheet.',
  },
  {
    anchorId: 'ok-step-2-tier',
    name: 'Choose Between 25/50/25 Minimum Liability & Full Coverage',
    text: 'Verify whether your vehicle has an active loan or lease requiring comprehensive and collision, or whether an older paid-off car qualifies for higher-limit liability plus uninsured motorist.',
  },
  {
    anchorId: 'ok-step-3-hail',
    name: 'Balance Oklahoma Hail Protection With Practical Deductibles',
    text: 'Compare $500 vs. $1,000 comprehensive and collision deductibles so severe Oklahoma spring storms never leave you underinsured or overpaying monthly.',
  },
  {
    anchorId: 'ok-step-4-discounts',
    name: 'Apply Eligible Discounts & Bind Without a Lapse',
    text: 'Stack multi-car, home/renters bundle, safe driver, defensive driving, good student, paperless, and telematics discounts—and keep continuous OKIVS verification active.',
  },
];

const faqs = [
  {
    question: 'Who has the cheapest car insurance rates in Oklahoma for 2026–2027?',
    answer: `No single insurance company is cheapest for every Oklahoma driver because each insurer weights ZIP codes, credit-based insurance scores, driving records, and vehicle types differently. Comparing quotes across ${carrierCount} carriers—such as GEICO, Progressive, Safeco, Mercury, Equity, Harbor, Bristol West, National General, Falcon, and Assurance America—is the most dependable way to identify your lowest rate.`,
  },
  {
    question: 'What is the legal minimum car insurance required in Oklahoma?',
    answer:
      'Oklahoma law requires at least 25/50/25 liability coverage on every registered vehicle: $25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage per accident. Uninsured motorist coverage must be offered by your insurer unless rejected in writing.',
  },
  {
    question: 'Why is car insurance so high in Oklahoma?',
    answer:
      'Oklahoma auto insurance rates are driven upward primarily by frequent spring hailstorms, straight-line winds, and tornadoes (increasing comprehensive claims), a relatively high rate of uninsured drivers on Oklahoma highways, and rising modern repair costs for sensor-equipped windshields, bumpers, and EV components.',
  },
  {
    question: 'Is it illegal to not have car insurance in Oklahoma?',
    answer:
      'Yes. Driving without active liability coverage in Oklahoma is a misdemeanor punishable by fines, court costs, license and registration suspension, vehicle impoundment, and Notices to Respond under Oklahoma’s UVED (Uninsured Vehicle Enforcement Diversion) license plate camera program.',
  },
  {
    question: 'Can I pause my car insurance in Oklahoma if I am not driving my car?',
    answer:
      'Not while the vehicle has active Oklahoma registration. Under Oklahoma compulsory insurance law, any vehicle with active tags must maintain liability insurance unless you submit an Affidavit of Non-Use to Service Oklahoma before removing liability coverage.',
  },
  {
    question: 'Can I use EBT or get free car insurance in Oklahoma?',
    answer:
      'No. EBT/SNAP benefits cannot pay auto insurance premiums, and Oklahoma does not operate a state-funded free car insurance program. Budget-conscious drivers typically lower costs most effectively by comparing non-standard minimum-liability carriers, driving a paid-off modest vehicle, and maintaining continuous insurance history.',
  },
  {
    question: 'Is my girlfriend, boyfriend, or friend covered if they drive my car in Oklahoma?',
    answer:
      'Occasional licensed drivers living outside your household are generally covered under permissive use on standard Oklahoma policies, unless your policy is a named-driver-only policy or excludes that person. Anyone living at your address or driving your vehicle regularly must be listed on the policy.',
  },
  {
    question: 'Which Oklahoma cities can get online car insurance quotes through your agency?',
    answer: `Our licensed Oklahoma independent agency (OK License #${agencyConfig.oklahomaLicenseNumber}) serves drivers in all 77 Oklahoma counties—including Tulsa, Oklahoma City, Broken Arrow, Norman, Edmond, Lawton, Moore, Midwest City, Owasso, Bixby, Jenks, Sand Springs, Sapulpa, Bartlesville, Stillwater, Enid, and rural communities.`,
  },
  {
    question: 'How fast can I get covered online and receive Oklahoma proof of insurance?',
    answer:
      'You can request quotes online in minutes. Once you select a carrier and bind your policy with a licensed Oklahoma agent, digital Oklahoma insurance ID cards (recognized by law enforcement and OKIVS) are typically delivered the same day.',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Cheapest Car Insurance in Oklahoma (2026–2027)',
    description:
      'Compare cheap car insurance across Oklahoma for 2026–2027 across 10 carriers. Includes Oklahoma metro rate factors, 25/50/25 & UVED laws, and 9 statewide FAQs.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2026-04-27',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer', "[data-speakable='true']"],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Cheapest Car Insurance Oklahoma', path: PAGE_PATH },
  ]),
  buildServiceNode({
    pageUrl: PAGE_URL,
    name: 'Oklahoma Statewide Personal Auto Insurance Comparison',
    serviceType: 'Auto Insurance',
    category: 'Auto Insurance',
    description: `Independent personal auto insurance rate comparison across ${carrierCount} licensed carriers for drivers in all 77 Oklahoma counties.`,
    areaServed: [
      { '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA },
      ...buildCityAreaServed('tulsa').slice(0, 3),
      ...buildCityAreaServed('oklahoma-city').slice(0, 3),
    ],
  }),
  buildHowToNode({
    pageUrl: PAGE_URL,
    name: 'How to Find Affordable Car Insurance in Oklahoma',
    description:
      'Four practical steps to compare Oklahoma carriers, select coverage tiers, balance hail deductibles, and stack discounts.',
    totalTime: 'PT10M',
    steps: statewideSteps,
  }),
  buildFaqNode(PAGE_URL, faqs),
]);

export default function CheapInsuranceOklahoma() {
  const cleanPhoneHref = `tel:+1${agencyConfig.phone.replace(/\D/g, '')}`;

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
              <li className="text-white font-medium">Cheapest Car Insurance Oklahoma</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Cheapest Car Insurance in Oklahoma (2026–2027)
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Compare personal auto insurance quotes from {carrierCount} carriers across all 77 Oklahoma counties. Licensed Oklahoma independent agency (OID License #{agencyConfig.oklahomaLicenseNumber}).
            </p>

            {/* Direct-Answer Featured Snippet Box */}
            <div
              className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 mb-8"
              data-speakable="true"
            >
              <p className="text-sm font-semibold uppercase tracking-wider text-blue-200 mb-1.5">
                Quick Answer: Cheapest Car Insurance in Oklahoma
              </p>
              <p className="text-white leading-relaxed">
                Oklahoma drivers legally need at least <strong>25/50/25 liability coverage</strong> ($25,000 bodily injury per person, $50,000 per accident, $25,000 property damage). Because rates vary sharply across Oklahoma ZIP codes, weather corridors, and driving profiles, comparing {carrierCount} standard and non-standard carriers side by side is the fastest way to lower your Oklahoma auto premium.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors text-center"
              >
                Get Your Free Oklahoma Quote
              </Link>
              <Link
                href="/estimate"
                className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
              >
                Estimate Your OK Rate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Table 1: Statewide Oklahoma City & Region Risk Comparison */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              How Auto Insurance Pricing Factors Differ Across Oklahoma Cities
            </h2>
            <p className="text-gray-600 mb-5">
              Where you garage your vehicle in Oklahoma affects crash frequency, theft claims, and severe storm exposure. Compare major Oklahoma metros and regions below:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Oklahoma City / Region</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Relative Rate Tier</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Primary Local Risk Drivers</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Smart Coverage Tip</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      <Link href="/car-insurance-oklahoma-city" className="text-blue-700 hover:underline">
                        Oklahoma City Metro
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-amber-800 font-semibold">Higher Metro Tier</td>
                    <td className="px-4 py-3 text-gray-600">I-35/I-40/I-44/I-235 congestion, frequent central OK hail, urban theft</td>
                    <td className="px-4 py-3 text-gray-600">Compare comp deductibles &amp; carry 25/50+ uninsured motorist</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      <Link href="/" className="text-blue-700 hover:underline">
                        Tulsa Metro
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-amber-800 font-semibold">Moderate–High Metro Tier</td>
                    <td className="px-4 py-3 text-gray-600">I-44, US-169, US-75, BA Expressway traffic + spring hailstorms</td>
                    <td className="px-4 py-3 text-gray-600">Shop all {carrierCount} carriers—Tulsa ZIP spreads are wide</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">
                      <Link href="/car-insurance-broken-arrow" className="text-blue-700 hover:underline">
                        Tulsa Suburbs (Broken Arrow, Bixby, Jenks, Owasso)
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-blue-800 font-semibold">Suburban Tier</td>
                    <td className="px-4 py-3 text-gray-600">Commuter highway traffic, multi-driver households, hail exposure</td>
                    <td className="px-4 py-3 text-gray-600">Bundle home + auto and apply multi-car / good-student discounts</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Norman, Edmond &amp; Moore</td>
                    <td className="px-4 py-3 text-blue-800 font-semibold">OKC Suburban Tier</td>
                    <td className="px-4 py-3 text-gray-600">Tornado/hail corridor, campus student traffic (OU/UCO), I-35 commute</td>
                    <td className="px-4 py-3 text-gray-600">Verify good-student &amp; away-at-school discounts</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Lawton, Stillwater, Enid &amp; Bartlesville</td>
                    <td className="px-4 py-3 text-green-800 font-semibold">Mid-Size City Tier</td>
                    <td className="px-4 py-3 text-gray-600">Lower traffic density; military/college profiles &amp; storm risk</td>
                    <td className="px-4 py-3 text-gray-600">Ask about military, student, and low-mileage discounts</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Rural Oklahoma Counties</td>
                    <td className="px-4 py-3 text-green-800 font-semibold">Generally Lowest Base Tier</td>
                    <td className="px-4 py-3 text-gray-600">Two-lane highway speeds, deer/wildlife strikes, severe weather</td>
                    <td className="px-4 py-3 text-gray-600">Keep comprehensive coverage for deer &amp; hail claims</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Oklahoma 25/50/25 Law & UVED Overview */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma Car Insurance Requirements (25/50/25) &amp; UVED Enforcement
            </h2>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-gray-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Oklahoma Rule</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Statutory Standard</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">What Drivers Must Know</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Minimum Liability (25/50/25)</td>
                    <td className="px-4 py-3 text-gray-700">$25k BI / $50k BI Acc / $25k PD</td>
                    <td className="px-4 py-3 text-gray-600">Mandatory on all registered vehicles; covers others’ losses when you are at fault</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Fault System</td>
                    <td className="px-4 py-3 text-gray-700">At-Fault (Tort), 51% Comparative Negligence</td>
                    <td className="px-4 py-3 text-gray-600">At-fault driver’s liability pays; drivers 51%+ at fault cannot recover from other party</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Uninsured Motorist (UM)</td>
                    <td className="px-4 py-3 text-gray-700">Optional (must reject in writing)</td>
                    <td className="px-4 py-3 text-gray-600">Protects you and passengers against uninsured and hit-and-run drivers</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">OKIVS &amp; UVED Program</td>
                    <td className="px-4 py-3 text-gray-700">Automated license-plate camera verification</td>
                    <td className="px-4 py-3 text-gray-600">Uninsured vehicles receive a UVED Notice to Respond; file Non-Use Affidavit if parked</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">SR-22 Financial Responsibility</td>
                    <td className="px-4 py-3 text-gray-700">Electronic filing to Service Oklahoma (often 3 yrs)</td>
                    <td className="px-4 py-3 text-gray-600">Required after certain suspensions/DUIs; any lapse triggers SR-26 notice</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 3: Our 10 Oklahoma Carriers */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              10 Oklahoma Carriers We Compare in One Quote
            </h2>
            <p className="text-gray-600 mb-5">
              Our independent agency contracts with both preferred national brands and Oklahoma non-standard specialists so you can compare clean-record, bundle, and high-risk/SR-22 tiers simultaneously:
            </p>
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm">
                <thead className="bg-blue-900 text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Carrier</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Typical Driver Fit in Oklahoma</th>
                    <th scope="col" className="px-4 py-3 text-left font-semibold">Notable Coverage / Program Strengths</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Progressive</td>
                    <td className="px-4 py-3 text-gray-700">Broad (clean record, bundles, SR-22)</td>
                    <td className="px-4 py-3 text-gray-600">Snapshot telematics, multi-policy bundles, electronic SR-22</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">GEICO</td>
                    <td className="px-4 py-3 text-gray-700">Preferred &amp; standard Oklahoma drivers</td>
                    <td className="px-4 py-3 text-gray-600">Military/federal employee discounts, DriveEasy app, strong digital ID</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Safeco Insurance</td>
                    <td className="px-4 py-3 text-gray-700">Homeowners &amp; multi-car families</td>
                    <td className="px-4 py-3 text-gray-600">Home + auto bundles, RightTrack telematics, diminishing deductible</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Mercury Insurance</td>
                    <td className="px-4 py-3 text-gray-700">Standard &amp; value-focused OK drivers</td>
                    <td className="px-4 py-3 text-gray-600">Competitive Oklahoma liability &amp; multi-policy options</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Equity Insurance</td>
                    <td className="px-4 py-3 text-gray-700">Budget liability, lapses &amp; Oklahoma non-standard</td>
                    <td className="px-4 py-3 text-gray-600">Regional Oklahoma focus, flexible monthly installments, SR-22</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Harbor Insurance</td>
                    <td className="px-4 py-3 text-gray-700">Non-standard &amp; minimum-liability drivers</td>
                    <td className="px-4 py-3 text-gray-600">Accessible underwriting for prior lapses or tickets</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Bristol West</td>
                    <td className="px-4 py-3 text-gray-700">High-risk, tickets, accidents &amp; SR-22</td>
                    <td className="px-4 py-3 text-gray-600">Farmers-affiliated non-standard underwriting, fast SR-22 filings</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">National General</td>
                    <td className="px-4 py-3 text-gray-700">Standard, non-standard &amp; SR-22</td>
                    <td className="px-4 py-3 text-gray-600">Allstate-affiliated carrier offering broad driver &amp; vehicle acceptance</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-gray-900">Falcon Insurance</td>
                    <td className="px-4 py-3 text-gray-700">Budget liability &amp; non-standard OK drivers</td>
                    <td className="px-4 py-3 text-gray-600">Straightforward state-minimum policies &amp; flexible down payments</td>
                  </tr>
                  <tr className="bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">Assurance America</td>
                    <td className="px-4 py-3 text-gray-700">Non-standard &amp; high-risk drivers</td>
                    <td className="px-4 py-3 text-gray-600">Options for drivers rebuilding insurance history</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 4-Step HowTo Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              How to Find Affordable Car Insurance in Oklahoma (4 Steps)
            </h2>
            <ol className="space-y-4">
              {statewideSteps.map((step, idx) => (
                <li
                  key={step.anchorId}
                  id={step.anchorId}
                  className="flex gap-4 items-start bg-gray-50 p-5 rounded-xl border border-gray-200"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{step.name}</h3>
                    <p className="text-gray-700 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Visible SSR FAQ Section */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Oklahoma Car Insurance Frequently Asked Questions
            </h2>
            <div className="space-y-5">
              {faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="bg-gray-50 rounded-xl border border-gray-200 p-6"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Final CTA */}
          <div className="bg-blue-900 text-white rounded-2xl p-8 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Compare {carrierCount} Oklahoma Carriers Online Today
            </h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Fast online 25/50/25 liability, full coverage, and SR-22 quotes statewide—or call{' '}
              <a href={cleanPhoneHref} className="underline font-semibold text-white">
                {agencyConfig.phone}
              </a>{' '}
              to speak with a licensed Oklahoma agent (OID #{agencyConfig.oklahomaLicenseNumber}).
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-block bg-white text-blue-900 px-8 py-3.5 rounded-lg font-bold hover:bg-blue-50 transition-colors"
              >
                Start Free Online Quote
              </Link>
              <Link
                href="/oklahoma-car-insurance-guide"
                className="inline-block bg-blue-700 text-white border border-blue-400 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-600 transition-colors"
              >
                Read Full Oklahoma Insurance Guide
              </Link>
            </div>
            <p className="text-xs text-blue-200 mt-5">
              {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}
            </p>
          </div>
        </div>
      </section>

      <CoveragePillarLinks />
      <TulsaCityHubLinks currentSlug="oklahoma" />
    </div>
  );
}
