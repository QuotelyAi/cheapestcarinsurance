import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildHowToNode,
  buildServiceNode,
  buildWebPageNode,
  OKLAHOMA_STATE_WIKIDATA,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PATH = '/coverage/liability';
const PAGE_URL = toCanonicalUrl(PATH);

export const metadata: Metadata = buildMetadata({
  title: 'Oklahoma Liability Car Insurance (25/50/25 Minimum) | Tulsa Quotes',
  absoluteTitle: true,
  description: `Compare cheap Oklahoma 25/50/25 liability car insurance across ${carrierCount} carriers. Learn 47 O.S. § 7-601 minimums, OKIVS/UVED penalties & higher limits.`,
  path: PATH,
  keywords: [
    'liability car insurance oklahoma',
    'cheapest liability car insurance oklahoma',
    'oklahoma minimum car insurance requirements',
    '25/50/25 liability insurance tulsa',
    'oklahoma compulsory insurance law',
  ],
});

const HOWTO_STEPS = [
  {
    name: 'Confirm Your Oklahoma Liability Limit Tier',
    text: 'Decide whether Oklahoma\'s statutory 25/50/25 minimum fits an older paid-off car or if upgrading to 50/100/50 or 100/300/100 better protects your income and assets.',
  },
  {
    name: 'Compare 10 Oklahoma Carriers on Identical Limits',
    text: `Submit your Tulsa or Oklahoma garaging ZIP, vehicle VIN, and driver details to compare ${carrierCount} carriers—including GEICO, Progressive, Safeco, Mercury, Equity, and Bristol West—side by side.`,
  },
  {
    name: 'Decide on Uninsured Motorist & MedPay Add-Ons',
    text: 'Review Uninsured Motorist Bodily Injury (offered under 36 O.S. § 3636 unless rejected in writing) so an uninsured driver cannot leave you with uncovered hospital bills.',
  },
  {
    name: 'Bind Coverage & Verify Active OKIVS Reporting',
    text: 'Complete your initial payment to receive same-day digital Oklahoma ID cards and maintain continuous active status in the Oklahoma Insurance Verification System (OKIVS) to prevent UVED fines.',
  },
];

const LIABILITY_FAQS = [
  {
    question: 'What is the minimum liability coverage for car insurance in Oklahoma?',
    answer:
      'Under Oklahoma\'s Compulsory Insurance Law (47 O.S. § 7-601), every driver must carry at least 25/50/25 liability insurance: $25,000 for bodily injury or death of one person, $50,000 for bodily injury or death of two or more people in one accident, and $25,000 for property damage.',
  },
  {
    question: 'Who has the cheapest liability car insurance in Oklahoma?',
    answer:
      `The cheapest Oklahoma liability insurer varies by ZIP code, driving record, age, and prior coverage history. Clean-record drivers frequently find low rates with GEICO, Progressive, Mercury, or Safeco, while drivers with lapses or tickets often save with Equity, Bristol West, or Assurance America. Comparing all ${carrierCount} carriers verifies your lowest rate.`,
  },
  {
    question: 'What is the cheapest way to get liability car insurance in Tulsa?',
    answer:
      'Keep continuous coverage with no lapses, compare 10 Oklahoma carriers simultaneously instead of quoting a single insurer, pay in full or use paperless autopay when available, and check eligibility for safe-driver, multi-car, or telematics discounts.',
  },
  {
    question: 'What does liability car insurance cover—and what does it exclude?',
    answer:
      'Liability insurance pays the other party\'s medical bills, lost wages, legal defense fees, and vehicle or property repairs when you are legally at fault in an accident. It does NOT pay to repair your own vehicle, cover your own injuries, or cover hail, theft, or flood damage.',
  },
  {
    question: 'Is 50/100/50 or 100/300/100 liability worth the extra cost over 25/50/25?',
    answer:
      'Often yes. Because modern pickup trucks and SUVs regularly cost $45,000 to $70,000+, Oklahoma\'s $25,000 property damage minimum can be exceeded in a single multi-car crash—leaving you personally liable for the difference. Stepping up to 50/100/50 or 100/300/100 is frequently a modest monthly increase.',
  },
  {
    question: 'What happens if you drive without liability insurance in Oklahoma?',
    answer:
      'Driving uninsured in Oklahoma can trigger fines up to $250, up to 30 days in jail, driver\'s license and registration suspension, vehicle impoundment, Service Oklahoma reinstatement fees, and enrollment notices from the Oklahoma Uninsured Vehicle Enforcement Diversion (UVED) program.',
  },
  {
    question: 'Is my girlfriend or a friend covered if they drive my car under Oklahoma liability insurance?',
    answer:
      'Occasional permissive drivers who do not live in your household are generally covered by most standard Oklahoma policies, while regular household members or roommates must usually be listed on the policy (or explicitly excluded where permitted). Some non-standard named-driver policies only cover listed drivers—always verify your exact policy wording.',
  },
  {
    question: 'Can I carry liability-only car insurance if I have a car loan in Oklahoma?',
    answer:
      'No. Banks, credit unions, and leasing companies require both comprehensive and collision coverage ("full coverage") on financed or leased vehicles until the lien is released.',
  },
  {
    question: 'How does Oklahoma verify that my liability insurance is active?',
    answer:
      'Insurers report active policies electronically to the Oklahoma Insurance Verification System (OKIVS), which law enforcement and tag agencies check in real time. Drivers must also carry paper or digital proof of insurance in the vehicle.',
  },
  {
    question: 'Can I buy liability car insurance in Oklahoma if I do not own a car?',
    answer:
      'Yes. Drivers who borrow or rent cars—or need an SR-22 without owning a vehicle—can purchase an Oklahoma non-owner liability policy.',
  },
];

