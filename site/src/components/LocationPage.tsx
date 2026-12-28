import Link from 'next/link';
import { agencyConfig, serviceAreas, oklahomaCompliance, carrierCount } from '@/lib/config';
import { cityDataMap } from '@/lib/cityData';

interface LocationPageProps {
  city: string;
  county: string;
  slug: string;
  driveTime: string;
}

const featuredGuides = [
  {
    href: '/blog/cheapest-auto-insurance-tulsa-online-quotes-2027',
    title: 'Cheapest Auto Insurance in Tulsa: How to Compare Online Quotes for 2027',
    summary: 'Step-by-step guide to comparing Oklahoma carriers online for liability and full coverage.',
  },
  {
    href: '/blog/cheap-auto-insurance-no-deposit-low-down-payment-tulsa',
    title: 'Low Down Payment & "No Deposit" Car Insurance in Tulsa: What Actually Exists',
    summary: 'How Oklahoma monthly payment plans and first-month down payments really work.',
  },
  {
    href: '/blog/same-day-car-insurance-online-oklahoma',
    title: 'Same-Day Car Insurance in Oklahoma: How to Get Covered Online Today',
    summary: 'What you need to bind personal auto coverage online and get digital proof of insurance fast.',
  },
  {
    href: '/blog/cheap-car-insurance-oklahoma-city-and-tulsa-rate-guide',
    title: 'Cheapest Car Insurance in Oklahoma City & Tulsa: Comparing Metro Rates',
    summary: 'How ZIP code, commute corridors, and weather risks influence 2026–2027 Oklahoma premiums.',
  },
];

