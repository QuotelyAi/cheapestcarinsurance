import Link from 'next/link';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';

interface CoverageTierRow {
  coverageType: string;
  oklahomaLimits: string;
  bestFor: string;
  keyDiscounts: string;
  quoteTurnaround: string;
  href: string;
}

interface AgencyModelRow {
  factor: string;
  independentAgency: string;
  captiveSingleCarrier: string;
}

const coverageComparisonRows: CoverageTierRow[] = [
  {
    coverageType: 'Oklahoma Minimum Liability (25/50/25)',
    oklahomaLimits: '$25K BI / $50K BI / $25K PD (47 O.S. § 7-601)',
    bestFor: 'Paid-off older vehicles & budget-focused Tulsa drivers meeting state law',
    keyDiscounts: 'Clean record, multi-car, auto-pay, paperless, paid-in-full',
    quoteTurnaround: 'Same-day online or phone',
    href: '/coverage/liability',
  },
  {
    coverageType: 'Enhanced Liability (50/100/50 or 100/300/100)',
    oklahomaLimits: 'Higher bodily injury & property limits above state minimum',
    bestFor: 'Tulsa homeowners, commuters on I-44/US-169, & asset protection',
    keyDiscounts: 'Home + auto bundle, continuous coverage, safe-driver telematics',
    quoteTurnaround: 'Same-day online or phone',
    href: '/coverage/liability',
  },
  {
    coverageType: 'Full Coverage (Liability + Comprehensive & Collision)',
    oklahomaLimits: '25/50/25+ liability plus $500–$1,000 comp/collision deductibles',
    bestFor: 'Financed/leased vehicles & Oklahoma spring hail/storm protection',
    keyDiscounts: 'Multi-policy bundle, anti-theft, low mileage, telematics',
    quoteTurnaround: 'Same-day online or phone',
    href: '/coverage/full-coverage',
  },
  {
    coverageType: 'Uninsured / Underinsured Motorist (UM/UIM)',
    oklahomaLimits: 'Optional in OK; matches liability limits unless rejected in writing',
    bestFor: 'Every Tulsa driver protecting against uninsured & hit-and-run motorists',
    keyDiscounts: 'Multi-vehicle & clean-record tier pricing',
    quoteTurnaround: 'Same-day online or phone',
    href: '/coverage/uninsured-motorist',
  },
  {
    coverageType: 'SR-22 Financial Responsibility Filing',
    oklahomaLimits: '25/50/25+ liability with electronic Service Oklahoma filing',
    bestFor: 'Drivers reinstating an Oklahoma license after lapse, DUI, or suspension',
    keyDiscounts: 'Non-standard carrier comparison, defensive driving, auto-pay',
    quoteTurnaround: 'Fast electronic filing upon bind',
    href: '/coverage/sr22',
  },
  {
    coverageType: 'Non-Owner Liability Auto Insurance',
    oklahomaLimits: '25/50/25+ secondary liability for drivers who do not own a car',
    bestFor: 'Frequent renters, car-borrowers, or SR-22 filers without a vehicle',
    keyDiscounts: 'Continuous prior coverage & paid-in-full options',
    quoteTurnaround: 'Same-day by licensed OK agent',
    href: '/coverage/non-owner',
  },
];

const carrierProfiles = [
  {
    name: 'Progressive',
    highlight: 'Snapshot Telematics & Broad Risk Tiers',
    details: [
      'Competitive options for both clean-record and prior-violation Tulsa drivers',
      'Snapshot usage-based driving program and Name Your Price coverage tools',
      'Home, renters, motorcycle, and multi-vehicle bundle discounts',
      'Electronic Oklahoma SR-22 filing support where eligible',
    ],
    source: 'Progressive.com',
  },
  {
    name: 'GEICO',
    highlight: 'Strong Good-Driver & Multi-Vehicle Rates',
    details: [
      'Competitive baseline pricing for clean driving records in Tulsa County',
      'Multi-vehicle, good-student, defensive driving, and federal/military discounts',
      'DriveEasy telematics app option and 24/7 digital ID cards',
      'Fast online quoting compared side-by-side through our agency',
    ],
    source: 'GEICO.com',
  },
  {
    name: 'Safeco',
    highlight: 'Home + Auto Bundles & Preferred Drivers',
    details: [
      'RightTrack safe-driving telematics program for eligible Oklahoma drivers',
      'Strong multi-policy savings when bundling Tulsa home and auto coverage',
      'Accident-free, claims-free, and teen safety / good-student discounts',
      'Diminishing deductible and roadside assistance add-on options',
    ],
    source: 'Safeco.com',
  },
  {
    name: 'Mercury, Bristol West & Non-Standard Partners',
    highlight: 'Flexible Options for Every Driving History',
    details: [
      'MercuryGO safe-driving discounts alongside preferred and standard tiers',
      'Bristol West, National General, Equity, Harbor, Falcon & Assurance America',
      'Options for coverage lapses, tickets, at-fault accidents, or SR-22 filings',
      'Flexible monthly payment schedules and low initial down payment plans',
    ],
    source: 'Independent Carrier Network',
  },
];

