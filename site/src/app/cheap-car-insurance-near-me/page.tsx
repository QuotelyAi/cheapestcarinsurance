import { Metadata } from 'next';
import Link from 'next/link';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';

export const metadata: Metadata = {
  title: {
    absolute: 'Cheap Car Insurance Near Me in OK (2026–2027) | Online Quotes',
  },
  description:
    'Compare cheap car insurance near you in Oklahoma for 2026–2027. Side-by-side 25/50/25 liability & full coverage quotes from 10 carriers online in minutes.',
  keywords: [
    'cheap car insurance near me',
    'affordable auto insurance near me oklahoma',
    'car insurance quotes near me',
    '25/50/25 liability car insurance oklahoma',
    'online car insurance quotes oklahoma',
  ],
  openGraph: {
    title: 'Cheap Car Insurance Near Me in OK (2026–2027) | Online Quotes',
    description:
      'Compare cheap car insurance near you in Oklahoma for 2026–2027. Fast online 25/50/25 liability & full coverage quotes from 10 carriers.',
    type: 'website',
  },
  alternates: {
    canonical: 'https://cheapestcarinsurancetulsa.com/cheap-car-insurance-near-me',
  },
};

const pageUrl = 'https://cheapestcarinsurancetulsa.com/cheap-car-insurance-near-me';