export default function LiabilityCoveragePage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PATH,
      name: 'Oklahoma Liability Car Insurance (25/50/25 Minimum Requirements)',
      description: `Compare cheap Oklahoma 25/50/25 liability car insurance across ${carrierCount} carriers and review statutory limits, exclusions, and OKIVS/UVED penalties.`,
      hasBreadcrumb: true,
      primaryImageId: SCHEMA_IDS.defaultImage,
      datePublished: '2026-12-29',
      dateModified: '2026-12-29',
      reviewedByFounder: true,
      speakableSelectors: ['h1', '.quick-answer'],
    }),
    buildBreadcrumbNode(PAGE_URL, [
      { name: 'Home', path: '/' },
      { name: 'Coverage Types', path: '/coverage' },
      { name: 'Liability Insurance', path: PATH },
    ]),
    buildServiceNode({
      pageUrl: PAGE_URL,
      name: 'Oklahoma 25/50/25 Liability Car Insurance Quotes',
      serviceType: 'Liability Auto Insurance',
      description: `Side-by-side comparison of Oklahoma 25/50/25, 50/100/50, and 100/300/100 liability auto insurance across ${carrierCount} carriers.`,
      areaServed: [{ '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA }],
    }),
    buildHowToNode({
      pageUrl: PAGE_URL,
      name: 'How to Buy & Verify Oklahoma Liability Car Insurance',
      description: 'Four steps to compare Oklahoma 25/50/25 liability quotes and stay compliant with OKIVS and UVED.',
      totalTime: 'PT5M',
      steps: HOWTO_STEPS.map((s, idx) => ({ ...s, anchorId: `step-${idx + 1}` })),
    }),
    buildFaqNode(PAGE_URL, LIABILITY_FAQS),
  ]);

  return (
    <>
      <JsonLd id="schema-page" data={graph} />

      <div className="min-h-screen bg-white">
        <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-blue-200">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link href="/coverage" className="hover:text-white">Coverage</Link></li>
                <li aria-hidden="true">/</li>
                <li className="text-white font-medium">Liability Car Insurance</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
                Liability Car Insurance in Tulsa &amp; Oklahoma (25/50/25 Guide)
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 mb-7 leading-relaxed">
                Compare state-minimum Oklahoma 25/50/25 liability insurance and higher 50/100/50 or 100/300/100 limits
                across {carrierCount} licensed carriers. Fast same-day OKIVS digital proof from an independent Tulsa agency
                (OK License #{agencyConfig.oklahomaLicenseNumber}).
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center"
                >
                  Compare {carrierCount} Liability Carriers
                </Link>
                <a
                  href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Call {agencyConfig.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        <article className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* 45-60w Featured Snippet Direct Answer Box */}
            <section
              aria-label="Quick Answer"
              className="quick-answer bg-blue-50 border-l-4 border-blue-700 rounded-r-xl p-6 shadow-sm"
              data-speakable="true"
            >
              <h2 className="text-lg font-bold text-blue-950 mb-2">
                What is the minimum car insurance required in Oklahoma?
              </h2>
              <p className="text-gray-800 leading-relaxed m-0">
                Oklahoma law (<strong>47 O.S. § 7-601</strong>) requires every registered driver to carry at least{' '}
                <strong>25/50/25 liability car insurance</strong>: <strong>$25,000</strong> bodily injury per person,{' '}
                <strong>$50,000</strong> bodily injury per accident, and <strong>$25,000</strong> property damage per
                accident. Liability pays for injuries and property damage you cause to others—not repairs to your own car.
              </p>
            </section>

            {/* Table 1: Oklahoma Statutory Limits vs Recommended Tiers */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Oklahoma 25/50/25 Minimum vs. Higher Liability Limits
              </h2>
              <p className="text-gray-600 mb-5">
                Understanding what each number in a split-limit Oklahoma liability policy covers helps prevent catastrophic
                out-of-pocket exposure after a Tulsa highway crash:
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Oklahoma 25/50/25 minimum liability limits compared with 50/100/50 and 100/300/100 coverage
                  </caption>
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Coverage Component</th>
                      <th scope="col" className="px-4 py-3 font-semibold">OK Minimum (25/50/25)</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Mid-Tier (50/100/50)</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Recommended (100/300/100)</th>
                      <th scope="col" className="px-4 py-3 font-semibold">What It Pays For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Bodily Injury (Per Person)</th>
                      <td className="px-4 py-3 text-gray-700">$25,000</td>
                      <td className="px-4 py-3 text-gray-700">$50,000</td>
                      <td className="px-4 py-3 text-gray-800 font-medium">$100,000</td>
                      <td className="px-4 py-3 text-gray-700">Medical bills, rehab &amp; lost wages for one injured person you hit</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Bodily Injury (Per Accident)</th>
                      <td className="px-4 py-3 text-gray-700">$50,000</td>
                      <td className="px-4 py-3 text-gray-700">$100,000</td>
                      <td className="px-4 py-3 text-gray-800 font-medium">$300,000</td>
                      <td className="px-4 py-3 text-gray-700">Total injury payout across all injured parties in one at-fault crash</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Property Damage (Per Accident)</th>
                      <td className="px-4 py-3 text-gray-700">$25,000</td>
                      <td className="px-4 py-3 text-gray-700">$50,000</td>
                      <td className="px-4 py-3 text-gray-800 font-medium">$100,000</td>
                      <td className="px-4 py-3 text-gray-700">Repairing/replacing other vehicles, fences, buildings, or utility poles</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Legal Defense Costs</th>
                      <td className="px-4 py-3 text-gray-700">Included</td>
                      <td className="px-4 py-3 text-gray-700">Included</td>
                      <td className="px-4 py-3 text-gray-800 font-medium">Included</td>
                      <td className="px-4 py-3 text-gray-700">Defense attorney fees if you are sued after a covered at-fault accident</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Your Own Vehicle Repairs</th>
                      <td className="px-4 py-3 text-red-700 font-medium">Not Covered</td>
                      <td className="px-4 py-3 text-red-700 font-medium">Not Covered</td>
                      <td className="px-4 py-3 text-red-700 font-medium">Not Covered</td>
                      <td className="px-4 py-3 text-gray-700">Requires <Link href="/coverage/full-coverage" className="text-blue-700 underline">Collision &amp; Comprehensive</Link></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* Table 2: Oklahoma Uninsured Driving Penalties & UVED */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Oklahoma Uninsured Driving Penalties, OKIVS &amp; UVED Rules
              </h2>
              <p className="text-gray-600 mb-5">
                Oklahoma enforces compulsory liability insurance through automated license-plate readers and the Oklahoma
                Insurance Verification System (OKIVS). Letting liability coverage lapse triggers steep penalties:
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Oklahoma penalties for driving without mandatory 25/50/25 liability car insurance
                  </caption>
                  <thead className="bg-gray-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Violation / Event</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Oklahoma Enforcement Agency</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Potential Consequences</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Driving Without Active Liability</th>
                      <td className="px-4 py-3 text-gray-700">Local Police / OHP / Service Oklahoma</td>
                      <td className="px-4 py-3 text-gray-700">Up to $250 fine, up to 30 days jail, license &amp; tag suspension, vehicle impoundment</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Automated UVED Camera Detection</th>
                      <td className="px-4 py-3 text-gray-700">Oklahoma UVED Program</td>
                      <td className="px-4 py-3 text-gray-700">Diversion notice requiring program fee + verified continuous 25/50/25 policy</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">At-Fault Crash While Uninsured</th>
                      <td className="px-4 py-3 text-gray-700">Service Oklahoma / Civil Court</td>
                      <td className="px-4 py-3 text-gray-700">Personal liability for all damages, mandatory license suspension &amp; <Link href="/coverage/sr22" className="text-blue-700 underline">SR-22 filing</Link></td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Coverage Lapse Between Policies</th>
                      <td className="px-4 py-3 text-gray-700">OKIVS / Insurer Underwriting</td>
                      <td className="px-4 py-3 text-gray-700">Loss of prior-insurance discount and higher surcharge tiers for 6–12 months</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* HowTo Ordered Steps */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                How to Get Cheap Liability Car Insurance in Oklahoma (4 Steps)
              </h2>
              <ol className="space-y-4">
                {HOWTO_STEPS.map((step, idx) => (
                  <li key={step.name} id={`step-${idx + 1}`} className="flex gap-4 bg-gray-50 border border-gray-200 rounded-xl p-5">
                    <span className="flex-shrink-0 w-9 h-9 rounded-full bg-blue-700 text-white font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold text-gray-900 text-lg mb-1">{step.name}</h3>
                      <p className="text-gray-700 leading-relaxed m-0">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {/* Visible SSR FAQs */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Oklahoma Liability Car Insurance FAQs
              </h2>
              <div className="space-y-4">
                {LIABILITY_FAQS.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed m-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <CoveragePillarLinks currentHref={PATH} title="Compare Related Oklahoma Auto Coverage Guides" />
            <TulsaCityHubLinks title="Local Liability Car Insurance Quotes by Oklahoma City" variant="compact" showStatewide />

            <footer className="border-t border-gray-200 pt-6 text-xs text-gray-500 space-y-2">
              <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
              <p>{oklahomaCompliance.disclosures.quoteAccuracy}</p>
            </footer>
          </div>
        </article>
      </div>
    </>
  );
}
