import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import { agencyConfig, oklahomaCompliance, carrierCount } from '@/lib/config';
import { cityDataMap } from '@/lib/cityData';
import {
  buildBreadcrumbNode,
  buildCityAreaServed,
  buildFaqNode,
  buildGraph,
  buildHowToNode,
  buildServiceNode,
  buildWebPageNode,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

interface LocationPageProps {
  city: string;
  county: string;
  slug: string;
  driveTime: string;
}

export default function LocationPage({ city, county, slug, driveTime }: LocationPageProps) {
  const cityData = cityDataMap[slug];
  const path = `/car-insurance-${slug}`;
  const pageUrl = toCanonicalUrl(path);
  const displayCounty = cityData?.county ?? county;
  const displayDriveTime = cityData?.driveTime ?? driveTime;
  const zipList = cityData?.zipCodes.join(', ') ?? '';
  const faqs = cityData?.uniqueContent.faqQuestions ?? [
    {
      question: `What are the minimum car insurance limits in ${city}, Oklahoma?`,
      answer: `Oklahoma law (47 O.S. § 7-601) requires personal auto drivers in ${city} to carry at least 25/50/25 liability coverage ($25,000 bodily injury per person, $50,000 per accident, and $25,000 property damage).`,
    },
    {
      question: `How can I compare car insurance quotes in ${city} online?`,
      answer: `You can request a free online quote through our licensed Oklahoma agency (License #${agencyConfig.oklahomaLicenseNumber}) to compare personal auto rates from ${carrierCount} carriers side by side.`,
    },
  ];

  const pageTitle = `Cheap Car Insurance in ${city}, Oklahoma (2026–2027)`;
  const pageDescription = `Compare personal auto insurance in ${city}, OK${zipList ? ` (${zipList})` : ''} from ${carrierCount} Oklahoma carriers. Side-by-side 25/50/25 liability, full coverage, and SR-22 quotes from a licensed agency (#${agencyConfig.oklahomaLicenseNumber}).`;

  const graph = buildGraph([
    buildWebPageNode({
      path,
      name: pageTitle,
      description: pageDescription,
      hasBreadcrumb: true,
      primaryImageId: SCHEMA_IDS.defaultImage,
      datePublished: '2025-01-15',
      dateModified: '2026-12-29',
      reviewedByFounder: true,
      speakableSelectors: ['h1', '.quick-answer'],
    }),
    buildBreadcrumbNode(pageUrl, [
      { name: 'Home', path: '/' },
      { name: 'Oklahoma Car Insurance', path: '/cheap-car-insurance-oklahoma' },
      { name: `Car Insurance ${city}, OK`, path },
    ]),
    buildServiceNode({
      pageUrl,
      name: `${city}, OK Personal Auto Insurance Comparison`,
      serviceType: 'Auto Insurance',
      category: 'Auto Insurance',
      description: pageDescription,
      areaServed: buildCityAreaServed(slug),
    }),
    cityData?.uniqueContent.quotingSteps.length
      ? buildHowToNode({
          pageUrl,
          name: `How to Compare Cheap Car Insurance Quotes in ${city}, OK`,
          description: `Step-by-step guide for ${city} drivers to compare ${carrierCount} Oklahoma auto insurance carriers side by side.`,
          totalTime: 'PT5M',
          steps: cityData.uniqueContent.quotingSteps.map((step, idx) => ({
            name: step.title,
            text: step.detail,
            anchorId: `step-${idx + 1}`,
          })),
        })
      : null,
    buildFaqNode(pageUrl, faqs),
  ]);

  const cleanPhoneHref = `tel:${agencyConfig.phone.replace(/\D/g, '')}`;

  return (
    <>
      <JsonLd id="schema-page" data={graph} />

      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-blue-200">
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/cheap-car-insurance-oklahoma" className="hover:text-white">
                    Oklahoma
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white font-medium">Car Insurance {city}, OK</li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-5 leading-tight">
                {pageTitle}
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 mb-6 leading-relaxed">
                Compare personal auto insurance from {carrierCount} Oklahoma carriers for {city} drivers
                {zipList ? ` in ZIP ${cityData && cityData.zipCodes.length > 1 ? 'codes' : 'code'} ${zipList}` : ''}.
                Independent quotes for Oklahoma 25/50/25 liability, full coverage, uninsured motorist, and SR-22 filings
                serving {displayCounty} County (OK License #{agencyConfig.oklahomaLicenseNumber}).
              </p>

              {cityData && (
                <div className="flex flex-wrap gap-2 mb-7 text-xs sm:text-sm">
                  <span className="bg-blue-800/80 border border-blue-400/30 px-3 py-1 rounded-full">
                    ZIP: {zipList}
                  </span>
                  <span className="bg-blue-800/80 border border-blue-400/30 px-3 py-1 rounded-full">
                    {displayCounty} County
                  </span>
                  <span className="bg-blue-800/80 border border-blue-400/30 px-3 py-1 rounded-full">
                    Pop. {cityData.population}
                  </span>
                  <span className="bg-blue-800/80 border border-blue-400/30 px-3 py-1 rounded-full">
                    {displayDriveTime} from our Tulsa office
                  </span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/quote"
                  className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-colors text-center"
                >
                  Compare {carrierCount} {city} Carriers
                </Link>
                <a
                  href={cleanPhoneHref}
                  className="inline-block bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Call {agencyConfig.phone}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <article className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Featured Snippet Direct Answer Box */}
            {cityData && (
              <section
                aria-label="Quick Answer"
                className="quick-answer bg-blue-50 border-l-4 border-blue-700 rounded-r-xl p-6 shadow-sm"
                data-speakable="true"
              >
                <h2 className="text-lg font-bold text-blue-950 mb-2">
                  {cityData.quickAnswerQuestion}
                </h2>
                <p className="text-gray-800 leading-relaxed m-0">{cityData.quickAnswer}</p>
              </section>
            )}

            {/* Hyper-Local Market Overview */}
            {cityData && (
              <section className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  Local Car Insurance Overview for {city}, Oklahoma
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed">{cityData.uniqueContent.paragraph1}</p>
                <p className="text-gray-700 text-lg leading-relaxed">{cityData.uniqueContent.paragraph2}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {city} Commute Corridors &amp; Traffic Patterns
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                      {cityData.uniqueContent.commuteAndTraffic}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cityData.highways.map((hwy) => (
                        <span
                          key={hwy}
                          className="text-xs font-medium bg-white border border-gray-300 text-gray-700 px-2.5 py-1 rounded-md"
                        >
                          {hwy}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {city} Weather, Hail &amp; Claims Profile
                    </h3>
                    <p className="text-gray-700 text-sm leading-relaxed mb-4">
                      {cityData.uniqueContent.weatherAndClaims}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cityData.neighborhoods.map((area) => (
                        <span
                          key={area}
                          className="text-xs font-medium bg-blue-50 border border-blue-200 text-blue-900 px-2.5 py-1 rounded-md"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* Semantic Table 1: Local ZIP Code & Corridor Risk Matrix */}
            {cityData && cityData.uniqueContent.zipRiskTable.length > 0 && (
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  {city} ZIP Code &amp; Corridor Risk Comparison
                </h2>
                <p className="text-gray-600 mb-5">
                  Oklahoma auto insurers evaluate garaging addresses by local corridor congestion, weather losses, and
                  repair severity. Here is how coverage priorities break down across {city}:
                </p>
                <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                  <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                    <caption className="sr-only">
                      {city}, Oklahoma ZIP code, commute corridor, risk factors, and recommended car insurance focus
                    </caption>
                    <thead className="bg-blue-900 text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">{city} Area / Zone</th>
                        <th scope="col" className="px-4 py-3 font-semibold">ZIP Code</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Primary Corridors</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Local Risk Factors</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Recommended Coverage Focus</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {cityData.uniqueContent.zipRiskTable.map((row) => (
                        <tr key={row.zone} className="hover:bg-gray-50">
                          <th scope="row" className="px-4 py-3 font-semibold text-gray-900">
                            {row.zone}
                          </th>
                          <td className="px-4 py-3 text-gray-700 whitespace-nowrap">{row.zipCode}</td>
                          <td className="px-4 py-3 text-gray-700">{row.corridors}</td>
                          <td className="px-4 py-3 text-gray-700">{row.riskFactors}</td>
                          <td className="px-4 py-3 text-gray-800 font-medium">{row.coverageFocus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Semantic Table 2: Coverage Tier Breakdown */}
            {cityData && cityData.uniqueContent.coverageTierTable.length > 0 && (
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                  Oklahoma Auto Coverage Tiers Compared for {city} Drivers
                </h2>
                <p className="text-gray-600 mb-5">
                  Every vehicle registered in {city} must meet Oklahoma&apos;s compulsory 25/50/25 liability law (47 O.S.
                  § 7-601). Compare how each coverage tier protects {displayCounty} County drivers:
                </p>
                <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-sm">
                  <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
                    <caption className="sr-only">
                      Comparison of Oklahoma liability, full coverage, and SR-22 tiers for {city} drivers
                    </caption>
                    <thead className="bg-gray-900 text-white">
                      <tr>
                        <th scope="col" className="px-4 py-3 font-semibold">Coverage Tier</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Limits / Deductible</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Best For ({city})</th>
                        <th scope="col" className="px-4 py-3 font-semibold">Local Protection Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      {cityData.uniqueContent.coverageTierTable.map((row) => (
                        <tr key={row.tier} className="hover:bg-gray-50">
                          <th scope="row" className="px-4 py-3 font-semibold text-gray-900">
                            {row.tier}
                          </th>
                          <td className="px-4 py-3 text-gray-700">{row.limitsOrDeductible}</td>
                          <td className="px-4 py-3 text-gray-700">{row.bestFor}</td>
                          <td className="px-4 py-3 text-gray-700">{row.localNote}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-5 bg-gray-50 border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    How {city} Households Save Across {carrierCount} Oklahoma Carriers
                  </h3>
                  <p className="text-gray-700 leading-relaxed m-0">{cityData.uniqueContent.savingsStrategy}</p>
                </div>
              </section>
            )}

            {/* Ordered Quoting Steps (paired 1:1 with HowTo JSON-LD) */}
            {cityData && cityData.uniqueContent.quotingSteps.length > 0 && (
              <section>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  How to Compare Cheap Car Insurance in {city}, OK ({cityData.uniqueContent.quotingSteps.length} Steps)
                </h2>
                <ol className="space-y-4">
                  {cityData.uniqueContent.quotingSteps.map((step, idx) => (
                    <li
                      key={step.title}
                      id={`step-${idx + 1}`}
                      className="flex gap-4 bg-white border border-gray-200 rounded-xl p-5 shadow-sm"
                    >
                      <span className="flex-shrink-0 w-9 h-9 rounded-full bg-blue-700 text-white font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg mb-1">{step.title}</h3>
                        <p className="text-gray-700 leading-relaxed m-0">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Local Tulsa Office Proximity & NAP Trust Card */}
            <section className="bg-blue-50 border border-blue-200 rounded-xl p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold text-blue-950 mb-3">
                Serving {city} &amp; {displayCounty} County From Our Nearby Tulsa Office
              </h2>
              <p className="text-blue-900 leading-relaxed mb-4">
                <strong>{agencyConfig.legalName}</strong> (Oklahoma Insurance License #{agencyConfig.oklahomaLicenseNumber})
                is located at{' '}
                <strong>
                  {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state}{' '}
                  {agencyConfig.address.zip}
                </strong>
                —roughly <strong>{displayDriveTime}</strong> from {city}. Quote online 24/7, call{' '}
                <a href={cleanPhoneHref} className="underline font-semibold">
                  {agencyConfig.phone}
                </a>{' '}
                Monday–Friday (9:00 AM – 5:00 PM), or review all {carrierCount} Oklahoma carriers with a licensed agent.
              </p>
              {cityData && (
                <p className="text-sm text-blue-800 mb-4">
                  <strong>Directions from {city}:</strong> {cityData.drivingDirections}
                </p>
              )}
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/quote"
                  className="inline-block bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                >
                  Start Free {city} Quote
                </Link>
                <Link
                  href="/estimate"
                  className="inline-block bg-white text-blue-800 border border-blue-300 px-6 py-3 rounded-lg font-semibold hover:bg-blue-100 transition-colors"
                >
                  Try Oklahoma Rate Estimator
                </Link>
                <a
                  href={agencyConfig.google.hasMap ?? agencyConfig.google.businessUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-blue-800 border border-blue-300 px-6 py-3 rounded-lg font-semibold hover:bg-blue-100 transition-colors"
                >
                  View Office on Google Maps
                </a>
              </div>
            </section>

            {/* Visible SSR FAQs (1:1 parity with FAQPage JSON-LD) */}
            <section>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Frequently Asked Questions About {city}, OK Car Insurance
              </h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.question} className="bg-gray-50 p-5 sm:p-6 rounded-xl border border-gray-200">
                    <h3 className="font-semibold text-gray-900 text-lg mb-2">{faq.question}</h3>
                    <p className="text-gray-700 leading-relaxed m-0">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Hub-and-Spoke Internal Links */}
            <CoveragePillarLinks
              title={`Explore Oklahoma Auto Coverage Guides for ${city} Drivers`}
              variant="compact"
            />

            <TulsaCityHubLinks
              currentSlug={slug}
              title="Compare Car Insurance in Nearby Tulsa Metro Cities"
              showStatewide
            />

            {/* Compliance Disclosures */}
            <footer className="border-t border-gray-200 pt-6 text-xs text-gray-500 space-y-2">
              <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
              <p>{oklahomaCompliance.disclosures.quoteAccuracy}</p>
              <p>{agencyConfig.stats.savingsDisclaimer}</p>
            </footer>
          </div>
        </article>
      </div>
    </>
  );
}
