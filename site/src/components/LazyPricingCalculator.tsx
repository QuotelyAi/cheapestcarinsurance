'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';

const InsurancePricingCalculator = dynamic(
  () => import('@/components/InsurancePricingCalculator'),
  {
    ssr: false,
    loading: () => (
      <div className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center text-gray-600">
          Loading interactive rate estimator...
        </div>
      </div>
    ),
  }
);

export default function LazyPricingCalculator() {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <section id="rate-calculator" className="py-14 bg-slate-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 mb-2">
            Interactive Estimate Tool
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Want a Ballpark Rate Before Calling?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Use our 4-step Tulsa auto insurance estimator to see how coverage levels, vehicles, and driving history affect your monthly rate—no phone number required.
          </p>
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-slate-800 transition-colors shadow-sm cursor-pointer"
          >
            Launch 4-Step Rate Estimator
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div id="rate-calculator">
      <InsurancePricingCalculator />
    </div>
  );
}