const independentVsCaptiveRows: AgencyModelRow[] = [
  {
    factor: 'Number of Carriers Quoted',
    independentAgency: `${carrierCount} Oklahoma-licensed carriers compared side by side`,
    captiveSingleCarrier: '1 carrier only (take-it-or-leave-it rate)',
  },
  {
    factor: 'Renewal Rate Increase Options',
    independentAgency: 'Re-shop across 9+ alternative carriers without switching agents',
    captiveSingleCarrier: 'Must leave your agent and start over elsewhere',
  },
  {
    factor: 'High-Risk / SR-22 / Lapse Placement',
    independentAgency: 'Access to standard AND non-standard Oklahoma insurers',
    captiveSingleCarrier: 'Often declined or surcharged heavily',
  },
  {
    factor: 'Oklahoma Hail & Comprehensive Deductibles',
    independentAgency: 'Compare $250, $500, and $1,000 storm deductibles across carriers',
    captiveSingleCarrier: 'Limited to one company’s deductible rules',
  },
  {
    factor: 'Cost to Compare Quotes',
    independentAgency: '$0 — carrier rates are filed with OID (no added agency markup)',
    captiveSingleCarrier: '$0 — single-company quote only',
  },
];

export default function SavingsComparison() {
  return (
    <section id="coverage-comparison" className="py-16 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
            Side-by-Side Oklahoma Comparison
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tulsa Car Insurance Coverage Options &amp; Carrier Comparison
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Compare Oklahoma minimum 25/50/25 liability, full coverage, uninsured motorist, and SR-22 policies
            across {carrierCount} independent insurance carriers—all rendered clearly so you can match coverage to your budget.
          </p>
        </div>

        {/* Semantic HTML Table #1: Tulsa Coverage Tier Matrix (Featured Snippet / Table Snippet Target) */}
        <div className="mb-14 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <h3 className="text-lg font-bold">
              Tulsa Car Insurance Coverage Types Compared (Oklahoma 2026–2027)
            </h3>
            <span className="text-xs text-blue-200">
              Source: Oklahoma Statutes 47 O.S. § 7-601 &amp; OID Guidelines
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <caption className="sr-only">
                Comparison of Tulsa, Oklahoma car insurance coverage types, statutory limits, ideal driver profiles, discounts, and quote turnaround times.
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-semibold text-gray-900">Coverage Type</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold text-gray-900">Oklahoma Limits / Rules</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold text-gray-900">Best For (Tulsa Drivers)</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold text-gray-900">Common Discounts</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold text-gray-900">Quote Speed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {coverageComparisonRows.map((row) => (
                  <tr key={row.coverageType} className="hover:bg-blue-50/40 transition-colors">
                    <th scope="row" className="px-6 py-4 font-semibold text-gray-900 whitespace-nowrap">
                      <Link href={row.href} className="text-blue-700 hover:underline">
                        {row.coverageType}
                      </Link>
                    </th>
                    <td className="px-6 py-4 text-gray-700">{row.oklahomaLimits}</td>
                    <td className="px-6 py-4 text-gray-700">{row.bestFor}</td>
                    <td className="px-6 py-4 text-gray-700">{row.keyDiscounts}</td>
                    <td className="px-6 py-4 text-gray-700 whitespace-nowrap">{row.quoteTurnaround}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* All 4 Carrier Profiles Rendered 100% in SSR HTML (Zero Client-Hidden Bullets) */}
        <div className="mb-14">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            How Our {carrierCount} Oklahoma Carrier Partners Compare
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {carrierProfiles.map((carrier) => (
              <div
                key={carrier.name}
                className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <h4 className="text-xl font-bold text-gray-900 mb-1">{carrier.name}</h4>
                  <p className="text-sm font-medium text-blue-700 mb-4">{carrier.highlight}</p>
                  <ul className="space-y-2.5 mb-4">
                    {carrier.details.map((detail, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                        <svg
                          className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="pt-3 border-t border-gray-100 text-xs text-gray-500">
                  Reference: {carrier.source}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Semantic HTML Table #2: Independent Multi-Carrier Agency vs Captive Agent */}
        <div className="mb-12 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-blue-900 text-white">
            <h3 className="text-lg font-bold">
              Independent Tulsa Insurance Agency vs. Single-Carrier Captive Agent
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
              <caption className="sr-only">
                Comparison between shopping through an independent multi-carrier Tulsa auto insurance agency versus a captive single-carrier agent.
              </caption>
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3.5 font-semibold text-gray-900">Comparison Factor</th>
                  <th scope="col" className="px-6 py-3.5 font-semibold text-blue-900">
                    {agencyConfig.name} (Independent)
                  </th>
                  <th scope="col" className="px-6 py-3.5 font-semibold text-gray-700">
                    Captive Single-Carrier Agent
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {independentVsCaptiveRows.map((row) => (
                  <tr key={row.factor}>
                    <th scope="row" className="px-6 py-4 font-semibold text-gray-900">{row.factor}</th>
                    <td className="px-6 py-4 text-gray-800 bg-blue-50/30">{row.independentAgency}</td>
                    <td className="px-6 py-4 text-gray-600">{row.captiveSingleCarrier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-lg text-gray-700 mb-6">
            Ready to compare real quotes from {carrierCount} Oklahoma carriers side by side?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/quote"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md"
            >
              Compare {carrierCount} Carriers Now
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/estimate"
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 border-2 border-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Try Oklahoma Rate Estimator
            </Link>
          </div>
        </div>

        {/* Compliance Disclaimer */}
        <div className="mt-10 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center max-w-4xl mx-auto">
            {oklahomaCompliance.disclosures.notAllCarriers} {oklahomaCompliance.disclosures.quoteAccuracy}{' '}
            Discount availability and final rates vary by carrier, ZIP code, driving history, vehicle, and
            individual underwriting. {agencyConfig.name} is a licensed independent Oklahoma insurance agency
            (OK License #{agencyConfig.oklahomaLicenseNumber}).
          </p>
        </div>
      </div>
    </section>
  );
}
