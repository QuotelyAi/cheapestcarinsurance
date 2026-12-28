import { Metadata } from 'next';
import Link from 'next/link';
import { agencyConfig, carrierCount, oklahomaCompliance, serviceAreas } from '@/lib/config';

export const metadata: Metadata = {
  title: {
    absolute: 'Cheapest Car Insurance Oklahoma (2026–2027) | Online Quotes',
  },
  description:
    'Compare cheap car insurance across Oklahoma for 2026–2027. Fast online quotes for 25/50/25 liability & full coverage from 10 carriers. Licensed OK agency.',
  keywords: [
    'cheap car insurance oklahoma',
    'affordable auto insurance oklahoma',
    'car insurance quotes oklahoma',
    'cheapest car insurance in oklahoma 2026',
    'oklahoma 25/50/25 liability insurance',
  ],
  openGraph: {
    title: 'Cheapest Car Insurance Oklahoma (2026–2027) | Online Quotes',
    description:
      'Compare cheap car insurance across Oklahoma for 2026–2027. Fast online quotes for 25/50/25 liability & full coverage from 10 carriers.',
    type: 'website',
  },
  alternates: {
    canonical: 'https://cheapestcarinsurancetulsa.com/cheap-car-insurance-oklahoma',
  },
};

const pageUrl = 'https://cheapestcarinsurancetulsa.com/cheap-car-insurance-oklahoma';

