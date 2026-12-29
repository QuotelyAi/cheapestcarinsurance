'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { agencyConfig, carrierCount, oklahomaCompliance } from '@/lib/config';

type AgeBand = '16-24' | '25-34' | '35-54' | '55+';
type DrivingRecord = 'clean' | 'ticket' | 'accident' | 'dui-sr22';
type CoverageLevel = 'min-25-50-25' | 'enhanced-50-100-50' | 'full-1000' | 'full-500';

interface LocationOption {
  id: string;
  label: string;
  regionLabel: string;
  sampleZips: string;
  multiplier: number;
  hailRiskNote: string;
}

const OKLAHOMA_LOCATIONS: LocationOption[] = [
  {
    id: 'tulsa-central',
    label: 'Tulsa (Central / Midtown / East — 74104–74146)',
    regionLabel: 'Tulsa Metro Core',
    sampleZips: '74104, 74114, 74129, 74135, 74145, 74146',
    multiplier: 1.12,
    hailRiskNote: 'High I-44 / US-169 corridor density and spring hailstorm exposure.',
  },
  {
    id: 'tulsa-south',
    label: 'South Tulsa (74133, 74136, 74137)',
    regionLabel: 'South Tulsa',
    sampleZips: '74133, 74136, 74137',
    multiplier: 1.03,
    hailRiskNote: 'Suburban garaging helps, though spring hailstorms still drive comprehensive claims.',
  },
  {
    id: 'broken-arrow',
    label: 'Broken Arrow (74011–74014)',
    regionLabel: 'Broken Arrow',
    sampleZips: '74011, 74012, 74013, 74014',
    multiplier: 0.97,
    hailRiskNote: 'SH-51 commuter corridor with frequent Wagoner & Tulsa County hail cells.',
  },
  {
    id: 'owasso',
    label: 'Owasso (74055)',
    regionLabel: 'Owasso',
    sampleZips: '74055',
    multiplier: 0.94,
    hailRiskNote: 'US-169 commuter traffic; generally more favorable suburban territory pricing.',
  },
  {
    id: 'bixby',
    label: 'Bixby (74008)',
    regionLabel: 'Bixby',
    sampleZips: '74008',
    multiplier: 0.93,
    hailRiskNote: 'Lower theft density with open-sky exposure to severe spring hailstorms.',
  },
  {
    id: 'jenks',
    label: 'Jenks (74037)',
    regionLabel: 'Jenks',
    sampleZips: '74037',
    multiplier: 0.95,
    hailRiskNote: 'Creek Turnpike & US-75 commuter traffic with moderate suburban rating factors.',
  },
  {
    id: 'sand-springs',
    label: 'Sand Springs & Sapulpa (74063, 74066)',
    regionLabel: 'West Tulsa / Creek County',
    sampleZips: '74063, 74066, 74067',
    multiplier: 0.96,
    hailRiskNote: 'US-412 and I-44 traffic corridors; wind and hail protection strongly recommended.',
  },
  {
    id: 'oklahoma-city',
    label: 'Oklahoma City Metro (73102–73170)',
    regionLabel: 'Oklahoma City Metro',
    sampleZips: '73102, 73112, 73120, 73159, 73170',
    multiplier: 1.15,
    hailRiskNote: 'High I-35 / I-40 urban crash volume and major hail-alley comprehensive risk.',
  },
  {
    id: 'rural-oklahoma',
    label: 'Other Oklahoma / Smaller Towns',
    regionLabel: 'Statewide Oklahoma',
    sampleZips: '74017, 74021, 74033, 74401',
    multiplier: 0.88,
    hailRiskNote: 'Lower urban crash density, but rural deer strikes and hail still make comprehensive valuable.',
  },
];

const AGE_OPTIONS: Array<{ id: AgeBand; label: string; sub: string; multiplier: number }> = [
  { id: '16-24', label: '16–24', sub: 'Young / New Driver', multiplier: 1.62 },
  { id: '25-34', label: '25–34', sub: 'Early Adult', multiplier: 1.12 },
  { id: '35-54', label: '35–54', sub: 'Experienced Driver', multiplier: 1.0 },
  { id: '55+', label: '55+', sub: 'Mature Driver', multiplier: 0.94 },
];

