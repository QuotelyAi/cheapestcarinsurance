import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildFaqNode,
  buildGraph,
  buildWebPageNode,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/contact';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Contact Us & Oklahoma Auto Insurance Carrier Phone Directory',
  absoluteTitle: true,
  description:
    'Contact Cheapest Car Insurance Tulsa at (918) 794-6993 or 6010 S 66th E Ave Suite C. Plus 24/7 customer service, billing & claims phone numbers for 28 Oklahoma car insurance carriers.',
  path: PAGE_PATH,
  keywords: [
    'contact cheapest car insurance tulsa',
    'oklahoma auto insurance carrier phone numbers',
    'car insurance claims phone numbers oklahoma',
    'progressive claims phone number',
    'equity insurance phone number oklahoma',
    'harbor insurance claims phone number',
    'tulsa insurance agency contact',
  ],
});

interface CarrierContact {
  name: string;
  tier: 'Agency Partner' | 'National / Regional';
  customerService: string;
  billing: string;
  claims: string;
  roadside: string;
  website: string;
  domain: string;
}

const carrierDirectory: CarrierContact[] = [
  // 10 Appointed Agency Carriers first
  {
    name: 'Progressive',
    tier: 'Agency Partner',
    customerService: '888-671-4405',
    billing: '800-776-4737',
    claims: '800-776-4737',
    roadside: '800-776-2778',
    website: 'https://www.progressive.com/',
    domain: 'progressive.com',
  },
  {
    name: 'GEICO',
    tier: 'Agency Partner',
    customerService: '800-207-7847',
    billing: '866-760-4163',
    claims: '800-841-3000',
    roadside: '800-424-3426',
    website: 'https://www.geico.com/',
    domain: 'geico.com',
  },
  {
    name: 'Equity Insurance Company',
    tier: 'Agency Partner',
    customerService: '800-777-0404',
    billing: '800-777-0404',
    claims: '800-777-0404',
    roadside: '800-777-0404',
    website: 'https://www.equityins.com/',
    domain: 'equityins.com',
  },
  {
    name: 'Harbor Insurance Company',
    tier: 'Agency Partner',
    customerService: '866-482-5246',
    billing: '866-482-5246',
    claims: '866-482-5246',
    roadside: 'See policy card',
    website: 'https://www.harborinsurance.com/',
    domain: 'harborinsurance.com',
  },
  {
    name: 'Bristol West',
    tier: 'Agency Partner',
    customerService: '888-888-0080',
    billing: '888-888-0080',
    claims: '800-274-7865',
    roadside: '888-888-0080',
    website: 'https://www.bristolwest.com/',
    domain: 'bristolwest.com',
  },
  {
    name: 'National General Insurance',
    tier: 'Agency Partner',
    customerService: '888-293-5108',
    billing: '888-293-5108',
    claims: '800-325-1088',
    roadside: '800-462-2123',
    website: 'https://www.nationalgeneral.com/',
    domain: 'nationalgeneral.com',
  },
  {
    name: 'Mercury Insurance',
    tier: 'Agency Partner',
    customerService: '800-503-3724',
    billing: '800-503-3724',
    claims: '800-503-3724',
    roadside: '866-475-9745',
    website: 'https://www.mercuryinsurance.com/',
    domain: 'mercuryinsurance.com',
  },
  {
    name: 'Safeco Insurance',
    tier: 'Agency Partner',
    customerService: '800-332-3226',
    billing: '888-723-3260',
    claims: '800-332-3226',
    roadside: '877-762-3101',
    website: 'https://www.safeco.com/',
    domain: 'safeco.com',
  },
  {
    name: 'Falcon Insurance Company',
    tier: 'Agency Partner',
    customerService: '800-929-3252',
    billing: '800-929-3252',
    claims: '800-929-3252',
    roadside: 'See policy card',
    website: 'https://www.falconinsurance.com/',
    domain: 'falconinsurance.com',
  },
  {
    name: 'Assurance America',
    tier: 'Agency Partner',
    customerService: '800-450-7857',
    billing: '800-450-7857',
    claims: '888-580-8134',
    roadside: '800-450-7857',
    website: 'https://www.assuranceamerica.com/',
    domain: 'assuranceamerica.com',
  },
  // Major National & Regional Oklahoma Carriers (Recovered from legacy /contact-us/ directory)
  {
    name: 'State Farm',
    tier: 'National / Regional',
    customerService: '800-782-8332',
    billing: '800-440-0998',
    claims: '855-259-8568',
    roadside: '877-627-5757',
    website: 'https://www.statefarm.com/',
    domain: 'statefarm.com',
  },
  {
    name: 'Allstate',
    tier: 'National / Regional',
    customerService: '877-810-2920',
    billing: '800-255-7828',
    claims: '800-366-3495',
    roadside: '800-347-8880',
    website: 'https://www.allstate.com/',
    domain: 'allstate.com',
  },
  {
    name: 'Farmers Insurance',
    tier: 'National / Regional',
    customerService: '888-327-6335',
    billing: '800-532-4221',
    claims: '800-435-7764',
    roadside: '800-435-7764',
    website: 'https://www.farmers.com/',
    domain: 'farmers.com',
  },
  {
    name: 'Shelter Insurance',
    tier: 'National / Regional',
    customerService: '800-743-5837',
    billing: '800-743-5837',
    claims: '800-743-5837',
    roadside: '800-743-5837',
    website: 'https://www.shelterinsurance.com/',
    domain: 'shelterinsurance.com',
  },
  {
    name: 'Oklahoma Farm Bureau Insurance',
    tier: 'National / Regional',
    customerService: '877-876-2222',
    billing: '877-876-2222',
    claims: '800-226-6383',
    roadside: '800-226-6383',
    website: 'https://www.okfbinsurance.com/',
    domain: 'okfbinsurance.com',
  },
  {
    name: 'Liberty Mutual',
    tier: 'National / Regional',
    customerService: '888-398-8924',
    billing: '800-225-3750',
    claims: '844-825-2467',
    roadside: '800-426-9898',
    website: 'https://www.libertymutual.com/',
    domain: 'libertymutual.com',
  },
  {
    name: 'USAA',
    tier: 'National / Regional',
    customerService: '800-531-8722',
    billing: '800-531-8722',
    claims: '800-531-8722',
    roadside: '800-531-8555',
    website: 'https://www.usaa.com/',
    domain: 'usaa.com',
  },
  {
    name: 'Nationwide',
    tier: 'National / Regional',
    customerService: '877-669-6877',
    billing: '888-891-0267',
    claims: '800-421-3535',
    roadside: '800-421-3535',
    website: 'https://www.nationwide.com/',
    domain: 'nationwide.com',
  },
  {
    name: 'Travelers',
    tier: 'National / Regional',
    customerService: '866-336-2077',
    billing: '800-842-2736',
    claims: '800-252-4633',
    roadside: '800-252-4633',
    website: 'https://www.travelers.com/',
    domain: 'travelers.com',
  },
  {
    name: 'AAA / CSAA Insurance Group',
    tier: 'National / Regional',
    customerService: '800-922-8228',
    billing: '800-922-8228',
    claims: '800-922-8228',
    roadside: '800-222-4357',
    website: 'https://www.aaa.com/',
    domain: 'aaa.com',
  },
  {
    name: 'Casualty Underwriters (CUIC)',
    tier: 'National / Regional',
    customerService: '405-843-9561',
    billing: '405-843-9561',
    claims: '405-843-9561',
    roadside: 'See policy card',
    website: 'https://www.casualtycorp.com/',
    domain: 'casualtycorp.com',
  },
  {
    name: 'Direct Auto Insurance',
    tier: 'National / Regional',
    customerService: '877-463-4732',
    billing: '877-463-4732',
    claims: '800-403-1077',
    roadside: '866-820-9015',
    website: 'https://www.directauto.com/',
    domain: 'directauto.com',
  },
  {
    name: 'Dairyland Insurance',
    tier: 'National / Regional',
    customerService: '800-334-0090',
    billing: '800-334-0090',
    claims: '800-334-0090',
    roadside: '800-334-0090',
    website: 'https://www.dairylandinsurance.com/',
    domain: 'dairylandinsurance.com',
  },
  {
    name: 'GAINSCO Auto Insurance',
    tier: 'National / Regional',
    customerService: '866-424-6726',
    billing: '866-424-6726',
    claims: '866-424-6726',
    roadside: 'See policy card',
    website: 'https://www.gainsco.com/',
    domain: 'gainsco.com',
  },
  {
    name: 'The General',
    tier: 'National / Regional',
    customerService: '800-280-1466',
    billing: '800-280-1466',
    claims: '800-280-1466',
    roadside: '844-328-0304',
    website: 'https://www.thegeneral.com/',
    domain: 'thegeneral.com',
  },
  {
    name: 'Kemper Auto',
    tier: 'National / Regional',
    customerService: '866-860-9348',
    billing: '866-860-9348',
    claims: '888-252-2799',
    roadside: '866-860-9348',
    website: 'https://www.kemper.com/',
    domain: 'kemper.com',
  },
  {
    name: 'American Family Insurance',
    tier: 'National / Regional',
    customerService: '800-692-6326',
    billing: '866-424-8002',
    claims: '800-692-6326',
    roadside: '800-692-6326',
    website: 'https://www.amfam.com/',
    domain: 'amfam.com',
  },
  {
    name: 'The Hartford',
    tier: 'National / Regional',
    customerService: '860-547-5000',
    billing: '800-423-6789',
    claims: '800-243-5860',
    roadside: '800-322-7789',
    website: 'https://www.thehartford.com/',
    domain: 'thehartford.com',
  },
];