export default function LocationPage({ city, county, slug }: LocationPageProps) {
  const cityData = cityDataMap[slug];
  const pageUrl = `https://cheapestcarinsurancetulsa.com/car-insurance-${slug}`;
  const faqs = cityData?.uniqueContent.faqQuestions ?? [
    {
      question: `What are the minimum car insurance limits in ${city}, Oklahoma?`,
      answer: `Oklahoma law requires personal auto drivers in ${city} to carry at least 25/50/25 liability coverage ($25,000 bodily injury per person, $50,000 per accident, and $25,000 property damage).`,
    },
    {
      question: `How can I compare car insurance quotes in ${city} online?`,
      answer: `You can request a free online quote through our licensed Oklahoma agency (License #${agencyConfig.oklahomaLicenseNumber}) to compare personal auto rates from ${carrierCount} carriers side by side.`,
    },
  ];

  // Clean WebPage + BreadcrumbList + FAQPage JSON-LD (no duplicate InsuranceAgency)
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `Cheap Car Insurance in ${city}, Oklahoma (2026–2027)`,
        description: `Compare 2026–2027 personal auto insurance rates in ${city}, OK from ${carrierCount} carriers. Fast online quotes for Oklahoma 25/50/25 liability and full coverage.`,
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
            name: `Car Insurance ${city}, OK`,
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center space-x-2 text-sm text-blue-200">
                <li><Link href="/" className="hover:text-white">Home</Link></li>
                <li>/</li>
                <li>Car Insurance {city}, OK</li>
              </ol>
            </nav>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Cheap Car Insurance in {city}, Oklahoma (2026–2027)
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Compare personal auto insurance rates from {carrierCount} carriers for {city} drivers online.
                Side-by-side Oklahoma 25/50/25 liability and full coverage quotes from a licensed agency serving {county} County (OK License #{agencyConfig.oklahomaLicenseNumber}).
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

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <h2>Personal Car Insurance for {city} Residents</h2>
              <p>
                Looking for affordable personal auto insurance in {city}, Oklahoma for 2026–2027? As a licensed
                independent Oklahoma insurance agency (License #{agencyConfig.oklahomaLicenseNumber}), we compare
                rates from {carrierCount} carriers online so {city} drivers can review liability and full coverage
                options side by side without calling multiple companies.
              </p>
              <p>
                Whether you live in {city} proper or anywhere in {county} County, you can{' '}
                <Link href="/quote" className="text-blue-600 hover:text-blue-700 font-medium">
                  start a fast online quote
                </Link>{' '}
                or preview ballpark costs with our{' '}
                <Link href="/estimate" className="text-blue-600 hover:text-blue-700 font-medium">
                  Oklahoma auto insurance estimator
                </Link>.
              </p>

              {cityData && (
                <>
                  <p>{cityData.uniqueContent.paragraph1}</p>
                  <p>{cityData.uniqueContent.paragraph2}</p>
                </>
              )}

              <h3>Why {city} Drivers Compare Quotes With Us</h3>
              <ul>
                <li><strong>Fast Online Quotes:</strong> Compare personal auto options online in minutes or call {agencyConfig.phone}</li>
                <li><strong>{carrierCount} Carrier Partners:</strong> Compare GEICO, Progressive, Safeco, Mercury, Bristol West, National General, Equity, Harbor, Falcon, and Assurance America</li>
                <li><strong>Oklahoma Licensed:</strong> Licensed by the Oklahoma Insurance Department (OK License #{agencyConfig.oklahomaLicenseNumber})</li>
                <li><strong>No Obligation:</strong> Review 25/50/25 liability and full coverage rates side by side before you bind</li>
              </ul>

              <h3>Oklahoma Car Insurance Requirements (25/50/25)</h3>
              <p>
                All {city} drivers must carry minimum personal auto liability insurance as required by Oklahoma law:
              </p>
              <ul>
                <li><strong>${oklahomaCompliance.minimumCoverage.bodilyInjuryPerPerson.toLocaleString()}</strong> per person for bodily injury</li>
                <li><strong>${oklahomaCompliance.minimumCoverage.bodilyInjuryPerAccident.toLocaleString()}</strong> per accident for bodily injury</li>
                <li><strong>${oklahomaCompliance.minimumCoverage.propertyDamage.toLocaleString()}</strong> for property damage</li>
              </ul>
              <p>
                This is commonly called &quot;25/50/25&quot; minimum liability coverage. Many {city} drivers
                choose higher liability limits or full coverage for stronger protection against severe Oklahoma
                weather and highway collisions, and we help you compare both options clearly.
              </p>

              <h3>Personal Auto Coverage Options for {city} Drivers</h3>
              <ul>
                <li><strong>25/50/25 Liability Insurance</strong> &ndash; Meets Oklahoma&apos;s legal minimum requirements</li>
                <li><strong>Full Coverage</strong> &ndash; Combines liability with comprehensive and collision coverage</li>
                <li><strong>Uninsured / Underinsured Motorist</strong> &ndash; Helps protect you if hit by an uninsured driver</li>
                <li><strong>SR-22 Filing Support</strong> &ndash; Electronic filing options for Oklahoma drivers who need proof of financial responsibility</li>
              </ul>

              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 my-8">
                <h4 className="text-blue-900 font-semibold mb-2">Serving {city} &amp; All of {county} County Online</h4>
                <p className="text-blue-800 mb-0">
                  Our licensed Oklahoma agency (OK License #{agencyConfig.oklahomaLicenseNumber}) helps drivers across {city} and {county} County compare personal auto coverage online or by phone at{' '}
                  <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`} className="text-blue-900 underline font-medium">
                    {agencyConfig.phone}
                  </a>.
                </p>
              </div>

              <h3>Frequently Asked Questions About {city} Car Insurance</h3>
              <div className="space-y-6 not-prose my-6">
                {faqs.map((faq, index) => (
                  <div key={index} className="bg-gray-50 p-5 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h4>
                    <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>

              <h3>2026–2027 Oklahoma Car Insurance Guides</h3>
              <p>
                Want to dig deeper before requesting a quote? Explore our latest Oklahoma auto insurance guides:
              </p>
              <ul>
                {featuredGuides.map((guide) => (
                  <li key={guide.href}>
                    <Link href={guide.href} className="text-blue-600 hover:text-blue-700 font-medium">
                      {guide.title}
                    </Link>{' '}
                    &ndash; {guide.summary}
                  </li>
                ))}
              </ul>

              <h2>Get Your {city} Car Insurance Quote Online</h2>
              <p>
                Ready to compare 2026–2027 car insurance rates in {city}?{' '}
                <Link href="/quote" className="text-blue-600 hover:text-blue-700 font-medium">
                  Request a free online quote
                </Link>, try our{' '}
                <Link href="/estimate" className="text-blue-600 hover:text-blue-700 font-medium">
                  instant rate estimator
                </Link>, or call{' '}
                <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}>{agencyConfig.phone}</a> to review
                personal auto options from {carrierCount} carriers.
              </p>
            </div>

            {/* CTA Box */}
            <div className="mt-12 bg-gray-50 rounded-xl p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Compare {carrierCount} Carriers for {city}, OK
              </h3>
              <p className="text-gray-600 mb-6">
                Fast online quotes for 25/50/25 liability &amp; full coverage. No obligation. Licensed Oklahoma agency (#{agencyConfig.oklahomaLicenseNumber}).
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

            {/* Other Service Areas */}
            <div className="mt-12 border-t pt-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Other Oklahoma Areas We Serve</h4>
              <div className="flex flex-wrap gap-3">
                {serviceAreas.primary
                  .filter(area => area.slug !== slug && area.slug !== 'tulsa')
                  .map(area => (
                    <Link
                      key={area.slug}
                      href={`/car-insurance-${area.slug}`}
                      className="text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded-full"
                    >
                      {area.city}
                    </Link>
                  ))}
                <Link href="/car-insurance-oklahoma-city" className="text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded-full">
                  Oklahoma City
                </Link>
                <Link href="/cheap-car-insurance-oklahoma" className="text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded-full">
                  Statewide Oklahoma
                </Link>
                <Link href="/" className="text-blue-600 hover:text-blue-700 text-sm bg-blue-50 px-3 py-1 rounded-full">
                  Tulsa
                </Link>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-8 text-sm text-gray-500 space-y-2">
              <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
              <p>{oklahomaCompliance.disclosures.quoteAccuracy}</p>
            </div>

            {/* Back Link */}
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
