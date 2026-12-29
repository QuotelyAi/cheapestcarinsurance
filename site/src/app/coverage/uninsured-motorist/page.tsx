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

const PATH = '/coverage/uninsured-motorist';
const PAGE_URL = toCanonicalUrl(PATH);

export const metadata: Metadata = buildMetadata({
  title: 'Uninsured Motorist Coverage Oklahoma (36 O.S. § 3636) | Tulsa',
  absoluteTitle: true,
  description: `Learn how Oklahoma Uninsured Motorist (UM/UIM) coverage works under 36 O.S. § 3636, stacking rules, hit-and-run claims & compare ${carrierCount} carriers.`,
  path: PATH,
  keywords: [
    'uninsured motorist coverage oklahoma',
    '36 os 3636 oklahoma uninsured motorist',
    'underinsured motorist oklahoma',
    'hit and run car insurance tulsa',
    'oklahoma umpi vs collision',
  ],
});

const HOWTO_STEPS = [
  {
    name: 'Call 911 & File a Tulsa Police or OHP Crash Report',
    text: 'An official police report is critical for any Oklahoma uninsured motorist or hit-and-run claim—especially to document that an unidentified or uninsured driver caused your injuries.',
  },
  {
    name: 'Document the Scene, Witnesses & Any License Plate Details',
    text: 'Photograph vehicle damage, road conditions, and injuries, and collect witness contact info immediately before leaving the scene.',
  },
  {
    name: 'Seek Prompt Medical Evaluation',
    text: 'Oklahoma UM/UIM coverage (36 O.S. § 3636) protects bodily injuries—prompt medical records link your injuries directly to the crash.',
  },
  {
    name: 'Report the Uninsured or Hit-and-Run Crash to Your Insurer',
    text: 'Notify your carrier promptly so your UM bodily injury adjuster (and collision adjuster for vehicle repairs) can open the claim and verify the other driver\'s insurance status.',
  },
  {
    name: 'Coordinate UM Bodily Injury With Collision & MedPay',
    text: 'Because Oklahoma UM applies to bodily injury (not property damage), use your collision coverage to repair your car while UM covers medical bills, lost wages, and pain and suffering.',
  },
];

