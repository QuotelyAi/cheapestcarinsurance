import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildGraph,
  buildHowToNode,
  buildWebPageNode,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';
import QuoteFormClient from './QuoteFormClient';

const PAGE_PATH = '/quote';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Get a Free Car Insurance Quote in Tulsa, OK | 10 Carriers',
  absoluteTitle: true,
  description:
    'Request a free Tulsa & Oklahoma car insurance quote online. Compare 25/50/25 liability, full coverage & SR-22 rates across 10 carriers with a licensed OK agency.',
  path: PAGE_PATH,
  keywords: [
    'free car insurance quote tulsa',
    'oklahoma auto insurance quote online',
    'compare car insurance quotes tulsa ok',
    'cheap liability insurance quote oklahoma',
  ],
});

const quoteSteps = [
  {
    anchorId: 'step-1-driver-vehicle',
    name: 'Share Your Driver, Vehicle & ZIP Code Details',
    text: 'Enter your contact info, Tulsa or Oklahoma ZIP code, household drivers, vehicle year/make/model (or VIN), and whether you need Oklahoma 25/50/25 liability, full coverage, or an SR-22 filing.',
  },
  {
    anchorId: 'step-2-compare-carriers',
    name: 'Review Side-by-Side Quotes From 10 Oklahoma Carriers',
    text: `Our licensed Oklahoma agents (OK License #${agencyConfig.oklahomaLicenseNumber}) compare rates across ${carrierCount} carriers—including Progressive, GEICO, Safeco, Mercury, Equity, Harbor, Bristol West, National General, Falcon, and Assurance America—at identical limits and deductibles.`,
  },
  {
    anchorId: 'step-3-bind-coverage',
    name: 'Select Your Policy & Receive Same-Day Oklahoma Proof of Insurance',
    text: 'Choose the coverage tier, deductible, and payment plan that fits your budget. Once bound, digital Oklahoma insurance ID cards (and electronic SR-22 filings if needed) are typically delivered the same day.',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    type: 'ContactPage',
    name: 'Get a Free Car Insurance Quote in Tulsa, OK',
    description:
      'Compare personal auto insurance quotes from 10 carriers in Tulsa and across Oklahoma online or by phone.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    dateModified: '2026-12-29',
    speakableSelectors: ['h1', '.quick-answer'],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Free Quote', path: PAGE_PATH },
  ]),
  buildHowToNode({
    pageUrl: PAGE_URL,
    name: 'How to Compare Cheap Car Insurance Quotes in Tulsa, OK',
    description:
      'Three simple steps to compare Oklahoma 25/50/25 liability and full coverage car insurance across 10 independent carriers.',
    totalTime: 'PT5M',
    steps: quoteSteps,
  }),
]);

export default function QuotePage() {
  const cleanPhoneHref = `tel:+1${agencyConfig.phone.replace(/\D/g, '')}`;

  return (
    <div className="min-h-screen bg-gray-50">
      <JsonLd id="schema-page" data={pageGraph} />

      <section className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center space-x-2 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium">Free Quote</li>
            </ol>
          </nav>

          <h1 className="text-3xl md:text-5xl font-bold mb-4">
            Get Your Free Tulsa &amp; Oklahoma Car Insurance Quote
          </h1>
          <p className="quick-answer text-lg text-blue-100" data-speakable="true">
            Compare personal auto quotes from {carrierCount} Oklahoma carriers online with zero obligation. Licensed Oklahoma independent agency (License #{agencyConfig.oklahomaLicenseNumber}) serving Tulsa, Oklahoma City, and drivers statewide.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Interactive Quote Form */}
          <QuoteFormClient />

          {/* Direct Phone Callout */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 text-center shadow-sm">
            <p className="text-gray-600 mb-1">Prefer to quote by phone with a licensed Oklahoma agent?</p>
            <p className="text-2xl font-bold text-blue-600">
              <a href={cleanPhoneHref}>{agencyConfig.phone}</a>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Monday–Friday, 9:00 AM – 5:00 PM CST &bull; {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}
            </p>
          </div>

          {/* 3-Step HowTo Guide (Paired 1:1 with HowTo JSON-LD) */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              How to Compare Cheap Car Insurance Quotes in Tulsa (3 Steps)
            </h2>
            <p className="text-gray-600 mb-6">
              Comparing independent carriers takes about 5 minutes and ensures you review identical Oklahoma limits before committing.
            </p>
            <ol className="space-y-5">
              {quoteSteps.map((step, index) => (
                <li
                  key={step.anchorId}
                  id={step.anchorId}
                  className="flex gap-4 items-start bg-gray-50 rounded-lg p-5 border border-gray-100"
                >
                  <span className="flex-shrink-0 w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{step.name}</h3>
                    <p className="text-gray-700 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Compliance Disclosures */}
          <div className="text-xs text-gray-500 space-y-1.5">
            <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
            <p>{oklahomaCompliance.disclosures.quoteAccuracy}</p>
            <p>{oklahomaCompliance.disclosures.individualResults}</p>
          </div>

          <div className="text-center">
            <Link href="/" className="text-blue-600 hover:text-blue-700 font-medium">
              &larr; Back to Home
            </Link>
          </div>
        </div>
      </section>

      <CoveragePillarLinks variant="compact" />
    </div>
  );
}
