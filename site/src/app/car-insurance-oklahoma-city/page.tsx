import { Metadata } from 'next';
import Link from 'next/link';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';

export const metadata: Metadata = {
  title: {
    absolute: 'Cheap Car Insurance Oklahoma City (2026–2027) | Online Quotes',
  },
  description:
    'Compare Oklahoma City car insurance rates for 2026–2027 across 10 carriers. Fast online quotes for 25/50/25 liability & full coverage in OKC, Edmond & Norman.',
  keywords: [
    'cheap car insurance oklahoma city',
    'affordable auto insurance okc',
    'car insurance quotes oklahoma city 2026',
    'oklahoma city 25/50/25 liability insurance',
    'auto insurance okc online quotes',
  ],
  openGraph: {
    title: 'Cheap Car Insurance Oklahoma City (2026–2027) | Online Quotes',
    description:
      'Compare Oklahoma City car insurance rates for 2026–2027 across 10 carriers. Fast online 25/50/25 liability & full coverage quotes.',
    type: 'website',
  },
  alternates: {
    canonical: 'https://cheapestcarinsurancetulsa.com/car-insurance-oklahoma-city',
  },
};

const pageUrl = 'https://cheapestcarinsurancetulsa.com/car-insurance-oklahoma-city';

const faqs = [
  {
    question: 'How do Oklahoma City drivers find cheap car insurance in 2026–2027?',
    answer:
      'Because OKC metro ZIP codes vary widely in traffic density and hail history, comparing 10 Oklahoma carriers side by side online—at the exact same liability limits and deductibles—is the most effective way to spot competitive personal auto pricing.',
  },
  {
    question: 'What are the minimum auto insurance requirements in Oklahoma City?',
    answer:
      'Oklahoma City drivers must carry at least Oklahoma\'s 25/50/25 minimum liability coverage: $25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage per accident.',
  },
  {
    question: 'Is comprehensive coverage important in Oklahoma City?',
    answer:
      'Yes. Oklahoma City frequently experiences spring hailstorms, high winds, and severe weather, along with metro theft risks. Comprehensive coverage helps protect against weather, glass, and theft damage subject to your chosen deductible.',
  },
  {
    question: 'Can I compare OKC car insurance quotes online without visiting an office?',
    answer:
      'Yes. Our licensed Oklahoma independent agency (OK License #3003308992) serves drivers across Oklahoma City, Edmond, Norman, Moore, and Midwest City online and by phone, with digital proof of insurance available once a policy binds.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: 'Cheap Car Insurance in Oklahoma City (2026–2027)',
      description:
        'Compare Oklahoma City personal auto insurance rates for 2026–2027 across 10 carriers. Fast online quotes for 25/50/25 liability and full coverage.',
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
          name: 'Car Insurance Oklahoma City',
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

export default function CheapInsuranceOKC() {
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
                <li>Car Insurance Oklahoma City</li>
              </ol>
            </nav>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Cheap Car Insurance in Oklahoma City (2026–2027)
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Compare personal auto insurance rates from {carrierCount} carriers for OKC drivers online. Fast 25/50/25 liability and full coverage quotes across Oklahoma City, Norman, Edmond, Moore, and Midwest City (OK License #{agencyConfig.oklahomaLicenseNumber}).
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/quote" className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center">
                  Get Your Free Online Quote
                </Link>
                <Link href="/estimate" className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center">
                  Estimate Your Rate
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2>Personal Car Insurance for Oklahoma City Residents</h2>
              <p>
                Looking for affordable personal auto insurance in Oklahoma City for 2026–2027? Our licensed independent Oklahoma agency (License #{agencyConfig.oklahomaLicenseNumber}) compares rates from {carrierCount} carriers online so OKC drivers can weigh liability and full coverage options side by side.
              </p>

              <h3>Why Oklahoma City Drivers Compare With an Independent Agency</h3>
              <ul>
                <li><strong>Compare {carrierCount} Carriers Online:</strong> Review options from Progressive, GEICO, Safeco, Mercury, Bristol West, National General, Equity, Harbor, Falcon, and Assurance America</li>
                <li><strong>OKC Metro Awareness:</strong> We help drivers compare coverage for I-35, I-40, I-44, and I-235 commutes and severe Oklahoma weather risks</li>
                <li><strong>Oklahoma Licensed:</strong> Licensed by the Oklahoma Insurance Department (OK License #{agencyConfig.oklahomaLicenseNumber})</li>
                <li><strong>Fast Online Quotes:</strong> Start via our <Link href="/quote" className="text-blue-600 hover:text-blue-700 font-medium">online quote form</Link> or preview ballpark pricing with our <Link href="/estimate" className="text-blue-600 hover:text-blue-700 font-medium">rate estimator</Link></li>
              </ul>

              <h3>How Oklahoma City Conditions Affect Auto Insurance Rates</h3>
              <ul>
                <li><strong>Major Highway Corridors:</strong> High traffic volume along I-35, I-40, and I-235 contributes to collision frequency across the OKC metro.</li>
                <li><strong>Urban vs. Suburban ZIP Codes:</strong> Central OKC ZIP codes often price differently than surrounding suburbs such as Edmond, Norman, Yukon, and Moore.</li>
                <li><strong>Severe Weather &amp; Hail:</strong> Central Oklahoma&apos;s hail and windstorm exposure makes comparing comprehensive coverage deductibles important.</li>
                <li><strong>Theft &amp; Repair Costs:</strong> Local vehicle theft trends and repair labor rates factor into comprehensive and collision premiums.</li>
              </ul>

              <h3>Oklahoma Car Insurance Requirements (25/50/25)</h3>
              <ul>
                <li><strong>${oklahomaCompliance.minimumCoverage.bodilyInjuryPerPerson.toLocaleString()}</strong> per person bodily injury liability</li>
                <li><strong>${oklahomaCompliance.minimumCoverage.bodilyInjuryPerAccident.toLocaleString()}</strong> per accident bodily injury liability</li>
                <li><strong>${oklahomaCompliance.minimumCoverage.propertyDamage.toLocaleString()}</strong> property damage liability</li>
              </ul>

              <h3>Personal Auto Coverage Options for OKC Drivers</h3>
              <ul>
                <li><strong>Liability Insurance (25/50/25)</strong> &ndash; Meets Oklahoma&apos;s legal minimum requirements</li>
                <li><strong>Full Coverage</strong> &ndash; Combines liability with comprehensive and collision protection</li>
                <li><strong>Comprehensive Coverage</strong> &ndash; Helps protect against hail, windstorms, theft, vandalism, and glass damage</li>
                <li><strong>Uninsured / Underinsured Motorist</strong> &ndash; Helps protect you if struck by an uninsured driver</li>
                <li><strong>SR-22 Insurance</strong> &ndash; Electronic filing support for Oklahoma drivers who require financial responsibility certification</li>
              </ul>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8">
                <h4 className="text-blue-900 font-semibold mb-2">Serving All of the OKC Metro Online</h4>
                <p className="text-blue-800 mb-0">
                  We help personal auto drivers across Oklahoma City, Norman, Edmond, Moore, Yukon, and Midwest City compare {carrierCount} carriers online or by phone at{' '}
                  <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`} className="text-blue-900 underline font-medium">
                    {agencyConfig.phone}
                  </a>{' '}
                  (OK License #{agencyConfig.oklahomaLicenseNumber}).
                </p>
              </div>

              <h3>Common Discounts to Ask About in Oklahoma City</h3>
              <ul>
                <li>Good driver / accident-free record discounts</li>
                <li>Multi-policy bundling when combining personal auto with home or renters coverage</li>
                <li>Usage-based telematics programs for low-mileage or safe-driving habits</li>
                <li>Multi-vehicle household discounts and vehicle safety features</li>
                <li>Paperless billing, auto-pay, and paid-in-full billing options</li>
              </ul>
              <p className="text-sm text-gray-600">
                Discount availability and eligibility vary by insurance carrier and individual underwriting.
              </p>

              <h3>Frequently Asked Questions About Oklahoma City Car Insurance</h3>
              <div className="space-y-6 not-prose my-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h4>
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>

              <h3>2026–2027 Oklahoma Car Insurance Guides</h3>
              <ul>
                <li>
                  <Link href="/blog/cheap-car-insurance-oklahoma-city-and-tulsa-rate-guide" className="text-blue-600 hover:text-blue-700 font-medium">
                    Cheapest Car Insurance in Oklahoma City &amp; Tulsa: Comparing Metro Rates
                  </Link>
                </li>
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
              </ul>

              <h2>Get Your Oklahoma City Car Insurance Quote Online</h2>
              <p>
                Ready to compare 2026–2027 personal auto rates in OKC? Start your{' '}
                <Link href="/quote" className="text-blue-600 hover:text-blue-700 font-medium">free online quote</Link>, try our{' '}
                <Link href="/estimate" className="text-blue-600 hover:text-blue-700 font-medium">rate estimator</Link>, or call{' '}
                <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}>{agencyConfig.phone}</a>.
              </p>
            </div>

            <div className="mt-12 bg-gray-50 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Compare {carrierCount} Carriers for OKC</h3>
              <p className="text-gray-600 mb-6">
                Fast online quotes for 25/50/25 liability &amp; full coverage. Licensed Oklahoma agency (#{agencyConfig.oklahomaLicenseNumber}).
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/quote" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                  Start Free Online Quote
                </Link>
                <Link href="/estimate" className="inline-block bg-white text-blue-600 border-2 border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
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