const UM_FAQS = [
  {
    question: 'Is uninsured motorist coverage required in Oklahoma?',
    answer:
      'Under Oklahoma Statute 36 O.S. § 3636, auto insurance companies MUST offer and include Uninsured Motorist Bodily Injury (UMBI) coverage at limits matching your bodily injury liability unless you sign a specific statutory written rejection form.',
  },
  {
    question: 'Is uninsured motorist coverage worth it in Oklahoma?',
    answer:
      'Yes. Oklahoma consistently ranks among states with a significant share of uninsured and minimum-limit drivers despite the UVED enforcement program. Because UM also covers underinsured drivers (UIM) and hit-and-run injuries—and usually adds a modest monthly cost—most Tulsa agents strongly recommend keeping UM at least equal to your liability limits.',
  },
  {
    question: 'Does Oklahoma uninsured motorist coverage pay to repair my car?',
    answer:
      'No—and this is one of the biggest misconceptions in Oklahoma auto insurance. Under 36 O.S. § 3636, Oklahoma UM/UIM covers bodily injuries (medical expenses, lost wages, pain and suffering), NOT vehicle property damage. To repair your own car after an uninsured driver hits you in Oklahoma, you need Collision coverage.',
  },
  {
    question: 'How does Underinsured Motorist (UIM) work in Oklahoma?',
    answer:
      'In Oklahoma, Uninsured Motorist coverage automatically includes Underinsured Motorist protection. If an at-fault driver carries Oklahoma\'s $25,000 minimum liability but your hospital bills total $65,000, your Oklahoma UIM coverage can bridge the gap above the other driver\'s limit without reducing your recovery by their payout (subject to policy terms).',
  },
  {
    question: 'Does Oklahoma uninsured motorist cover hit-and-run accidents?',
    answer:
      'Yes, for bodily injuries. If an unidentified hit-and-run driver injures you or a passenger on a Tulsa road, Oklahoma UM bodily injury coverage responds once the incident is properly reported to law enforcement and your insurer.',
  },
  {
    question: 'How does UM stacking work on multi-vehicle Oklahoma policies?',
    answer:
      'Oklahoma law allows UM limits to stack across multiple vehicles if separate UM premiums are charged for each vehicle, unless the policy clearly charges a single non-stacked UM premium and complies with 36 O.S. § 3636 notice rules. Always review your declarations page with a licensed Oklahoma agent.',
  },
  {
    question: 'What happens if I sign the Oklahoma UM rejection form?',
    answer:
      'If you sign the written rejection form under 36 O.S. § 3636, you waive Uninsured and Underinsured Motorist bodily injury protection for everyone covered under that policy—and that written rejection typically carries forward on future renewals until you request UM in writing.',
  },
  {
    question: 'Does filing an uninsured motorist claim raise my car insurance rate in Oklahoma?',
    answer:
      'Under Oklahoma insurance rules (36 O.S. § 941), insurers generally cannot raise your auto rate solely because you were involved in a not-at-fault accident where you were not negligent. However, maintaining a clean overall record and comparing 10 carriers at renewal protects your rate.',
  },
  {
    question: 'Can I compare UM/UIM coverage costs across 10 Oklahoma carriers?',
    answer:
      `Yes. Our licensed Oklahoma agency (License #${agencyConfig.oklahomaLicenseNumber}) quotes ${carrierCount} carriers side by side so you can see the exact monthly difference for 25/50, 50/100, and 100/300 Uninsured Motorist coverage.`,
  },
];