const RECORD_OPTIONS: Array<{
  id: DrivingRecord;
  label: string;
  sub: string;
  multiplier: number;
  sr22Note?: boolean;
}> = [
  { id: 'clean', label: 'Clean Record', sub: 'No violations in 3–5 yrs', multiplier: 1.0 },
  { id: 'ticket', label: '1 Speeding Ticket', sub: 'Minor moving violation', multiplier: 1.2 },
  { id: 'accident', label: '1 At-Fault Accident', sub: 'Prior liability claim', multiplier: 1.42 },
  {
    id: 'dui-sr22',
    label: 'DUI / SR-22 Filing',
    sub: 'High-risk / Service OK filing',
    multiplier: 1.82,
    sr22Note: true,
  },
];

const COVERAGE_OPTIONS: Array<{
  id: CoverageLevel;
  label: string;
  limits: string;
  description: string;
  baseMonthly: number;
  hasComprehensive: boolean;
  deductibleLabel: string;
}> = [
  {
    id: 'min-25-50-25',
    label: 'Oklahoma 25/50/25 Liability Only',
    limits: '25/50/25',
    description: 'Meets 47 O.S. § 7-601 state minimums. Covers others only — no hail or collision.',
    baseMonthly: 64,
    hasComprehensive: false,
    deductibleLabel: 'No Comp/Collision',
  },
  {
    id: 'enhanced-50-100-50',
    label: 'Enhanced 50/100/50 Liability',
    limits: '50/100/50',
    description: 'Double Oklahoma minimum liability limits to better protect personal assets.',
    baseMonthly: 84,
    hasComprehensive: false,
    deductibleLabel: 'No Comp/Collision',
  },
  {
    id: 'full-1000',
    label: 'Full Coverage ($1,000 Deductible)',
    limits: '50/100/50 + Comp & Coll',
    description: 'Includes Oklahoma hail, storm, theft, and collision with lower monthly cost.',
    baseMonthly: 158,
    hasComprehensive: true,
    deductibleLabel: '$1,000 Comp/Coll',
  },
  {
    id: 'full-500',
    label: 'Full Coverage ($500 Deductible)',
    limits: '100/300/50 + Comp & Coll',
    description: 'Lower out-of-pocket deductible after hail damage, glass loss, or a crash.',
    baseMonthly: 186,
    hasComprehensive: true,
    deductibleLabel: '$500 Comp/Coll',
  },
];

function resolveLocationFromZip(zipRaw: string): string | null {
  const zip = zipRaw.replace(/\D/g, '');
  if (zip.length < 5) return null;
  const num = parseInt(zip, 10);
  if (['74133', '74136', '74137'].includes(zip)) return 'tulsa-south';
  if (num >= 74101 && num <= 74199) return 'tulsa-central';
  if (num >= 74011 && num <= 74014) return 'broken-arrow';
  if (zip === '74055') return 'owasso';
  if (zip === '74008') return 'bixby';
  if (zip === '74037') return 'jenks';
  if (['74063', '74066', '74067'].includes(zip)) return 'sand-springs';
  if (num >= 73101 && num <= 73199) return 'oklahoma-city';
  if (num >= 73001 && num <= 74999) return 'rural-oklahoma';
  return null;
}