const faqs = [
  {
    question: 'What is the legal minimum car insurance in Oklahoma for 2026–2027?',
    answer:
      'Oklahoma requires all drivers to carry at least 25/50/25 liability insurance: $25,000 bodily injury per person, $50,000 bodily injury per accident, and $25,000 property damage per accident.',
  },
  {
    question: 'Which Oklahoma cities can get online car insurance quotes through your agency?',
    answer:
      'Our licensed Oklahoma agency (OK License #3003308992) provides online personal auto quotes statewide, including Tulsa, Oklahoma City, Broken Arrow, Norman, Edmond, Jenks, Bixby, Owasso, Sand Springs, Sapulpa, and rural Oklahoma counties.',
  },
  {
    question: 'How do I compare Oklahoma liability vs. full coverage rates?',
    answer:
      'Start a free online quote or use our instant estimator to compare Oklahoma 25/50/25 minimum liability alongside comprehensive and collision full coverage across 10 carriers side by side.',
  },
  {
    question: 'How fast can I get covered online in Oklahoma?',
    answer:
      'You can request quotes online in minutes. Once you select a carrier and complete your initial payment with a licensed agent, digital Oklahoma proof of insurance is often available the same day.',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      url: pageUrl,
      name: 'Cheapest Car Insurance in Oklahoma (2026–2027)',
      description:
        'Compare cheap car insurance across Oklahoma for 2026–2027. Fast online quotes for 25/50/25 liability and full coverage from 10 carriers.',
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
          name: 'Car Insurance Oklahoma',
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

export default function CheapInsuranceOklahoma() {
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
                <li>Car Insurance Oklahoma</li>
              </ol>
            </nav>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Cheapest Car Insurance Across Oklahoma (2026–2027)
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Compare personal auto insurance quotes from {carrierCount} carriers statewide. Fast online comparison for Oklahoma 25/50/25 liability and full coverage from a licensed agency (OK License #{agencyConfig.oklahomaLicenseNumber}).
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
              <h2>Personal Car Insurance Rates Across Oklahoma</h2>
              <p>
                Oklahoma drivers see wide differences in auto insurance pricing depending on ZIP code, driving record, vehicle type, and severe weather risk. Our licensed independent Oklahoma agency (License #{agencyConfig.oklahomaLicenseNumber}) compares personal auto quotes from {carrierCount} carriers—including GEICO, Progressive, Safeco, Mercury, Bristol West, National General, Equity, Harbor, Falcon, and Assurance America.
              </p>

              <h3>Why Car Insurance Rates Differ Across Oklahoma</h3>
              <ul>
                <li><strong>Tulsa Metro:</strong> Highway corridors like I-44, US-169, and US-75 plus spring hail exposure create notable pricing differences between carriers.</li>
                <li><strong>Oklahoma City Metro:</strong> Higher traffic density along I-35, I-40, and I-235 and severe weather history make comparing multiple insurers essential.</li>
                <li><strong>Tulsa &amp; OKC Suburbs:</strong> Communities such as Broken Arrow, Jenks, Bixby, Owasso, Edmond, and Norman often see distinct rating tiers compared to urban cores.</li>
                <li><strong>Rural Oklahoma Counties:</strong> Lower traffic density can help reduce collision frequency, though highway speeds, hail, and animal strikes still affect comprehensive coverage.</li>
              </ul>

              <h3>Oklahoma Minimum Car Insurance Requirements (25/50/25)</h3>
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8">
                <p className="text-blue-900 mb-0">
                  Oklahoma law requires personal auto liability coverage of at least{' '}
                  <strong>${oklahomaCompliance.minimumCoverage.bodilyInjuryPerPerson.toLocaleString()}</strong> bodily injury per person /{' '}
                  <strong>${oklahomaCompliance.minimumCoverage.bodilyInjuryPerAccident.toLocaleString()}</strong> bodily injury per accident /{' '}
                  <strong>${oklahomaCompliance.minimumCoverage.propertyDamage.toLocaleString()}</strong> property damage (25/50/25).
                </p>
              </div>

              <h3>How to Find Affordable Car Insurance in Oklahoma</h3>
              <ol>
                <li><strong>Compare Multiple Carriers Online:</strong> Start a <Link href="/quote" className="text-blue-600 hover:text-blue-700 font-medium">free online quote</Link> or preview options with our <Link href="/estimate" className="text-blue-600 hover:text-blue-700 font-medium">Oklahoma rate estimator</Link>.</li>
                <li><strong>Evaluate 25/50/25 Liability vs. Full Coverage:</strong> Match your coverage tier to whether your vehicle is financed, leased, or paid off.</li>
                <li><strong>Review Available Discounts:</strong> Check eligibility for safe-driver records, multi-vehicle policies, home or renters bundling, telematics programs, paperless billing, and auto-pay (discount availability varies by carrier).</li>
                <li><strong>Choose Practical Deductibles:</strong> Compare $500 vs. $1,000 comprehensive and collision deductibles to balance monthly cost against out-of-pocket risk.</li>
              </ol>

              <h3>Frequently Asked Questions About Oklahoma Car Insurance</h3>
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

              <h2>Get Your Oklahoma Car Insurance Quote Online</h2>
              <p>
                Compare personal auto rates from {carrierCount} carriers serving drivers statewide. Start your quote online or call us at{' '}
                <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}>{agencyConfig.phone}</a>.
              </p>
            </div>

            <div className="mt-12 bg-gray-50 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Compare {carrierCount} Carriers Across Oklahoma</h3>
              <p className="text-gray-600 mb-6">
                Fast online 25/50/25 liability &amp; full coverage quotes. Licensed Oklahoma agency (#{agencyConfig.oklahomaLicenseNumber}).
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

            <div className="mt-12 border-t pt-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Explore Oklahoma City &amp; Tulsa Area Pages</h4>
              <div className="flex flex-wrap gap-3">
                <Link href="/car-insurance-oklahoma-city" className="text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded-full">
                  Oklahoma City
                </Link>
                {serviceAreas.primary
                  .filter(area => area.slug !== 'tulsa')
                  .map(area => (
                    <Link
                      key={area.slug}
                      href={`/car-insurance-${area.slug}`}
                      className="text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded-full"
                    >
                      {area.city}
                    </Link>
                  ))}
                <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded-full">
                  Tulsa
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