const contactFaqs = [
  {
    question: 'How do I contact Cheapest Car Insurance Tulsa for a quote or policy service?',
    answer: `Call or text our licensed Tulsa office at ${agencyConfig.phone}, email ${agencyConfig.email}, start a free online quote 24/7 at cheapestcarinsurancetulsa.com/quote, or visit us Monday through Friday from 9:00 AM to 5:00 PM at ${agencyConfig.address.street}, ${agencyConfig.address.city}, ${agencyConfig.address.state} ${agencyConfig.address.zip}.`,
  },
  {
    question: 'Should I call my insurance carrier or my Tulsa agency first to file a claim?',
    answer:
      'For an active accident, towing emergency, or after-hours hail damage, call your carrier’s 24/7 claims number from the directory above so claim handling and roadside dispatch begin immediately. During business hours, you are always welcome to call our Tulsa agents at (918) 794-6993 first if you want guidance on deductible trade-offs or claim steps.',
  },
  {
    question: 'Where is Cheapest Car Insurance Tulsa located and what areas do you serve?',
    answer: `Our office is located at ${agencyConfig.address.street}, ${agencyConfig.address.city}, ${agencyConfig.address.state} ${agencyConfig.address.zip}—minutes from South Memorial Drive, Sheridan Road, and I-44, and easily accessible from Midtown Tulsa, Broken Arrow, Bixby, Jenks, Owasso, Sand Springs, and Sapulpa. We also quote drivers statewide across Oklahoma, including Oklahoma City, online and by phone.`,
  },
  {
    question: 'Can your agency help if my current policy is with a carrier not on your partner list?',
    answer: `Yes. Even if you currently insure with State Farm, Allstate, Farmers, Shelter, or another carrier, our independent agents can compare renewal options across our ${carrierCount} contracted Oklahoma carriers and help you switch cleanly without a coverage lapse.`,
  },
  {
    question: 'How quickly can I get Oklahoma proof of insurance (ID cards) or an SR-22 filing?',
    answer:
      'Once you review your quote and bind a policy with a licensed Oklahoma agent, digital Oklahoma insurance ID cards are typically emailed immediately—often within minutes. Electronic SR-22 filings to Service Oklahoma can also be submitted the same day.',
  },
  {
    question: 'What information should I have ready when calling for a Tulsa car insurance quote?',
    answer:
      'Have your Oklahoma driver’s license number (and any household drivers), vehicle VINs or year/make/model, garaging ZIP code, and your current insurance declarations page if you have active coverage. Having these details handy helps us pull accurate rates across all 10 carriers in minutes.',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    type: 'ContactPage',
    name: 'Contact Cheapest Car Insurance Tulsa & Oklahoma Carrier Phone Directory',
    description:
      'Office contact details, hours, directions, and 24/7 customer service, billing, and claims phone numbers for 28 major and Oklahoma auto insurance carriers.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2024-09-13',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer'],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Contact & Carrier Directory', path: PAGE_PATH },
  ]),
  buildFaqNode(PAGE_URL, contactFaqs),
]);

