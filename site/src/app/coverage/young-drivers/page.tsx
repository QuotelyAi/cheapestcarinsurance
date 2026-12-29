import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import CoveragePillarLinks from '@/components/CoveragePillarLinks';
import TulsaCityHubLinks from '@/components/TulsaCityHubLinks';
import {
  agencyConfig,
  authoritativeSources,
  carrierCount,
  founderConfig,
  oklahomaCompliance,
} from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import {
  buildBreadcrumbNode,
  buildCityAreaServed,
  buildFaqNode,
  buildGraph,
  buildHowToNode,
  buildServiceNode,
  buildWebPageNode,
  OKLAHOMA_STATE_WIKIDATA,
  SCHEMA_IDS,
  toCanonicalUrl,
} from '@/lib/schema';

const PAGE_PATH = '/coverage/young-drivers';
const PAGE_URL = toCanonicalUrl(PAGE_PATH);

export const metadata = buildMetadata({
  title: 'Teen, Student & Young Driver Car Insurance in Tulsa, OK (2026–2027)',
  absoluteTitle: true,
  description:
    'Find affordable car insurance for teens, college students (TU, OSU-Tulsa, TCC, ORU) & young drivers ages 16–24 in Tulsa, OK. Compare Oklahoma GDL rules, Good Student & telematics discounts across 10 carriers.',
  path: PAGE_PATH,
  keywords: [
    'cheap car insurance for young drivers oklahoma',
    'cheap car insurance for teens tulsa',
    'teen car insurance oklahoma',
    'college student car insurance tulsa',
    'oklahoma gdl teen driver insurance',
    'first time driver car insurance tulsa ok',
    'good student auto insurance discount oklahoma',
  ],
});

const youngDriverFaqs: Array<{ question: string; answer: string }> = [
  {
    question: 'Who offers the cheapest insurance for young drivers?',
    answer:
      'In Tulsa and Oklahoma, carriers with strong Good Student, Driver’s Education, and telematics programs—such as GEICO, Progressive, Mercury Insurance, Safeco, and National General—frequently deliver the most competitive rates for clean-record young drivers added to a family policy. For independent young adults on a tight budget or with a recent speeding ticket, comparing non-standard Oklahoma carriers like Equity, Harbor, or Falcon alongside standard insurers reveals the lowest real quote.',
  },
  {
    question: "What's the cheapest way to insure a young driver?",
    answer:
      'The single biggest money-saver in Oklahoma is keeping a teen or college driver on a parent or guardian’s multi-vehicle policy instead of buying a separate standalone policy. Stack that with a Good Student discount (3.0+ GPA / B average), an approved Oklahoma Driver’s Ed certificate, a telematics app (Progressive Snapshot, GEICO DriveEasy, Safeco RightTrack, Mercury RealDrive), and assigning the teen to the household’s safest modest-value vehicle.',
  },
  {
    question: 'What is the cheapest auto insurance for teens?',
    answer:
      'The cheapest teen auto insurance setup pairs a family multi-car policy with an older, paid-off, high-safety-rated sedan carrying Oklahoma 25/50/25 (or higher 50/100/50) liability plus uninsured motorist—avoiding collision/comprehensive on low-value starter cars while maximizing Good Student and telematics credits. Always compare at least 10 Oklahoma carriers before adding a newly licensed 16-year-old, because one carrier can double a family’s rate while another prices teens far more favorably.',
  },
  {
    question: 'What is the cheapest way to insure my 17 year old son?',
    answer:
      'Because 16- and 17-year-old male drivers statistically carry higher crash-frequency pricing across Oklahoma insurers, keep your 17-year-old son on your family policy rather than a standalone policy, avoid sports cars or high-horsepower trucks, submit his high school transcript for the Good Student discount (3.0+ GPA), enroll him in a telematics monitoring program, and compare all 10 carriers we represent at the exact time he earns his Oklahoma Intermediate License.',
  },
  {
    question: 'How much will my insurance go up adding my 16 year old son?',
    answer:
      'Adding a 16-year-old newly licensed driver to an Oklahoma family policy commonly represents the sharpest single-year rate jump a household sees—often increasing the household premium substantially depending on the vehicle assigned, coverage limits, Tulsa ZIP code, and carrier underwriting rules. Re-shopping across 10 independent Oklahoma carriers the month your teen earns their Intermediate License frequently cuts that increase dramatically compared to staying with your existing insurer automatically.',
  },
  {
    question: 'Is $200 a month for car insurance normal?',
    answer:
      'For a young or first-time driver in Tulsa—especially a driver under age 25 carrying full coverage on a financed vehicle—$200 per month or more is fairly common in Oklahoma due to limited driving history, metro traffic density, and severe hail risk. However, clean-record young drivers carrying liability-only on a paid-off car or stacking family, Good Student, and telematics discounts can often qualify for significantly lower monthly premiums by comparing multiple carriers.',
  },
  {
    question: 'How much does car insurance typically cost in Tulsa for a first-time driver?',
    answer:
      'First-time driver premiums in Tulsa depend heavily on age (16 vs. 19 vs. 22), whether you are rated on a parent’s policy or a standalone policy, vehicle value, and liability-only vs. full coverage. Because first-time drivers lack prior insurance history, rates are highest during the first 6 to 12 months. Staying ticket-free and re-shopping after 6 to 12 months of continuous coverage unlocks meaningful rate drops.',
  },
  {
    question: 'Is my girlfriend covered if she drives my car?',
    answer:
      'In Oklahoma, an occasional licensed driver who does not live at your address and drives your car with permission is typically covered under permissive use—unless your policy is a named-driver-only policy or specifically excludes her. If your girlfriend, boyfriend, or college roommate lives with you or drives your vehicle regularly, Oklahoma insurers require listing them on your policy to avoid a coverage denial after a crash.',
  },
  {
    question: 'What discounts can help Tulsa young drivers lower premiums without reducing essential coverage?',
    answer:
      'Young Tulsa drivers can stack Good Student (3.0 GPA / Dean’s List), Oklahoma Driver’s Education, Student Away at School (100+ miles without a car), telematics safe-driving apps, multi-vehicle household bundling, paperless/auto-pay, and paid-in-full discounts—all without cutting bodily injury liability limits or dropping critical uninsured motorist coverage.',
  },
  {
    question: 'Does EBT give you car insurance?',
    answer:
      'No. EBT and SNAP benefits cannot be used to pay auto insurance premiums, and Oklahoma does not offer a state-subsidized car insurance program for young or low-income drivers. Budget-conscious students and first-time drivers can minimize costs legally by choosing state-minimum 25/50/25 liability on a paid-off vehicle, comparing non-standard and standard carriers, and maintaining zero coverage lapses.',
  },
];

