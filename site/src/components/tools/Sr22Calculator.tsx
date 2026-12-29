'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';

type ViolationReason = 'dui-apc' | 'uninsured-uved' | 'uninsured-accident' | 'suspended-points';
type VehicleOwnership = 'owner' | 'non-owner';

interface ViolationConfig {
  id: ViolationReason;
  label: string;
  shortLabel: string;
  statutoryContext: string;
  typicalYears: number;
  baseOwnerMonthly: number;
  baseNonOwnerMonthly: number;
  reinstatementNote: string;
}

const VIOLATION_OPTIONS: ViolationConfig[] = [
  {
    id: 'dui-apc',
    label: 'DUI / Actual Physical Control (APC)',
    shortLabel: 'DUI / APC',
    statutoryContext: '47 O.S. § 7-324 & Service Oklahoma Implied Consent / Revocation',
    typicalYears: 3,
    baseOwnerMonthly: 185,
    baseNonOwnerMonthly: 92,
    reinstatementNote:
      'DUI/APC revocations commonly also require Service Oklahoma reinstatement fees, ADSAC assessment, and ignition interlock compliance where ordered.',
  },
  {
    id: 'uninsured-uved',
    label: 'Driving Uninsured / UVED Suspension',
    shortLabel: 'Uninsured / UVED',
    statutoryContext: 'Oklahoma Compulsory Insurance Law (47 O.S. § 7-601) & OKIVS',
    typicalYears: 3,
    baseOwnerMonthly: 132,
    baseNonOwnerMonthly: 68,
    reinstatementNote:
      'If you received an Oklahoma UVED Notice to Respond, resolving diversion promptly may help avoid a formal license suspension. Once suspended, Service Oklahoma typically requires proof of active insurance and reinstatement.',
  },
  {
    id: 'uninsured-accident',
    label: 'At-Fault Uninsured Accident',
    shortLabel: 'Uninsured Crash',
    statutoryContext: 'Oklahoma Financial Responsibility Act (47 O.S. Chapter 7)',
    typicalYears: 3,
    baseOwnerMonthly: 162,
    baseNonOwnerMonthly: 80,
    reinstatementNote:
      'Uninsured crash suspensions often require a damage release, payment agreement, or security deposit alongside your SR-22 filing.',
  },
  {
    id: 'suspended-points',
    label: 'Suspended License / Excessive Points',
    shortLabel: 'Points / Suspension',
    statutoryContext: 'Service Oklahoma Point System & License Reinstatement',
    typicalYears: 3,
    baseOwnerMonthly: 145,
    baseNonOwnerMonthly: 74,
    reinstatementNote:
      'Confirm your exact reinstatement eligibility date and required documents directly with Service Oklahoma before paying filing fees.',
  },
];

// Deterministic SSR fallback date prevents React hydration mismatches; client snapshot resolves local today
const DEFAULT_ISO_DATE = '2026-06-01';
const emptySubscribe = () => () => {};
let cachedClientToday: string | null = null;

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getClientTodaySnapshot(): string {
  if (!cachedClientToday) {
    cachedClientToday = getLocalTodayIso();
  }
  return cachedClientToday;
}

function parseIsoDateSafe(iso: string): Date {
  const parts = iso.split('-').map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }
  return new Date(2026, 5, 1);
}

function addYears(date: Date, years: number): Date {
  const next = new Date(date.getTime());
  next.setFullYear(next.getFullYear() + years);
  return next;
}

function formatLongDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function Sr22Calculator() {
  const [violation, setViolation] = useState<ViolationReason>('dui-apc');
  const todayIso = useSyncExternalStore(
    emptySubscribe,
    getClientTodaySnapshot,
    () => DEFAULT_ISO_DATE
  );
  const [customStartDate, setCustomStartDate] = useState<string | null>(null);
  const startDate = customStartDate ?? todayIso;
  const [ownership, setOwnership] = useState<VehicleOwnership>('owner');

  const result = useMemo(() => {
    const config = VIOLATION_OPTIONS.find((v) => v.id === violation) ?? VIOLATION_OPTIONS[0];
    const start = parseIsoDateSafe(startDate);
    const year1 = addYears(start, 1);
    const year2 = addYears(start, 2);
    const completion = addYears(start, config.typicalYears);

    const baseMonthly =
      ownership === 'owner' ? config.baseOwnerMonthly : config.baseNonOwnerMonthly;
    const monthlyLow = Math.max(45, Math.round(baseMonthly * 0.82));
    const monthlyHigh = Math.round(baseMonthly * 1.24);
    const sixMonthLow = monthlyLow * 6;
    const sixMonthHigh = monthlyHigh * 6;

    return {
      config,
      startFormatted: formatLongDate(start),
      year1Formatted: formatLongDate(year1),
      year2Formatted: formatLongDate(year2),
      completionFormatted: formatLongDate(completion),
      monthlyLow,
      monthlyHigh,
      sixMonthLow,
      sixMonthHigh,
      filingFeeRange: '$15–$50',
    };
  }, [violation, startDate, ownership]);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-blue-800 px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100 bg-white/10 px-2.5 py-1 rounded-full mb-1.5">
            Service Oklahoma SR-22 Planning Tool
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">
            Oklahoma SR-22 3-Year Timeline &amp; Cost Calculator
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-300/40 text-amber-100 px-3.5 py-2 rounded-xl text-xs font-semibold self-start sm:self-center">
          <span>Standard OK Filing: 36 Continuous Months</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Inputs */}
        <div className="lg:col-span-6 p-6 sm:p-8 space-y-7 border-b lg:border-b-0 lg:border-r border-gray-200">
          {/* 1. Violation Reason */}
          <fieldset>
            <legend className="text-sm font-bold text-gray-900 mb-2.5">
              1. Oklahoma Violation / Filing Reason
            </legend>
            <div className="space-y-2.5">
              {VIOLATION_OPTIONS.map((opt) => {
                const active = violation === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setViolation(opt.id)}
                    aria-pressed={active}
                    className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-600/20'
                        : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <span className={`block text-sm font-bold ${active ? 'text-blue-700' : 'text-gray-900'}`}>
                      {opt.label}
                    </span>
                    <span className="block text-xs text-gray-500 mt-0.5">{opt.statutoryContext}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Filing Start Date */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label htmlFor="sr22-start-date" className="text-sm font-bold text-gray-900">
                2. SR-22 Policy &amp; Filing Start Date
              </label>
              <button
                type="button"
                onClick={() => {
                  setCustomStartDate(getLocalTodayIso());
                }}
                className="text-xs font-semibold text-blue-700 hover:underline"
              >
                Use Today
              </button>
            </div>
            <input
              id="sr22-start-date"
              type="date"
              value={startDate}
              onChange={(e) => {
                if (e.target.value) setCustomStartDate(e.target.value);
              }}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
            <p className="mt-1.5 text-xs text-gray-500">
              Enter the effective date your insurer electronically transmits the SR-22 certificate to Service Oklahoma.
            </p>
          </div>

          {/* 3. Vehicle Ownership */}
          <fieldset>
            <legend className="text-sm font-bold text-gray-900 mb-2.5">
              3. Vehicle Ownership Status
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setOwnership('owner')}
                aria-pressed={ownership === 'owner'}
                className={`rounded-xl border p-4 text-left transition-all ${
                  ownership === 'owner'
                    ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-600/20'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <span className={`block text-sm font-bold ${ownership === 'owner' ? 'text-blue-700' : 'text-gray-900'}`}>
                  Owns a Vehicle (Owner SR-22)
                </span>
                <span className="block text-xs text-gray-600 mt-1">
                  Standard Oklahoma auto policy (25/50/25 minimum or full coverage) with SR-22 endorsement attached.
                </span>
              </button>

              <button
                type="button"
                onClick={() => setOwnership('non-owner')}
                aria-pressed={ownership === 'non-owner'}
                className={`rounded-xl border p-4 text-left transition-all ${
                  ownership === 'non-owner'
                    ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-600/20'
                    : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <span className={`block text-sm font-bold ${ownership === 'non-owner' ? 'text-blue-700' : 'text-gray-900'}`}>
                  No Vehicle Owned (Non-Owner SR-22)
                </span>
                <span className="block text-xs text-gray-600 mt-1">
                  Lower-cost liability policy for drivers reinstating an Oklahoma license without a titled car in the household.
                </span>
              </button>
            </div>
          </fieldset>

          {/* Policy-Lapse Clock Reset Warning */}
          <div
            role="alert"
            className="rounded-xl border-2 border-red-200 bg-red-50 p-4 text-red-950"
          >
            <div className="flex items-start gap-3">
              <svg
                className="w-5 h-5 text-red-600 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                />
              </svg>
              <div className="text-xs leading-relaxed">
                <p className="font-bold text-red-900 text-sm mb-1">
                  Critical Warning: Policy-Lapse Clock Reset (SR-26 Filing)
                </p>
                <p>
                  If your policy cancels or lapses for <strong>even a single day</strong> during the 3-year window, your insurer is required to file an <strong>SR-26 cancellation notice</strong> with Service Oklahoma. That can trigger immediate license re-suspension, additional reinstatement fees, and a <strong>full restart of your 3-year SR-22 clock</strong>. Always enable autopay and never cancel until Service Oklahoma confirms your obligation is complete.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Projected Timeline & Action Checklist */}
        <div className="lg:col-span-6 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            {/* Projected Completion Card */}
            <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Projected 3-Year Service Oklahoma End Date
              </span>
              <p className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-gray-900">
                {result.completionFormatted}
              </p>
              <p className="mt-1 text-xs text-gray-600">
                Based on {result.config.typicalYears} continuous years (36 months) starting{' '}
                <strong className="text-gray-900">{result.startFormatted}</strong> with zero coverage lapses.
              </p>

              {/* Milestone Timeline */}
              <ol className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                <li className="rounded-lg bg-blue-50 border border-blue-100 p-2.5">
                  <span className="block font-bold text-blue-800">Day 1</span>
                  <span className="block text-gray-700 mt-0.5">{result.startFormatted}</span>
                </li>
                <li className="rounded-lg bg-gray-50 border border-gray-200 p-2.5">
                  <span className="block font-bold text-gray-800">Year 1 Check</span>
                  <span className="block text-gray-600 mt-0.5">{result.year1Formatted}</span>
                </li>
                <li className="rounded-lg bg-gray-50 border border-gray-200 p-2.5">
                  <span className="block font-bold text-gray-800">Year 2 Check</span>
                  <span className="block text-gray-600 mt-0.5">{result.year2Formatted}</span>
                </li>
                <li className="rounded-lg bg-emerald-50 border border-emerald-200 p-2.5">
                  <span className="block font-bold text-emerald-800">Month 36 End</span>
                  <span className="block text-emerald-900 mt-0.5">{result.completionFormatted}</span>
                </li>
              </ol>
            </div>

            {/* Estimated Fee & Monthly Range */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <span className="block text-xs font-semibold text-gray-500">
                  Typical Carrier SR-22 Filing Fee
                </span>
                <span className="block text-2xl font-extrabold text-gray-900 mt-1">
                  {result.filingFeeRange}
                </span>
                <span className="block text-xs text-gray-500 mt-1">
                  One-time electronic filing fee (separate from Service OK reinstatement fees)
                </span>
              </div>

              <div className="bg-white rounded-2xl border border-gray-200 p-4">
                <span className="block text-xs font-semibold text-gray-500">
                  Illustrative {ownership === 'owner' ? 'Owner' : 'Non-Owner'} Range
                </span>
                <span className="block text-2xl font-extrabold text-gray-900 mt-1">
                  ${result.monthlyLow}–${result.monthlyHigh}
                  <span className="text-xs font-semibold text-gray-500"> /mo</span>
                </span>
                <span className="block text-xs text-gray-500 mt-1">
                  6-mo range: ${result.sixMonthLow.toLocaleString()}–${result.sixMonthHigh.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Violation-specific Note */}
            <div className="bg-blue-50/70 rounded-xl border border-blue-100 p-4 text-xs text-gray-700 leading-relaxed">
              <strong className="text-blue-900">Oklahoma {result.config.shortLabel} Note:</strong>{' '}
              {result.config.reinstatementNote}
            </div>

            {/* Actionable Next-Step Checklist */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h3 className="text-sm font-bold text-gray-900 mb-3">
                Your Oklahoma SR-22 Next-Step Checklist
              </h3>
              <ul className="space-y-2.5 text-xs text-gray-700 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-[11px] shrink-0">
                    1
                  </span>
                  <span>
                    <strong>Verify reinstatement status</strong> with Service Oklahoma to confirm whether an Owner or Non-Owner SR-22 is required.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-[11px] shrink-0">
                    2
                  </span>
                  <span>
                    <strong>Compare {carrierCount} Oklahoma carriers</strong> — non-standard insurers frequently offer dramatically different rates after a {result.config.shortLabel.toLowerCase()}.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-[11px] shrink-0">
                    3
                  </span>
                  <span>
                    <strong>Bind &amp; file electronically</strong> so your SR-22 transmits to Service Oklahoma the same business day, and enable autopay to prevent an SR-26 lapse.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white font-bold text-[11px] shrink-0">
                    4
                  </span>
                  <span>
                    <strong>Confirm completion after {result.completionFormatted}</strong> with Service Oklahoma before requesting SR-22 removal from your policy.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* CTAs + Disclosure */}
          <div className="space-y-3 pt-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                href="/quote"
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-blue-700 transition-colors"
              >
                Get Fast SR-22 Quotes
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href={ownership === 'non-owner' ? '/coverage/non-owner' : '/coverage/sr22'}
                className="flex items-center justify-center gap-1.5 rounded-xl border border-blue-200 bg-white px-5 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50 transition-colors"
              >
                {ownership === 'non-owner' ? 'Non-Owner SR-22 Guide' : 'Oklahoma SR-22 Guide'}
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-gray-600">
              <Link href="/coverage/sr22" className="text-blue-700 hover:underline font-medium">
                Read Full SR-22 Guide
              </Link>
              <span>&middot;</span>
              <a
                href={`tel:${agencyConfig.telephoneE164}`}
                className="font-semibold text-blue-700 hover:underline"
              >
                Call {agencyConfig.phone}
              </a>
            </div>

            <p className="text-[11px] leading-relaxed text-gray-500 border-t border-gray-200 pt-3">
              <strong>Illustrative Timeline &amp; Cost Disclosure:</strong> Completion dates and monthly ranges are illustrative Oklahoma planning estimates, not legal advice or binding carrier quotes. Always verify exact filing length and reinstatement conditions directly with Service Oklahoma. {oklahomaCompliance.disclosures.notAllCarriers}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