export default function ContactPage() {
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
              <li className="text-white font-medium">Contact &amp; Carrier Directory</li>
            </ol>
          </nav>

          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Contact Cheapest Car Insurance Tulsa &amp; Oklahoma Carrier Directory
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mb-6">
            Reach our licensed Tulsa insurance agents by phone, email, or in person—or look up 24/7 customer service, billing, claims, and roadside numbers for {carrierDirectory.length} Oklahoma auto insurance carriers below.
          </p>

          <div
            className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-5 max-w-4xl"
            data-speakable="true"
          >
            <p className="text-white leading-relaxed">
              <strong>{agencyConfig.name}</strong> ({agencyConfig.legalName}, OK License #{agencyConfig.oklahomaLicenseNumber}) is located at{' '}
              <strong>
                {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state}{' '}
                {agencyConfig.address.zip}
              </strong>
              . Call <strong>{agencyConfig.phone}</strong> Monday–Friday 9:00 AM–5:00 PM CST, email{' '}
              <strong>{agencyConfig.email}</strong>, or request a free quote online anytime.
            </p>
          </div>
        </div>
      </section>

      {/* Agency Contact Cards + Directions */}
      <section className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
                Phone &amp; Direct Agent Support
              </p>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                <a href={cleanPhoneHref} className="hover:text-blue-700 transition-colors">
                  {agencyConfig.phone}
                </a>
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Speak directly with a licensed Oklahoma insurance agent—no national call center transfers.
              </p>
              <a
                href={cleanPhoneHref}
                className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors"
              >
                Call {agencyConfig.phone}
              </a>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
                Tulsa Office Address &amp; Hours
              </p>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                {agencyConfig.address.street}
              </h2>
              <p className="text-gray-700 mb-2">
                {agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}
              </p>
              <p className="text-sm text-gray-600 mb-4">
                <strong>Hours:</strong> Monday–Friday, 9:00 AM – 5:00 PM (Closed Sat–Sun)
              </p>
              <a
                href={agencyConfig.google.businessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-blue-700 font-semibold text-sm hover:underline"
              >
                View on Google Maps &rarr;
              </a>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 mb-2">
                Online Quotes &amp; Email
              </p>
              <h2 className="text-lg font-bold text-gray-900 mb-2 break-all">
                <a href={`mailto:${agencyConfig.email}`} className="hover:text-blue-700 transition-colors">
                  {agencyConfig.email}
                </a>
              </h2>
              <p className="text-sm text-gray-600 mb-4">
                Compare {carrierCount} Oklahoma carriers online 24/7 or send policy documents directly to our team.
              </p>
              <Link
                href="/quote"
                className="inline-block bg-gray-900 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-gray-800 transition-colors"
              >
                Start Free Online Quote
              </Link>
            </div>
          </div>

          {/* Local Directions & Service Area Block */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Directions &amp; Local Tulsa Metro Access
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Our office at <strong>6010 S 66th E Ave Suite C, Tulsa, OK 74145</strong> sits just off South Sheridan Road and East 61st Street—minutes from I-44, US-169, and the Broken Arrow Expressway (SH-51). Whether you are coming from Midtown Tulsa, Cherry Street, Downtown, Brookside, South Tulsa, Broken Arrow, Bixby, Jenks, Owasso, Sand Springs, or Sapulpa, free parking is available right outside our suite. Drivers across Oklahoma City and statewide Oklahoma can complete quotes, bind coverage, and receive digital ID cards 100% online or by phone.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-600 pt-3 border-t border-gray-100">
              <span>
                <strong>Oklahoma Insurance License:</strong> #{agencyConfig.oklahomaLicenseNumber}
              </span>
              <span>
                <strong>Legal Entity:</strong> {agencyConfig.legalName}
              </span>
              <span>
                <strong>Coordinates:</strong> {agencyConfig.geo.latitude}, {agencyConfig.geo.longitude}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Restored Oklahoma Auto Insurance Carrier Contact Directory */}
      <section id="carrier-directory" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma Auto Insurance Carrier Customer Service &amp; Claims Directory
            </h2>
            <p className="text-gray-600 max-w-4xl">
              Need to report an accident, check a payment, request roadside assistance, or verify policy details directly with your insurer? Use the directory below covering our {carrierCount} contracted Oklahoma carriers plus 18 major national and regional auto insurers serving Oklahoma drivers.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <thead className="bg-blue-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">Insurance Carrier</th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">Relationship</th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">Customer Service</th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">Billing &amp; Payments</th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">24/7 Claims</th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">Roadside Assistance</th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">Online Portal</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {carrierDirectory.map((carrier, idx) => (
                  <tr key={carrier.name} className={idx % 2 === 1 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-semibold text-gray-900 whitespace-nowrap">
                      {carrier.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      {carrier.tier === 'Agency Partner' ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          Quoted Here
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                          Reference
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                      <a href={`tel:${carrier.customerService.replace(/\D/g, '')}`} className="hover:text-blue-700">
                        {carrier.customerService}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-gray-700 whitespace-nowrap">
                      <a href={`tel:${carrier.billing.replace(/\D/g, '')}`} className="hover:text-blue-700">
                        {carrier.billing}
                      </a>
                    </td>
                    <td className="px-4 py-3 font-medium text-blue-900 whitespace-nowrap">
                      <a href={`tel:${carrier.claims.replace(/\D/g, '')}`} className="hover:underline">
                        {carrier.claims}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{carrier.roadside}</td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <a
                        href={carrier.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                      >
                        {carrier.domain}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-500 mt-3">
            Carrier phone numbers are provided as a public convenience for Oklahoma drivers and may change without notice—always confirm against your official policy ID card. {oklahomaCompliance.disclosures.notAllCarriers}
          </p>
        </div>
      </section>

      {/* Contact & Claims FAQs */}
      <section className="py-16 bg-gray-50 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Frequently Asked Contact &amp; Claims Questions
          </h2>
          <div className="space-y-5">
            {contactFaqs.map((faq) => (
              <article
                key={faq.question}
                className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.question}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 bg-blue-50 border border-blue-200 rounded-xl p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Want to See If Another Carrier Can Beat Your Renewal Rate?
            </h2>
            <p className="text-gray-700 mb-6">
              Our licensed Tulsa independent agents compare {carrierCount} carriers side by side with zero obligation.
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
                className="inline-block bg-white text-blue-700 border-2 border-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Try Rate Estimator
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CoveragePillarLinks currentHref="/contact" variant="compact" />
      <TulsaCityHubLinks variant="compact" />
    </div>
  );
}