export default function UninsuredMotoristPage() {
  const graph = buildGraph([
    buildWebPageNode({
      path: PATH,
      name: 'Uninsured & Underinsured Motorist Coverage in Oklahoma (36 O.S. § 3636)',
      description: `Understand Oklahoma Uninsured Motorist (UM/UIM) rules under 36 O.S. § 3636, hit-and-run claims, and compare ${carrierCount} carriers in Tulsa.`,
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
      { name: 'Uninsured Motorist', path: PATH },
    ]),
    buildServiceNode({
      pageUrl: PAGE_URL,
      name: 'Oklahoma Uninsured & Underinsured Motorist Auto Coverage',
      serviceType: 'Uninsured Motorist Auto Insurance',
      description: `Multi-carrier comparison of Oklahoma Uninsured and Underinsured Motorist (36 O.S. § 3636) coverage across ${carrierCount} carriers.`,
      areaServed: [{ '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA }],
    }),
    buildHowToNode({
      pageUrl: PAGE_URL,
      name: 'What to Do If Hit by an Uninsured Driver in Tulsa, OK',
      description: 'Five steps to protect your injury and property claims after a crash with an uninsured or hit-and-run driver in Oklahoma.',
      totalTime: 'PT15M',
      steps: HOWTO_STEPS.map((s, idx) => ({ ...s, anchorId: `step-${idx + 1}` })),
    }),
    buildFaqNode(PAGE_URL, UM_FAQS),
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
                <li className="text-white font-medium">Uninsured Motorist (UM/UIM)</li>
              </ol>
            </nav>
            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
                Uninsured Motorist Coverage in Oklahoma (36 O.S. § 3636 Guide)
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 mb-7 leading-relaxed">
                Protect yourself and your passengers from uninsured, underinsured, and hit-and-run drivers on Tulsa and
                Oklahoma roads. Learn how Oklahoma&apos;s written-rejection law works and compare UM/UIM pricing across{' '}
                {carrierCount} licensed carriers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center"
                >
                  Compare {carrierCount} Carriers With UM/UIM
                </Link>
                <a
                  href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Ask a Licensed Agent: {agencyConfig.phone}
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
                Is uninsured motorist coverage required in Oklahoma?
              </h2>
              <p className="text-gray-800 leading-relaxed m-0">
                Under <strong>Oklahoma Statute 36 O.S. § 3636</strong>, insurers must automatically include{' '}
                <strong>Uninsured &amp; Underinsured Motorist Bodily Injury (UM/UIM)</strong> on every Oklahoma auto
                policy unless you sign a <strong>written rejection form</strong>. In Oklahoma, UM protects your medical
                bills and lost wages—while <strong>Collision coverage</strong> is required to repair vehicle damage caused
                by an uninsured driver.
              </p>
            </section>

            {/* Table 1: UM/UIM vs Collision vs MedPay in Oklahoma */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Oklahoma UM/UIM vs. Collision vs. MedPay Comparison
              </h2>
              <p className="text-gray-600 mb-5">
                Many Oklahoma drivers assume Uninsured Motorist covers their damaged car. Use this matrix to prevent
                unexpected gaps after a hit-and-run or uninsured crash:
              </p>
              <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                  <caption className="sr-only">
                    Oklahoma uninsured motorist bodily injury compared with UMPD availability, collision, and MedPay
                  </caption>
                  <thead className="bg-blue-900 text-white">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Coverage Type</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Available in Oklahoma?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Mandatory or Written Rejection?</th>
                      <th scope="col" className="px-4 py-3 font-semibold">What It Covers After an Uninsured Crash</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Uninsured Motorist Bodily Injury (UMBI)</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (36 O.S. § 3636)</td>
                      <td className="px-4 py-3 text-gray-700">Included unless rejected in writing</td>
                      <td className="px-4 py-3 text-gray-700">Hospital bills, rehab, lost income &amp; pain/suffering from uninsured or hit-and-run drivers</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Underinsured Motorist (UIM)</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Combined w/ UM)</td>
                      <td className="px-4 py-3 text-gray-700">Included with Oklahoma UM</td>
                      <td className="px-4 py-3 text-gray-700">Pays injury costs above an at-fault driver&apos;s insufficient liability limits (e.g., 25/50)</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Uninsured Motorist Property Damage (UMPD)</th>
                      <td className="px-4 py-3 text-red-700 font-medium">Not standalone in OK</td>
                      <td className="px-4 py-3 text-gray-700">N/A</td>
                      <td className="px-4 py-3 text-gray-700">Oklahoma relies on <Link href="/coverage/full-coverage" className="text-blue-700 underline">Collision coverage</Link> to repair your vehicle</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Collision Coverage</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Optional / Lender)</td>
                      <td className="px-4 py-3 text-gray-700">Optional on paid-off cars</td>
                      <td className="px-4 py-3 text-gray-700">Repairs or replaces your car if struck by an uninsured or hit-and-run driver (minus deductible)</td>
                    </tr>
                    <tr className="hover:bg-gray-50">
                      <th scope="row" className="px-4 py-3 font-semibold text-gray-900">Medical Payments (MedPay)</th>
                      <td className="px-4 py-3 text-green-800 font-medium">Yes (Optional)</td>
                      <td className="px-4 py-3 text-gray-700">Optional</td>
                      <td className="px-4 py-3 text-gray-700">Immediate no-fault medical payments for ER/ambulance costs for you and passengers</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* HowTo Ordered Steps */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                What to Do If Hit by an Uninsured Driver in Tulsa (5 Steps)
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
                Oklahoma Uninsured Motorist (UM/UIM) FAQs
              </h2>
              <div className="space-y-4">
                {UM_FAQS.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed m-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            <CoveragePillarLinks currentHref={PATH} title="Compare Related Oklahoma Auto Coverage Guides" />
            <TulsaCityHubLinks title="Local Quotes With UM/UIM Across Tulsa Metro Cities" variant="compact" showStatewide />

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