export default function CoverageCalculator() {
  const [locationId, setLocationId] = useState<string>('tulsa-central');
  const [zipInput, setZipInput] = useState<string>('74145');
  const [ageBand, setAgeBand] = useState<AgeBand>('35-54');
  const [record, setRecord] = useState<DrivingRecord>('clean');
  const [coverage, setCoverage] = useState<CoverageLevel>('full-1000');

  const [multiCar, setMultiCar] = useState<boolean>(false);
  const [homeBundle, setHomeBundle] = useState<boolean>(false);
  const [goodStudent, setGoodStudent] = useState<boolean>(false);
  const [includeUm, setIncludeUm] = useState<boolean>(true);

  const handleZipChange = (value: string) => {
    const cleaned = value.replace(/\D/g, '').slice(0, 5);
    setZipInput(cleaned);
    const matched = resolveLocationFromZip(cleaned);
    if (matched) {
      setLocationId(matched);
    }
  };

  const result = useMemo(() => {
    const loc = OKLAHOMA_LOCATIONS.find((l) => l.id === locationId) ?? OKLAHOMA_LOCATIONS[0];
    const age = AGE_OPTIONS.find((a) => a.id === ageBand) ?? AGE_OPTIONS[2];
    const rec = RECORD_OPTIONS.find((r) => r.id === record) ?? RECORD_OPTIONS[0];
    const cov = COVERAGE_OPTIONS.find((c) => c.id === coverage) ?? COVERAGE_OPTIONS[2];

    const umMonthlyAddon = includeUm ? (cov.hasComprehensive ? 14 : 11) : 0;
    const rawMonthly = (cov.baseMonthly + umMonthlyAddon) * loc.multiplier * age.multiplier * rec.multiplier;

    let discountPct = 0;
    if (multiCar) discountPct += 0.1;
    if (homeBundle) discountPct += 0.12;
    if (goodStudent && ageBand === '16-24') discountPct += 0.08;
    // Cap illustrative combined discount conservatively
    discountPct = Math.min(discountPct, 0.25);

    const discountedMid = rawMonthly * (1 - discountPct);
    const monthlyLow = Math.max(38, Math.round(discountedMid * 0.86));
    const monthlyHigh = Math.max(monthlyLow + 18, Math.round(discountedMid * 1.16));
    const sixMonthLow = monthlyLow * 6;
    const sixMonthHigh = monthlyHigh * 6;

    // Oklahoma Hail & UM Protection Score (0-100)
    let score = 25; // Base statutory 25/50/25 liability compliance
    if (coverage === 'enhanced-50-100-50') score += 15;
    if (coverage === 'full-1000') score += 45;
    if (coverage === 'full-500') score += 53;
    if (includeUm) score += 22;
    score = Math.min(100, score);

    let protectionTier: { label: string; colorClass: string; barClass: string; summary: string };
    if (score >= 85) {
      protectionTier = {
        label: 'Strong Oklahoma Hail & UM Shield',
        colorClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
        barClass: 'bg-emerald-500',
        summary: 'Covers spring hailstorms, theft, collision, and Oklahoma uninsured motorists.',
      };
    } else if (score >= 60) {
      protectionTier = {
        label: 'Solid Protection (Review Gaps)',
        colorClass: 'text-blue-700 bg-blue-50 border-blue-200',
        barClass: 'bg-blue-600',
        summary: cov.hasComprehensive
          ? 'Vehicle storm damage is covered; adding UM/UIM protects you from uninsured drivers.'
          : 'Higher liability limits + UM help protect injuries, but your vehicle has no hail/storm coverage.',
      };
    } else {
      protectionTier = {
        label: 'Basic Legal Minimum (High Out-of-Pocket Risk)',
        colorClass: 'text-amber-800 bg-amber-50 border-amber-200',
        barClass: 'bg-amber-500',
        summary: 'Legally compliant under 47 O.S. § 7-601, but leaves your own vehicle exposed to Tulsa hail and uninsured drivers.',
      };
    }

    // Personalized money-saving & coverage tips
    const tips: string[] = [];
    if (!homeBundle) {
      tips.push(
        'Bundle Oklahoma homeowners or renters insurance with auto — multi-policy discounts are often one of the largest rate reducers.'
      );
    }
    if (coverage === 'full-500') {
      tips.push(
        'Compare a $1,000 comprehensive/collision deductible against $500 to see if the 6-month savings outweigh the deductible gap.'
      );
    }
    if (coverage === 'min-25-50-25' || !includeUm) {
      tips.push(
        'Ask to price 25/50 Uninsured Motorist (UM) alongside liability — Oklahoma has a high uninsured driver rate and UM is often modest per month.'
      );
    }
    if (record === 'dui-sr22') {
      tips.push(
        `Non-standard carriers price SR-22 filings very differently in Oklahoma. Comparing across all ${carrierCount} carriers avoids paying standard-carrier surcharges.`
      );
    } else if (record === 'ticket' || record === 'accident') {
      tips.push(
        'Some Oklahoma insurers surcharge minor tickets or a single accident for 3 years while others look back 5 years — carrier selection matters.'
      );
    }
    if (ageBand === '16-24' && !goodStudent) {
      tips.push(
        'Full-time high school or college students with a B average (3.0+ GPA) often qualify for Good Student discounts.'
      );
    }
    if (ageBand === '55+') {
      tips.push(
        'Drivers 55+ in Oklahoma can often unlock a statutory defensive driving course discount for 3 years with participating carriers.'
      );
    }
    if (!multiCar) {
      tips.push(
        'Insuring all household vehicles on one policy or setting up autopay/paid-in-full billing can trim 6-month premiums further.'
      );
    }
    tips.push(
      `Compare real underwriting quotes across ${carrierCount} Oklahoma carriers — territory pricing in ${loc.regionLabel} varies significantly by insurer.`
    );

    return {
      loc,
      age,
      rec,
      cov,
      monthlyLow,
      monthlyHigh,
      sixMonthLow,
      sixMonthHigh,
      discountPct: Math.round(discountPct * 100),
      score,
      protectionTier,
      tips: tips.slice(0, 4),
    };
  }, [locationId, ageBand, record, coverage, multiCar, homeBundle, goodStudent, includeUm]);

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700 px-6 py-5 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-100 bg-white/10 px-2.5 py-1 rounded-full mb-1.5">
            Interactive Oklahoma Planning Tool
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">
            Oklahoma Auto Coverage &amp; Rate Range Calculator
          </h2>
        </div>
        <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-300/40 text-emerald-100 px-3.5 py-2 rounded-xl text-xs font-semibold self-start sm:self-center">
          <svg className="w-4 h-4 text-emerald-300 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
          <span>47 O.S. &sect; 7-601 Compliant (25/50/25+)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Controls */}
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-7 border-b lg:border-b-0 lg:border-r border-gray-200">
          {/* 1. Location & ZIP */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="ok-city-select" className="text-sm font-bold text-gray-900">
                1. Oklahoma City or Tulsa ZIP Code
              </label>
              <span className="text-xs text-gray-500">Territory Rating Factor</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <select
                  id="ok-city-select"
                  value={locationId}
                  onChange={(e) => setLocationId(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                >
                  {OKLAHOMA_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ok-zip-input" className="sr-only">
                  5-digit Oklahoma ZIP code
                </label>
                <input
                  id="ok-zip-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={zipInput}
                  onChange={(e) => handleZipChange(e.target.value)}
                  placeholder="ZIP (e.g. 74145)"
                  className="w-full rounded-xl border border-gray-300 bg-white px-3.5 py-2.5 text-sm font-medium text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />
              </div>
            </div>
            <p className="mt-1.5 text-xs text-gray-500">{result.loc.hailRiskNote}</p>
          </div>

          {/* 2. Driver Age Band */}
          <fieldset>
            <legend className="text-sm font-bold text-gray-900 mb-2.5">
              2. Primary Driver Age Band
            </legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {AGE_OPTIONS.map((opt) => {
                const active = ageBand === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAgeBand(opt.id)}
                    aria-pressed={active}
                    className={`rounded-xl border p-3 text-left transition-all ${
                      active
                        ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-600/20'
                        : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <span className={`block text-base font-bold ${active ? 'text-blue-700' : 'text-gray-900'}`}>
                      {opt.label}
                    </span>
                    <span className="block text-xs text-gray-500 mt-0.5">{opt.sub}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 3. Driving Record */}
          <fieldset>
            <legend className="text-sm font-bold text-gray-900 mb-2.5">
              3. Driving History (Past 3–5 Years)
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {RECORD_OPTIONS.map((opt) => {
                const active = record === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRecord(opt.id)}
                    aria-pressed={active}
                    className={`rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-600/20'
                        : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <span className={`block text-sm font-bold ${active ? 'text-blue-700' : 'text-gray-900'}`}>
                      {opt.label}
                    </span>
                    <span className="block text-xs text-gray-500 mt-0.5">{opt.sub}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 4. Coverage Level */}
          <fieldset>
            <legend className="text-sm font-bold text-gray-900 mb-2.5">
              4. Coverage Level &amp; Deductible
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COVERAGE_OPTIONS.map((opt) => {
                const active = coverage === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCoverage(opt.id)}
                    aria-pressed={active}
                    className={`rounded-xl border p-3.5 text-left transition-all ${
                      active
                        ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-600/20'
                        : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-sm font-bold ${active ? 'text-blue-700' : 'text-gray-900'}`}>
                        {opt.label}
                      </span>
                    </div>
                    <span className="inline-block text-[11px] font-semibold text-blue-700 bg-blue-100/70 px-2 py-0.5 rounded mt-1">
                      {opt.limits}
                    </span>
                    <span className="block text-xs text-gray-600 mt-1.5 leading-snug">
                      {opt.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 5. Discount & Protection Toggles */}
          <div>
            <p className="text-sm font-bold text-gray-900 mb-2.5">
              5. Oklahoma Discounts &amp; Uninsured Motorist Toggle
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3 cursor-pointer hover:bg-gray-50">
                <div>
                  <span className="block text-sm font-semibold text-gray-900">Multi-Car Policy</span>
                  <span className="block text-xs text-gray-500">2+ household vehicles</span>
                </div>
                <input
                  type="checkbox"
                  checked={multiCar}
                  onChange={(e) => setMultiCar(e.target.checked)}
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                />
              </label>

              <label className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3 cursor-pointer hover:bg-gray-50">
                <div>
                  <span className="block text-sm font-semibold text-gray-900">Home / Renters Bundle</span>
                  <span className="block text-xs text-gray-500">Multi-policy discount</span>
                </div>
                <input
                  type="checkbox"
                  checked={homeBundle}
                  onChange={(e) => setHomeBundle(e.target.checked)}
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                />
              </label>

              <label className="flex items-center justify-between gap-3 rounded-xl border border-gray-200 p-3 cursor-pointer hover:bg-gray-50">
                <div>
                  <span className="block text-sm font-semibold text-gray-900">Good Student (Age 16–24)</span>
                  <span className="block text-xs text-gray-500">
                    {ageBand === '16-24' ? '3.0+ GPA eligible' : 'Applies to 16–24 band'}
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={goodStudent}
                  onChange={(e) => setGoodStudent(e.target.checked)}
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                />
              </label>

              <label className="flex items-center justify-between gap-3 rounded-xl border border-blue-200 bg-blue-50/40 p-3 cursor-pointer hover:bg-blue-50">
                <div>
                  <span className="block text-sm font-semibold text-gray-900">Uninsured Motorist (UM)</span>
                  <span className="block text-xs text-gray-600">Strongly advised in OK</span>
                </div>
                <input
                  type="checkbox"
                  checked={includeUm}
                  onChange={(e) => setIncludeUm(e.target.checked)}
                  className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-600"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right: Instant Visual Results */}
        <div className="lg:col-span-5 bg-slate-50 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            {/* Estimated Range Card */}
            <div className="bg-white rounded-2xl border border-blue-100 shadow-sm p-5">
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Illustrative Oklahoma Estimate
                </span>
                <span className="text-xs font-medium text-gray-500">{result.loc.regionLabel}</span>
              </div>

              <div className="mt-2 flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                  ${result.monthlyLow}–${result.monthlyHigh}
                </span>
                <span className="text-sm font-semibold text-gray-500">/ month</span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600">
                <span>
                  6-Month Term:{' '}
                  <strong className="text-gray-900">
                    ${result.sixMonthLow.toLocaleString()}–${result.sixMonthHigh.toLocaleString()}
                  </strong>
                </span>
                {result.discountPct > 0 && (
                  <span className="inline-flex items-center text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    ~{result.discountPct}% bundle/discount factored
                  </span>
                )}
              </div>

              {/* Statutory Compliance Badge */}
              <div className="mt-4 pt-4 border-t border-gray-100 flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <div className="text-xs text-gray-600 leading-relaxed">
                  <strong className="text-gray-900">Meets 47 O.S. &sect; 7-601 &amp; OKIVS</strong>:{' '}
                  {result.cov.limits} meets or exceeds Oklahoma&rsquo;s 25/50/25 compulsory liability law.
                  {record === 'dui-sr22' && (
                    <span className="block text-amber-800 font-medium mt-1">
                      SR-22 note: Add ~$15–$50 one-time carrier filing fee.{' '}
                      <Link href="/tools/sr22-timeline-calculator" className="underline text-blue-700">
                        Check your 3-year SR-22 timeline &rarr;
                      </Link>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Oklahoma Hail & UM Protection Score */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-sm font-bold text-gray-900">
                  Oklahoma Hail &amp; UM Protection Score
                </span>
                <span className="text-lg font-extrabold text-gray-900">{result.score}/100</span>
              </div>
              <div
                className="w-full h-3 bg-gray-100 rounded-full overflow-hidden"
                role="progressbar"
                aria-valuenow={result.score}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Oklahoma hail and uninsured motorist protection score"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${result.protectionTier.barClass}`}
                  style={{ width: `${result.score}%` }}
                />
              </div>
              <div className={`mt-3 inline-block text-xs font-semibold px-2.5 py-1 rounded-full border ${result.protectionTier.colorClass}`}>
                {result.protectionTier.label}
              </div>
              <p className="mt-2 text-xs text-gray-600 leading-relaxed">
                {result.protectionTier.summary}
              </p>

              {/* Quick Coverage Checklist */}
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-gray-700">
                  <span className="text-emerald-600 font-bold">&#10003;</span>
                  <span>25/50/25+ Liability</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-700">
                  <span className={result.cov.hasComprehensive ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                    {result.cov.hasComprehensive ? '✓' : '✕'}
                  </span>
                  <span>Tulsa Hail &amp; Storm</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-700">
                  <span className={includeUm ? 'text-emerald-600 font-bold' : 'text-amber-600 font-bold'}>
                    {includeUm ? '✓' : '✕'}
                  </span>
                  <span>Uninsured Motorist</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-700">
                  <span className="text-blue-600 font-bold">&bull;</span>
                  <span>{result.cov.deductibleLabel}</span>
                </div>
              </div>
            </div>

            {/* Personalized Money-Saving Tips */}
            <div className="bg-white rounded-2xl border border-gray-200 p-5">
              <h3 className="text-sm font-bold text-gray-900 mb-2.5">
                Personalized Oklahoma Savings Playbook
              </h3>
              <ul className="space-y-2 text-xs text-gray-700 leading-relaxed">
                {result.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold text-[10px] shrink-0">
                      {index + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Primary CTA & Compliance Disclaimer */}
          <div className="space-y-3 pt-2">
            <Link
              href="/quote"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-base font-bold text-white shadow-sm hover:bg-blue-700 transition-colors"
            >
              Lock In Real Carrier Quotes
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <div className="flex items-center justify-center gap-4 text-xs text-gray-600">
              <span>Compare {carrierCount} Oklahoma carriers</span>
              <span>&middot;</span>
              <a
                href={`tel:${agencyConfig.telephoneE164}`}
                className="font-semibold text-blue-700 hover:underline"
              >
                Call {agencyConfig.phone}
              </a>
            </div>
            <p className="text-[11px] leading-relaxed text-gray-500 border-t border-gray-200 pt-3">
              <strong>Planning Estimate Disclosure:</strong> Outputs are illustrative Oklahoma planning ranges for educational comparison only and are not binding carrier quotes. {oklahomaCompliance.disclosures.quoteAccuracy}{' '}
              {oklahomaCompliance.disclosures.notAllCarriers}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