const faqs = [
  {
    question: 'How do I find the cheapest car insurance near me in Oklahoma for 2026–2027?',
    answer:
      'Comparing personal auto quotes from multiple Oklahoma-licensed carriers at the same coverage limits is the fastest way to find competitive rates. Our independent agency compares 10 carriers online so you can review 25/50/25 liability and full coverage side by side.',
  },
  {
    question: 'What is Oklahoma\'s minimum car insurance requirement?',
    answer:
      'Oklahoma law requires personal auto drivers to carry at least 25/50/25 liability insurance: $25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage liability.',
  },
  {
    question: 'Can I compare quotes and get proof of insurance online the same day?',
    answer:
      'Yes. You can start a free online quote in minutes, compare carriers with a licensed Oklahoma agent (License #3003308992), and in many cases receive digital Oklahoma proof of insurance the same day your policy binds.',
  },
  {
    question: 'Does a "no deposit" car insurance policy exist in Oklahoma?',
    answer:
      'Oklahoma insurers require an initial payment (typically your first month\'s premium) to activate a policy. However, comparing 10 carriers online helps you find lower down payment plans and flexible monthly billing options.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: 'Cheap Car Insurance Near Me in Oklahoma (2026–2027)',
      description:
        'Compare cheap car insurance near you in Oklahoma for 2026–2027. Fast online quotes for 25/50/25 liability and full coverage from 10 carriers.',
      inLanguage: 'en-US',
      isPartOf: {
        '@id': 'https://cheapestcarinsurancetulsa.com/#website',
      },
      about: {
        '@id': 'https://cheapestcarinsurancetulsa.com/#organization',
      },
      breadcrumb: {
        '@id': `${pageUrl}#breadcrumb`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://cheapestcarinsurancetulsa.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Cheap Car Insurance Near Me',
          item: pageUrl,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function CheapInsuranceNearMe() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen">
        <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center space-x-2 text-sm text-blue-200">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li>/</li>
                <li>Cheap Car Insurance Near Me</li>
              </ol>
            </nav>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Cheap Car Insurance Near You in Oklahoma (2026–2027)
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Compare personal auto insurance rates from {carrierCount} carriers online. Fast quotes for Oklahoma 25/50/25 liability and full coverage from a licensed independent agency (OK License #{agencyConfig.oklahomaLicenseNumber}).
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center"
                >
                  Get Your Free Online Quote
                </Link>
                <Link
                  href="/estimate"
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Estimate Your Rate
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2>How to Compare Cheap Car Insurance Near You for 2026–2027</h2>
              <p>
                Searching for cheap car insurance near you doesn&apos;t require calling carrier after carrier. Our licensed Oklahoma independent agency (License #{agencyConfig.oklahomaLicenseNumber}) compares personal auto rates from {carrierCount} carriers online—so you can compare 25/50/25 liability and full coverage side by side in minutes.
              </p>

              <h3>Why Shop Through a Licensed Independent Oklahoma Agency?</h3>
              <p>
                Unlike single-carrier companies, an independent agency helps you compare multiple insurers using Oklahoma-specific underwriting factors like ZIP code weather exposure, commute corridors, and discount eligibility:
              </p>
              <ul>
                <li><strong>{carrierCount} Carrier Options:</strong> Compare GEICO, Progressive, Safeco, Mercury, Bristol West, National General, Equity, Harbor, Falcon, and Assurance America</li>
                <li><strong>Fast Online Quotes:</strong> Start online via our <Link href="/quote" className="text-blue-600 hover:text-blue-700 font-medium">quote form</Link> or preview ballpark pricing in our <Link href="/estimate" className="text-blue-600 hover:text-blue-700 font-medium">rate estimator</Link></li>
                <li><strong>Oklahoma Expertise:</strong> Licensed agents familiar with Oklahoma 25/50/25 rules, Service Oklahoma verification, and SR-22 filings</li>
                <li><strong>No Obligation:</strong> Review coverage limits, deductibles, and payment options clearly before you decide</li>
              </ul>

              <h3>5 Steps to Lower Your Car Insurance Cost</h3>
              <ol>
                <li><strong>Compare Multiple Carriers:</strong> Rates for the exact same driver can differ substantially from one insurer to another.</li>
                <li><strong>Match Coverage to Your Vehicle:</strong> Minimum 25/50/25 liability satisfies Oklahoma law, while full coverage (comprehensive + collision) protects financed vehicles and guards against hail or collision losses.</li>
                <li><strong>Adjust Deductibles Thoughtfully:</strong> Choosing a higher comprehensive or collision deductible typically lowers your monthly premium, provided you are comfortable covering the deductible if a claim occurs.</li>
                <li><strong>Check Eligible Discounts:</strong> Ask about clean-driving records, multi-vehicle policies, bundling auto with home or renters insurance, paperless billing, auto-pay, and usage-based telematics programs.</li>
                <li><strong>Avoid Coverage Lapses:</strong> Maintaining continuous insurance history generally helps you qualify for more competitive tiers at renewal.</li>
              </ol>

              <h3>Why Car Insurance Rates Vary by ZIP Code</h3>
              <ul>
                <li><strong>Traffic &amp; Collision Frequency:</strong> Major corridors like I-44, I-35, US-169, and US-75 experience higher accident density.</li>
                <li><strong>Severe Weather &amp; Hail Exposure:</strong> Oklahoma hailstorms and wind events influence comprehensive coverage pricing.</li>
                <li><strong>Vehicle Repair &amp; Theft Trends:</strong> Local repair labor rates and theft statistics affect comprehensive and collision costs.</li>
                <li><strong>Carrier Appetite:</strong> Each insurance company prices specific Oklahoma ZIP codes and driver profiles differently.</li>
              </ul>

              <h3>Personal Auto Coverage Options Explained</h3>
              <ul>
                <li><strong>Liability Insurance (25/50/25 Minimum):</strong> Covers bodily injury and property damage you cause to others.</li>
                <li><strong>Comprehensive Coverage:</strong> Helps cover non-collision losses such as hail, severe storms, theft, vandalism, and animal strikes.</li>
                <li><strong>Collision Coverage:</strong> Helps pay to repair or replace your vehicle after an accident, regardless of fault.</li>
                <li><strong>Uninsured / Underinsured Motorist:</strong> Helps protect you and your passengers if hit by an uninsured or underinsured driver on Oklahoma roads.</li>
                <li><strong>Medical Payments (MedPay):</strong> Helps pay medical bills for you and your passengers after a covered accident.</li>
              </ul>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8">
                <h4 className="text-blue-900 font-semibold mb-2">Oklahoma Minimum Liability Requirements (25/50/25)</h4>
                <p className="text-blue-800 mb-0">
                  All Oklahoma drivers must carry at least ${oklahomaCompliance.minimumCoverage.bodilyInjuryPerPerson.toLocaleString()} bodily injury per person, ${oklahomaCompliance.minimumCoverage.bodilyInjuryPerAccident.toLocaleString()} bodily injury per accident, and ${oklahomaCompliance.minimumCoverage.propertyDamage.toLocaleString()} property damage liability (25/50/25), along with valid proof of insurance.
                </p>
              </div>

              <h3>Frequently Asked Questions</h3>
              <div className="space-y-6 not-prose my-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h4>
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>

              <h3>Helpful 2026–2027 Oklahoma Car Insurance Guides</h3>
              <ul>
                <li>
                  <Link href="/blog/cheapest-auto-insurance-tulsa-online-quotes-2027" className="text-blue-600 hover:text-blue-700 font-medium">
                    Cheapest Auto Insurance in Tulsa: How to Compare Online Quotes for 2027
                  </Link>
                </li>
                <li>
                  <Link href="/blog/cheap-auto-insurance-no-deposit-low-down-payment-tulsa" className="text-blue-600 hover:text-blue-700 font-medium">
                    Low Down Payment &amp; &quot;No Deposit&quot; Car Insurance in Tulsa: What Actually Exists
                  </Link>
                </li>
                <li>
                  <Link href="/blog/same-day-car-insurance-online-oklahoma" className="text-blue-600 hover:text-blue-700 font-medium">
                    Same-Day Car Insurance in Oklahoma: How to Get Covered Online Today
                  </Link>
                </li>
                <li>
                  <Link href="/blog/cheap-car-insurance-oklahoma-city-and-tulsa-rate-guide" className="text-blue-600 hover:text-blue-700 font-medium">
                    Cheapest Car Insurance in Oklahoma City &amp; Tulsa: Comparing Metro Rates
                  </Link>
                </li>
              </ul>

              <h2>Compare Cheap Car Insurance Near You Today</h2>
              <p>
                Get fast online personal auto quotes from {carrierCount} carriers serving Tulsa, Oklahoma City, and communities across Oklahoma—or call <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}>{agencyConfig.phone}</a> to speak with a licensed Oklahoma agent.
              </p>
            </div>

            <div className="mt-12 bg-gray-50 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Compare {carrierCount} Carriers Online</h3>
              <p className="text-gray-600 mb-6">
                Free 2026–2027 Oklahoma car insurance quotes. No obligation. Licensed Oklahoma agency (#{agencyConfig.oklahomaLicenseNumber}).
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/quote"
                  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Start Free Online Quote
                </Link>
                <Link
                  href="/estimate"
                  className="inline-block bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                >
                  Try Rate Estimator
                </Link>
              </div>
            </div>

            <div className="mt-8 text-sm text-gray-500 space-y-2">
              <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
              <p>{oklahomaCompliance.disclosures.quoteAccuracy}</p>
            </div>

            <div className="mt-8">
              <Link href="/" className="text-blue-600 hover:text-blue-700">
                &larr; Back to Home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