const familySteps = [
  {
    name: 'Verify Learner Permit vs. Intermediate License Timing',
    text: 'Check with your licensed agent while your teen holds an Oklahoma Learner Permit (age 15½–16). Most insurers do not charge a full youth rating until the teen passes their drive test and receives their Oklahoma Intermediate License.',
    anchorId: 'step-gdl-timing',
  },
  {
    name: 'Re-Shop All 10 Carriers Before Adding Your Teen',
    text: 'Your current insurer might be affordable for experienced adults yet very expensive for a 16-year-old. Compare GEICO, Progressive, Mercury, Safeco, National General, and regional Oklahoma carriers side by side before adding your teen.',
    anchorId: 'step-reshop-carriers',
  },
  {
    name: 'Assign the Teen to the Safest Modest-Value Vehicle',
    text: 'Avoid pairing a new teen driver with a newer luxury SUV, EV, or sports car. A modest, paid-off sedan with high IIHS crash-test scores and electronic stability control keeps both liability and physical damage costs far lower.',
    anchorId: 'step-vehicle-assignment',
  },
  {
    name: 'Stack Good Student, Driver’s Ed & Telematics Discounts',
    text: 'Submit report cards or college transcripts (3.0+ GPA), Oklahoma high school or state-approved Driver’s Ed certificates, and enroll in a safe-driving app (Snapshot, DriveEasy, RightTrack, or RealDrive) to reward smooth daytime driving.',
    anchorId: 'step-stack-discounts',
  },
  {
    name: 'Re-Quote at Age 18, 21, 25 & Graduation Milestones',
    text: 'Young-driver surcharges taper steadily with each clean year of driving. Re-compare Oklahoma carriers at age 18, 21, college graduation, and age 25—or whenever your student moves 100+ miles away without a vehicle.',
    anchorId: 'step-age-milestones',
  },
];

