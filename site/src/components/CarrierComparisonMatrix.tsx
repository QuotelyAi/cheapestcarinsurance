'use client';

import { useState } from 'react';
import Link from 'next/link';

export type CarrierFilterKey =
  | 'all'
  | 'sr22'
  | 'low-down'
  | 'young-drivers'
  | 'full-coverage'
  | 'high-risk';

export interface CarrierProfile {
  id: string;
  name: string;
  segment: 'Standard & Preferred' | 'Standard & Non-Standard' | 'Non-Standard Specialist';
  bestDriverProfile: string;
  sr22Availability: string;
  localTulsaAccess: string;
  discountStrength: string;
  localSummary: string;
  standoutFeatures: string[];
  categories: Exclude<CarrierFilterKey, 'all'>[];
  detailHref?: string;
}

export const CARRIER_FILTER_CHIPS: Array<{ key: CarrierFilterKey; label: string }> = [
  { key: 'all', label: 'All Carriers' },
  { key: 'sr22', label: 'Best for SR-22' },
  { key: 'low-down', label: 'Low Down Payment' },
  { key: 'young-drivers', label: 'Teen & Young Drivers' },
  { key: 'full-coverage', label: 'Full Coverage & Bundles' },
  { key: 'high-risk', label: 'Bad Credit / High-Risk' },
];

export interface CarrierComparisonMatrixProps {
  carriers: CarrierProfile[];
}

export default function CarrierComparisonMatrix({ carriers }: CarrierComparisonMatrixProps) {
  const [activeFilter, setActiveFilter] = useState<CarrierFilterKey>('all');

  const visibleCarriers =
    activeFilter === 'all'
      ? carriers
      : carriers.filter((carrier) => carrier.categories.includes(activeFilter));

  const activeChipLabel =
    CARRIER_FILTER_CHIPS.find((c) => c.key === activeFilter)?.label ?? 'All Carriers';

  return (
    <div className="space-y-6">
      {/* Filter Toolbar */}
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 sm:p-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-600">
            Filter Represented Oklahoma Carriers by Driver Need
          </p>
          <p
            className="text-sm font-medium text-blue-800"
            aria-live="polite"
            role="status"
          >
            Showing {visibleCarriers.length} of {carriers.length} carriers ({activeChipLabel})
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter Oklahoma auto insurance carriers by category"
        >
          {CARRIER_FILTER_CHIPS.map((chip) => {
            const isSelected = activeFilter === chip.key;
            const matchCount =
              chip.key === 'all'
                ? carriers.length
                : carriers.filter((c) =>
                    c.categories.includes(chip.key as Exclude<CarrierFilterKey, 'all'>)
                  ).length;

            return (
              <button
                key={chip.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(chip.key)}
                className={`px-3.5 py-2 rounded-full text-sm font-medium transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-blue-700 text-white border-blue-700 shadow-sm'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-800'
                }`}
              >
                {chip.label}
                <span
                  className={`ml-1.5 inline-flex items-center justify-center px-1.5 py-0.5 text-xs rounded-full ${
                    isSelected ? 'bg-blue-600 text-blue-50' : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {matchCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 100% SSR-Crawlable Semantic HTML Table */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <caption className="sr-only">
            Side-by-side comparison of all 10 Oklahoma car insurance companies represented by Cheapest Car Insurance Tulsa
          </caption>
          <thead className="bg-blue-900 text-white">
            <tr>
              <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                Insurance Company
              </th>
              <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                Best Driver Profile in OK
              </th>
              <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                SR-22 &amp; High-Risk Availability
              </th>
              <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                Local Tulsa Agent &amp; Claims Access
              </th>
              <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                Key Discount &amp; Billing Strength
              </th>
              <th scope="col" className="px-4 py-3.5 text-right font-semibold">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {visibleCarriers.map((carrier, index) => (
              <tr
                key={carrier.id}
                className={index % 2 === 1 ? 'bg-gray-50/70 hover:bg-blue-50/40' : 'hover:bg-blue-50/40'}
              >
                <th scope="row" className="px-4 py-4 text-left align-top whitespace-nowrap">
                  <a
                    href={`#carrier-${carrier.id}`}
                    className="font-bold text-gray-900 hover:text-blue-700 transition-colors block"
                  >
                    {carrier.name}
                  </a>
                  <span
                    className={`mt-1 inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      carrier.segment === 'Standard & Preferred'
                        ? 'bg-emerald-100 text-emerald-800'
                        : carrier.segment === 'Standard & Non-Standard'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {carrier.segment}
                  </span>
                </th>
                <td className="px-4 py-4 text-gray-700 align-top min-w-[200px]">
                  {carrier.bestDriverProfile}
                </td>
                <td className="px-4 py-4 text-gray-700 align-top min-w-[180px]">
                  {carrier.sr22Availability}
                </td>
                <td className="px-4 py-4 text-gray-600 align-top min-w-[190px]">
                  {carrier.localTulsaAccess}
                </td>
                <td className="px-4 py-4 text-gray-700 align-top min-w-[200px]">
                  {carrier.discountStrength}
                </td>
                <td className="px-4 py-4 text-right align-top whitespace-nowrap">
                  <Link
                    href="/quote"
                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Compare Rate
                  </Link>
                  <a
                    href={`#carrier-${carrier.id}`}
                    className="block mt-1.5 text-xs text-blue-700 hover:underline"
                  >
                    Local review &darr;
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