const pageGraph = buildGraph([
  buildWebPageNode({
    path: PAGE_PATH,
    name: 'Teen, Student & Young Driver Car Insurance in Tulsa, OK (2026–2027)',
    description:
      'Complete Tulsa & Oklahoma guide to teen, college student, and young adult (ages 16–24) car insurance: Oklahoma GDL licensing rules, TU/OSU-Tulsa/TCC/ORU student savings, age-curve tables, and discount comparisons across 10 carriers.',
    hasBreadcrumb: true,
    primaryImageId: SCHEMA_IDS.defaultImage,
    datePublished: '2026-12-29',
    dateModified: '2026-12-29',
    reviewedByFounder: true,
    speakableSelectors: ['h1', '.quick-answer', "[data-speakable='true']"],
  }),
  buildBreadcrumbNode(PAGE_URL, [
    { name: 'Home', path: '/' },
    { name: 'Coverage Options', path: '/coverage' },
    { name: 'Young & Teen Drivers', path: PAGE_PATH },
  ]),
  buildServiceNode({
    pageUrl: PAGE_URL,
    name: 'Tulsa & Oklahoma Teen, Student & Young Driver Auto Insurance',
    serviceType: 'Young Driver Auto Insurance',
    category: 'Auto Insurance',
    description: `Independent Oklahoma agency comparing teen, college student, and first-time driver auto insurance quotes across ${carrierCount} represented carriers in Tulsa and statewide Oklahoma.`,
    areaServed: [
      ...buildCityAreaServed('tulsa'),
      { '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA },
    ],
  }),
  buildHowToNode({
    pageUrl: PAGE_URL,
    name: 'How Tulsa Families Lower Teen & Young Driver Car Insurance Costs',
    description:
      'Five-step Oklahoma parent and student checklist to minimize auto insurance costs from ages 16 through 24 without sacrificing essential liability protection.',
    totalTime: 'PT15M',
    steps: familySteps,
  }),
  buildFaqNode(PAGE_URL, youngDriverFaqs),
]);

export default function YoungDriversPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd id="schema-page" data={pageGraph} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-blue-200">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/coverage" className="hover:text-white transition-colors">
                  Coverage
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-white font-medium">Teen &amp; Young Drivers</li>
            </ol>
          </nav>

          <div className="max-w-4xl">
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-xs font-semibold uppercase tracking-wider text-emerald-100 mb-4">
              Ages 16–24 &middot; Oklahoma GDL &amp; Tulsa College Student Discounts
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Teen, College Student &amp; Young Driver Car Insurance in Tulsa, OK
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Adding a newly licensed teen or insuring a college commuter in Tulsa does not have to break your budget. Compare {carrierCount} Oklahoma carriers side by side with licensed agent {founderConfig.name} (OID License #{agencyConfig.oklahomaLicenseNumber}).
            </p>

            {/* 40-60w Featured Snippet Answer Box */}
            <section
              aria-label="Quick Answer"
              className="quick-answer bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 mb-8"
              data-speakable="true"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200 mb-2">
                Quick Answer: What Is the Cheapest Way to Insure a Teen or Young Driver in Oklahoma?
              </p>
              <p className="text-white leading-relaxed text-base md:text-lg">
                The cheapest way to insure a teen or young driver in Oklahoma is adding them to a parent&apos;s multi-vehicle policy rather than buying a standalone policy, stacking <strong>Good Student (3.0+ GPA), Oklahoma Driver&apos;s Ed, and telematics discounts</strong>, assigning them to a modest paid-off car, and comparing quotes across {carrierCount} carriers.
              </p>
            </section>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center bg-white text-blue-900 px-7 py-3.5 rounded-lg font-semibold text-base hover:bg-blue-50 transition-colors"
              >
                Compare Teen &amp; Young Driver Quotes
              </Link>
              <a
                href={`tel:${agencyConfig.phone.replace(/[^0-9]/g, '')}`}
                className="inline-flex items-center justify-center border-2 border-white/70 text-white px-7 py-3.5 rounded-lg font-semibold text-base hover:bg-white/10 transition-colors"
              >
                Call Tulsa Family Agent: {agencyConfig.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Oklahoma GDL Rules + Tulsa Colleges & High Schools */}
      <section className="py-14 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
          {/* Oklahoma GDL Rules */}
          <div className="bg-blue-50/70 border border-blue-100 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Oklahoma Graduated Driver Licensing (GDL) Rules &amp; Insurance Timing
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed mb-5">
              Understanding{' '}
              <a
                href={authoritativeSources.serviceOklahoma.driving.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 underline font-medium hover:no-underline"
              >
                Service Oklahoma&apos;s Graduated Driver Licensing (GDL)
              </a>{' '}
              stages helps Tulsa parents add a teen at the exact right moment—avoiding uninsured household gaps while not paying early before required:
            </p>
            <ol className="space-y-3 text-sm text-gray-800">
              <li className="bg-white rounded-xl border border-blue-100 p-4">
                <strong className="text-blue-950 block mb-1">
                  Stage 1: Oklahoma Learner Permit (Age 15&frac12; with Driver&apos;s Ed / Age 16 without)
                </strong>
                Requires 50 hours of supervised behind-the-wheel practice (including 10 night hours) with a licensed adult 21+. Notify your agent—many carriers cover permitted teens at no extra charge until licensed.
              </li>
              <li className="bg-white rounded-xl border border-blue-100 p-4">
                <strong className="text-blue-950 block mb-1">
                  Stage 2: Oklahoma Intermediate License (Age 16+ after 6 months on permit)
                </strong>
                Allows solo driving between 5:00 AM and 10:00 PM with passenger limits (1 non-household passenger unless accompanied by a licensed adult 21+). <strong>This is when Oklahoma insurers require rating your teen on the policy.</strong>
              </li>
              <li className="bg-white rounded-xl border border-blue-100 p-4">
                <strong className="text-blue-950 block mb-1">
                  Stage 3: Unrestricted Oklahoma License (Age 16&frac12;+ after 6 clean months, or Age 18)
                </strong>
                Full driving privileges unlock once Intermediate GDL time is completed conviction-free. Keeping a spotless MVR from Day 1 sets up major rate drops at ages 18, 21, and 25.
              </li>
            </ol>
          </div>

          {/* Tulsa College & High School Driver Programs */}
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                Tulsa College Student &amp; High School Driver Savings
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed mb-5">
                Whether your student commutes along I-44, Peoria Ave, or 71st Street—or leaves a car at home while studying away—Tulsa families have specific local discount opportunities:
              </p>

              <div className="space-y-4 text-sm">
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <h3 className="font-bold text-gray-900 mb-1">
                    TU, OSU-Tulsa, TCC &amp; ORU Commuter &amp; Resident Students
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Full-time students at the <strong>University of Tulsa (TU)</strong>, <strong>OSU-Tulsa</strong>, <strong>Tulsa Community College (TCC)</strong>, and <strong>Oral Roberts University (ORU)</strong> maintaining a 3.0+ GPA or Dean&apos;s List standing typically qualify for Good Student discounts across GEICO, Progressive, Mercury, Safeco, and National General.
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <h3 className="font-bold text-gray-900 mb-1">
                    Student Away at School (OU, OSU-Stillwater, Out-of-State)
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    If your Tulsa-area student attends college 100+ miles away without taking a vehicle (e.g., Stillwater, Norman, Fayetteville, or out of state), ask about the <strong>Distant Student Discount</strong>—keeping them covered when home on breaks at a fraction of the daily-driver rate.
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-4">
                  <h3 className="font-bold text-gray-900 mb-1">
                    Tulsa Metro High School Driver&apos;s Education Credits
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    Completion certificates from <strong>Tulsa Public Schools, Jenks, Union, Broken Arrow, Bixby, or Owasso</strong> high school driver&apos;s ed or Oklahoma state-approved commercial driving schools earn Driver Training discounts with participating carriers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Semantic Table 1: Age 16-24 Young Driver Rate Factors Matrix */}
      <section id="age-rate-factors" className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Oklahoma Young Driver Age-Curve &amp; Rating Factors (Ages 16–24)
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Auto insurance rates for young Oklahoma drivers peak at age 16 and decline steadily with each violation-free year. Knowing the exact milestone windows helps you re-shop when rates drop.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <caption className="sr-only">
                Oklahoma young driver auto insurance rating tiers and cost-reduction strategies from ages 16 through 25
              </caption>
              <thead className="bg-blue-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Age Bracket
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Relative Risk Tier in OK
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Key Rating &amp; Licensing Milestone
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Smartest Tulsa Coverage Strategy
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Age 16 (First-Time Intermediate)
                  </th>
                  <td className="px-4 py-4 text-red-700 font-semibold">Peak Youth Surcharge</td>
                  <td className="px-4 py-4 text-gray-700">
                    First year licensed under Oklahoma GDL; zero independent driving history
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Add to parent&apos;s multi-car policy; apply Driver&apos;s Ed + Good Student + telematics; assign modest paid-off car
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Ages 17–18 (High School / Graduation)
                  </th>
                  <td className="px-4 py-4 text-red-700 font-semibold">Very High (Beginning to Ease)</td>
                  <td className="px-4 py-4 text-gray-700">
                    Transition to Unrestricted OK license; 1–2 years clean MVR if ticket-free
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Re-shop all {carrierCount} carriers at age 18; apply Distant Student discount if heading to college car-free
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Ages 19–20 (College / Early Workforce)
                  </th>
                  <td className="px-4 py-4 text-amber-700 font-semibold">High</td>
                  <td className="px-4 py-4 text-gray-700">
                    3+ years licensed milestone unlocks first meaningful experience tier drops
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Maintain 3.0+ GPA at TU/TCC/ORU/OSU-Tulsa; bundle renters + auto if living in an off-campus apartment
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Ages 21–22 (Young Adult Milestone)
                  </th>
                  <td className="px-4 py-4 text-amber-700 font-semibold">Moderate – High</td>
                  <td className="px-4 py-4 text-gray-700">
                    Major actuarial drop at age 21 for clean-record drivers; building independent credit
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Compare standalone policy vs. staying on parents&apos; policy; evaluate 50/100/50 liability + UM/UIM protection
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Ages 23–24 (Pre-25 Transition)
                  </th>
                  <td className="px-4 py-4 text-blue-700 font-semibold">Moderate</td>
                  <td className="px-4 py-4 text-gray-700">
                    Prior continuous insurance history + college graduation / occupation tiers
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Compare preferred carriers (GEICO, Mercury, Safeco, Progressive) for full-coverage or home/renters bundles
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Age 25+ (Adult Benchmark)
                  </th>
                  <td className="px-4 py-4 text-emerald-700 font-semibold">Standard Adult Baseline</td>
                  <td className="px-4 py-4 text-gray-700">
                    Youthful operator surcharges expire across standard Oklahoma insurers
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Run a full 10-carrier re-quote on your 25th birthday renewal to capture adult tier savings immediately
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Semantic Table 2: Discount & Policy Setup Matrix */}
      <section id="young-driver-discounts" className="py-14 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Good Student, Driver&apos;s Ed, Telematics &amp; Policy Setup Discount Matrix
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Stacking multiple verified discounts is the most reliable way to offset youthful-operator pricing in Tulsa without slashing your bodily injury liability or uninsured motorist protection.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white mb-6">
            <table className="min-w-full divide-y divide-gray-200 text-sm">
              <caption className="sr-only">
                Oklahoma teen and young driver auto insurance discounts, eligibility rules, typical impact, and documentation needed
              </caption>
              <thead className="bg-gray-900 text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Strategy / Discount
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Eligibility in Oklahoma
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Typical Premium Impact
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-left font-semibold">
                    Required Proof / Documentation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Parent Family Policy vs. Separate Standalone Policy
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Teen or student residing at parent&apos;s Tulsa/Oklahoma address (or away at college)
                  </td>
                  <td className="px-4 py-4 text-emerald-700 font-semibold">
                    Largest savings lever (shares multi-car, homeowner &amp; tenure credits)
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Same household garaging address &amp; teen driver&apos;s license number
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Good Student Discount
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Full-time high school or college student under age 25 with 3.0+ GPA (B average) or Honor Roll / Dean&apos;s List
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Substantial recurring youth-rate discount (varies by carrier)
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Most recent report card, unofficial college transcript, or homeschool standardized test score
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Oklahoma Driver&apos;s Ed / Defensive Driving
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Drivers under 21 completing high school driver&apos;s ed or state-approved Oklahoma course
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Moderate recurring credit for 3 years (carrier-dependent)
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Official course completion certificate from school or DPS-approved instructor
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Telematics / Usage-Based App
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Progressive Snapshot, GEICO DriveEasy, Safeco RightTrack, Mercury RealDrive
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Participation discount upfront + earned safe-driving renewal credit
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Smartphone app enrollment (avoid hard braking, phone handling &amp; late-night driving)
                  </td>
                </tr>
                <tr>
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Student Away at School (Distant Student)
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Full-time college student living 100+ miles from home without a vehicle on campus
                  </td>
                  <td className="px-4 py-4 text-emerald-700 font-semibold">
                    Major reduction while away; covered during holiday &amp; summer visits
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    University enrollment verification &amp; campus housing/dorm address
                  </td>
                </tr>
                <tr className="bg-gray-50">
                  <th scope="row" className="px-4 py-4 text-left font-semibold text-gray-900">
                    Vehicle Selection &amp; Deductible Tuning
                  </th>
                  <td className="px-4 py-4 text-gray-700">
                    Paid-off modest sedan (liability-only option) or $1,000 comp/collision deductible on newer car
                  </td>
                  <td className="px-4 py-4 text-gray-700">
                    Significant reduction in physical-damage and Oklahoma hail premium
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    Vehicle VIN (quote before buying a teen&apos;s starter car!)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs text-gray-500">
            Discount eligibility and amounts vary by carrier and Oklahoma underwriting rules. {oklahomaCompliance.disclosures.notAllCarriers}
          </p>
        </div>
      </section>

      {/* 5-Step Ordered Checklist */}
      <section className="py-14 bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              5 Steps to Lower Teen &amp; Young Driver Insurance in Tulsa
            </h2>
            <p className="text-gray-600 mb-6">
              Use this licensed-agent roadmap before adding a newly licensed teen or quoting a first-time driver policy in Oklahoma:
            </p>
            <ol className="space-y-4 list-decimal list-inside">
              {familySteps.map((step) => (
                <li
                  key={step.anchorId}
                  id={step.anchorId}
                  className="bg-gray-50 rounded-xl border border-gray-200 p-4 text-sm md:text-base text-gray-800"
                >
                  <span className="font-bold text-gray-900">{step.name}: </span>
                  <span className="text-gray-700">{step.text}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 pt-5 border-t border-gray-200 flex flex-wrap gap-4">
              <Link
                href="/carriers"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                Filter Carriers for Teen &amp; Young Drivers &rarr;
              </Link>
              <Link
                href="/coverage/liability"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                Oklahoma 25/50/25 Liability Guide &rarr;
              </Link>
              <Link
                href="/coverage/full-coverage"
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                Full Coverage &amp; Hail Deductible Guide &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 10 Live Google PAA Q&As (Visible SSR <details>/<summary>) */}
      <section id="young-driver-faq" className="py-14 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Teen &amp; Young Driver Car Insurance FAQ (Tulsa &amp; Oklahoma)
            </h2>
            <p className="text-gray-600">
              Clear answers to the 10 most asked questions from Oklahoma parents, teen drivers, and college students.
            </p>
          </div>

          <div className="space-y-3">
            {youngDriverFaqs.map((faq, idx) => (
              <details
                key={faq.question}
                open={idx < 3}
                className="group bg-gray-50 rounded-xl border border-gray-200 overflow-hidden"
              >
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer font-semibold text-gray-900 hover:bg-blue-50/40 transition-colors list-none">
                  <span>{faq.question}</span>
                  <span
                    className="text-blue-600 font-bold text-lg shrink-0 group-open:rotate-45 transition-transform"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="px-5 pb-5 pt-1 text-gray-700 text-sm md:text-base leading-relaxed bg-white border-t border-gray-100">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion CTA & Compliance */}
      <section className="py-14 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl p-8 md:p-10 text-white text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Compare Teen &amp; Young Driver Rates Across {carrierCount} Oklahoma Carriers
            </h2>
            <p className="text-blue-100 max-w-2xl mx-auto mb-6">
              Before accepting a steep renewal hike when adding a 16-year-old or insuring a college student in Tulsa, let our licensed Oklahoma agents compare family and standalone quotes side by side.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/quote"
                className="inline-flex items-center justify-center bg-white text-blue-900 px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Get Free Young Driver Quote
              </Link>
              <Link
                href="/estimate"
                className="inline-flex items-center justify-center border-2 border-white/70 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Estimate Tulsa Rates Online
              </Link>
            </div>
          </div>

          <div className="mt-8 text-xs text-gray-500 space-y-2">
            <p>
              <strong>Oklahoma Licensing &amp; Disclosures:</strong> {agencyConfig.legalName} ({agencyConfig.name}) — Licensed Independent Oklahoma Insurance Agency (OID License #{agencyConfig.oklahomaLicenseNumber}), {agencyConfig.address.street}, {agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}. {oklahomaCompliance.disclosures.notAllCarriers}
            </p>
            <p>
              {agencyConfig.stats.savingsDisclaimer} {oklahomaCompliance.disclosures.quoteAccuracy}
            </p>
          </div>
        </div>
      </section>

      <CoveragePillarLinks currentHref={PAGE_PATH} />
      <TulsaCityHubLinks />
    </div>
  );
}
