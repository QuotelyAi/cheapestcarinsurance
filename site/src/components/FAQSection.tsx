import Link from 'next/link';
import { agencyConfig, carrierCount } from '@/lib/config';

export interface HomepageFaqItem {
  question: string;
  answer: string;
}

export interface HomepageFaqCategory {
  id: string;
  title: string;
  items: HomepageFaqItem[];
}

export const HOMEPAGE_FAQ_CATEGORIES: HomepageFaqCategory[] = [
  {
    id: 'tulsa-rates-and-cheapest-carriers',
    title: 'Tulsa Car Insurance Rates & Cheapest Options',
    items: [
      {
        question: 'Who has the cheapest auto insurance in Tulsa and Oklahoma right now?',
        answer: `No single insurer is cheapest for every Tulsa driver because each company weighs ZIP code, driving record, credit-based insurance score, and vehicle differently. Comparing all ${carrierCount} Oklahoma-licensed carriers we represent—including GEICO, Progressive, Safeco, Mercury Insurance, Equity Insurance, Bristol West, National General, Harbor Insurance, Falcon Insurance, and Assurance America—side by side at identical limits is the most reliable way to find your lowest 2026–2027 rate.`,
      },
      {
        question: 'How much is car insurance in Tulsa, OK?',
        answer: 'Tulsa car insurance premiums depend on whether you carry Oklahoma 25/50/25 minimum liability or full coverage (comprehensive and collision), along with your Tulsa ZIP code, age, vehicle model, prior coverage history, and driving record. Liability-only policies cost significantly less than full coverage, while central corridors near I-44, US-169, and US-75 can price differently than suburban Tulsa County ZIP codes.',
      },
      {
        question: 'Is $200 a month for car insurance normal in Tulsa?',
        answer: 'Paying around $200 per month can be typical in Tulsa for full coverage on a newer financed vehicle, a driver under 25, or a policy with recent tickets, an at-fault accident, or an SR-22 filing. However, drivers with clean records or older paid-off vehicles often qualify for lower monthly premiums when they compare multiple Oklahoma carriers instead of renewing with a single captive insurer.',
      },
      {
        question: 'What is the average liability car insurance cost in Tulsa?',
        answer: 'Oklahoma minimum 25/50/25 liability is the lowest-cost legal tier in Tulsa because it excludes physical damage coverage for your own car. Exact monthly pricing varies by ZIP code (74104, 74105, 74114, 74133, 74136, 74137, 74145), credit-based insurance tier, continuous prior insurance, and driving record. Comparing 10 carriers online reveals wide price spreads for identical 25/50/25 limits.',
      },
      {
        question: 'How much does full coverage car insurance cost in Tulsa?',
        answer: 'Full coverage combines Oklahoma liability limits with comprehensive and collision coverage, so premiums depend heavily on your vehicle’s repair cost, safety ratings, and chosen deductibles ($500 vs. $1,000). Because Tulsa sits in an active spring hail corridor, comparing comprehensive deductible options across multiple insurers can materially lower your annual full-coverage premium.',
      },
      {
        question: 'What Tulsa ZIP codes tend to have lower car insurance rates?',
        answer: 'Insurance companies rate Tulsa ZIP codes independently based on local collision frequency, theft reports, uninsured-motorist claim rates, and hail claim history. Suburban and lower-density ZIP codes in South Tulsa, Bixby, Jenks, Owasso, Broken Arrow, and Collinsville often price differently than dense central corridors near Downtown, Midtown, or I-44—so quoting your exact street address across 10 carriers matters.',
      },
      {
        question: 'How do Tulsa car insurance rates compare to the rest of Oklahoma?',
        answer: 'Tulsa and Oklahoma City metro ZIP codes typically carry higher auto insurance rates than smaller rural Oklahoma counties because metro corridors see denser commuter traffic, higher collision frequency, and more vehicle theft claims. Severe spring hailstorms affect both urban and rural Oklahoma comprehensive rates statewide.',
      },
    ],
  },
  {
    id: 'oklahoma-laws-and-coverage',
    title: 'Oklahoma Minimum Laws, Coverage & Eligibility',
    items: [
      {
        question: 'What is the minimum car insurance required in Tulsa and Oklahoma?',
        answer: 'Under Oklahoma law (47 O.S. § 7-601), every driver must carry at least 25/50/25 liability coverage: $25,000 for bodily injury per person, $50,000 for bodily injury per accident, and $25,000 for property damage per accident. Drivers must also maintain active proof of insurance verified electronically through the Oklahoma Insurance Verification System (OKIVS) and Service Oklahoma’s UVED program.',
      },
      {
        question: 'Do Tulsa residents need uninsured motorist (UM) coverage?',
        answer: 'Uninsured motorist coverage is not strictly required by Oklahoma statute if rejected in writing, but it is strongly recommended for Tulsa drivers. UM coverage helps pay medical bills and covered injuries if you or your passengers are struck by an uninsured driver or in a hit-and-run crash on Tulsa highways.',
      },
      {
        question: 'How does Tulsa weather and spring hail impact car insurance?',
        answer: 'Tulsa experiences frequent spring hailstorms, high winds, flash flooding, and severe thunderstorms. Liability-only insurance does NOT pay for hail, tree-limb, glass, or flood damage to your own vehicle—you need comprehensive coverage. Choosing a deductible you can comfortably afford while comparing carriers’ comprehensive rates is key for Northeast Oklahoma drivers.',
      },
      {
        question: 'Is my girlfriend or boyfriend covered if they drive my car in Oklahoma?',
        answer: 'Under permissive use rules, an occasional guest who borrows your car with permission is typically covered under your policy—unless they live in your household or drive the vehicle regularly. Most Oklahoma insurers require every licensed household member or frequent driver to be listed on the policy (or formally excluded where permitted) to prevent claim denial.',
      },
      {
        question: 'Can I use EBT for car insurance in Oklahoma?',
        answer: 'No. EBT (SNAP/food assistance) benefits cannot be used to pay for car insurance premiums in Oklahoma, as EBT funds are restricted to eligible food and approved benefit purchases. If you are on a tight budget, comparing Oklahoma 25/50/25 liability policies across non-standard and standard carriers, raising deductibles, or setting up low down payment monthly billing can make coverage more affordable.',
      },
      {
        question: 'Can I get car insurance in Tulsa with accidents, tickets, DUI, or an SR-22?',
        answer: `Yes. As an independent Tulsa agency working with ${carrierCount} carriers—including non-standard insurers like Bristol West, National General, Equity Insurance, Falcon Insurance, and Assurance America—we compare policies for high-risk drivers, prior lapses, tickets, accidents, and Oklahoma SR-22 financial responsibility filings with fast electronic submission to Service Oklahoma.`,
      },
      {
        question: 'What is the best deductible for Tulsa car insurance?',
        answer: 'Most Tulsa drivers choose a $500 or $1,000 deductible for comprehensive and collision coverage. Moving from a $500 to a $1,000 deductible lowers your recurring premium, but you should only select an amount you can comfortably pay out of pocket after an accident or Oklahoma hailstorm.',
      },
    ],
  },
  {
    id: 'discounts-and-rating-factors',
    title: 'Discounts, Rating Factors & Saving Money',
    items: [
      {
        question: 'What factors affect Tulsa car insurance rates the most?',
        answer: 'Oklahoma insurers calculate premiums using your driving record (accidents, speeding tickets, DUI), continuous prior insurance history, ZIP code, credit-based insurance score, vehicle year/make/model and repair costs, age and years licensed, annual mileage, and the coverage limits and deductibles you select.',
      },
      {
        question: 'How can I reduce my car insurance costs in Tulsa without sacrificing protection?',
        answer: `Start by comparing quotes across all ${carrierCount} Oklahoma carriers we represent using identical limits. Then stack eligible discounts—such as home or renters bundling, multi-vehicle discounts, defensive driving completion, usage-based telematics, good-student discounts, paperless billing, auto-pay, and paid-in-full savings—and review your deductibles every renewal.`,
      },
      {
        question: 'Does my credit score affect car insurance rates in Tulsa, Oklahoma?',
        answer: 'Yes. Oklahoma permits insurers to use credit-based insurance scores when rating personal auto policies. Because each carrier weights credit differently, drivers working to rebuild credit often find substantially lower quotes by comparing multiple standard and non-standard Oklahoma insurers rather than relying on one carrier.',
      },
      {
        question: 'Can Tulsa students and young drivers get car insurance discounts?',
        answer: 'Yes. Many of our Oklahoma carrier partners offer good-student discounts (typically for full-time high school or college students maintaining a B average or 3.0 GPA), driver-training credits, away-at-school discounts, and telematics programs that reward safe driving habits for teens and young adults.',
      },
      {
        question: 'Can Oklahoma defensive driving courses lower my Tulsa premium?',
        answer: 'Several Oklahoma auto insurers offer a multi-year discount (often lasting up to 3 years) when you complete a state-approved defensive driving or mature-driver safety course. Eligibility and discount percentages vary by carrier and age group, so ask our licensed agents which carriers reward course completion.',
      },
      {
        question: 'Can Tulsa drivers get pay-per-mile or telematics car insurance?',
        answer: 'Yes. Multiple carriers we represent—including Progressive (Snapshot), GEICO (DriveEasy), Safeco (RightTrack), and Mercury (MercuryGO)—offer usage-based telematics programs that factor in mileage and safe-driving habits like smooth braking and avoiding late-night driving. Low-mileage and remote Tulsa commuters often benefit from comparing these options.',
      },
      {
        question: 'Are older cars or electric vehicles cheaper to insure in Tulsa?',
        answer: 'Older vehicles are often cheaper to insure—especially when paid off—because their lower actual cash value reduces comprehensive and collision costs, and owners may opt for liability-only coverage. Electric vehicles (EVs) can cost more to insure for collision and comprehensive due to specialized battery and parts repair costs, making multi-carrier comparison especially useful.',
      },
    ],
  },
  {
    id: 'quoting-and-agency-process',
    title: 'Quoting Online, Switching Carriers & Local Support',
    items: [
      {
        question: 'How do I compare Tulsa car insurance quotes online without a hard credit pull?',
        answer: `Submit your ZIP code, vehicle details, and basic driver info through our online quote form or call ${agencyConfig.phone}. Comparing quotes uses a soft insurance-score inquiry that does not lower your credit score, and our licensed Oklahoma agents (License #${agencyConfig.oklahomaLicenseNumber}) return side-by-side options from ${carrierCount} carriers with no obligation.`,
      },
      {
        question: 'How long does it take to get covered and receive Oklahoma proof of insurance?',
        answer: 'Starting an online quote takes about 2 minutes. Once you compare your carrier options, pick your limits, and complete initial payment with a licensed Oklahoma agent, same-day coverage binding and digital Oklahoma insurance ID cards are available in most cases.',
      },
      {
        question: 'How often should I shop for car insurance in Tulsa?',
        answer: 'Review your auto policy every 6 to 12 months—especially at renewal, after moving to a new Tulsa ZIP code, buying a vehicle, adding a teen driver, bundling homeowners or renters insurance, or when an older ticket or accident drops off your 3-to-5-year driving record.',
      },
      {
        question: 'Are Tulsa car insurance premiums tax-deductible?',
        answer: 'Personal auto insurance premiums for ordinary commuting are generally not tax-deductible. However, self-employed drivers or business owners who use a vehicle for qualified business purposes may be able to deduct the business-use portion of auto insurance expenses—consult a licensed tax professional for your specific situation.',
      },
      {
        question: 'What should I keep in mind when speaking with an insurance company after an accident?',
        answer: 'Always report accidents promptly and honestly, stick to verified facts about what occurred, avoid speculating about fault or unseen injuries before a medical evaluation, and document photos, police report numbers, and witness information. Providing accurate information on applications and claims protects your policy from rescission or claim delays.',
      },
    ],
  },
];

export const HOMEPAGE_FAQS: HomepageFaqItem[] = HOMEPAGE_FAQ_CATEGORIES.flatMap(
  (category) => category.items
);

export default function FAQSection() {
  return (
    <section id="tulsa-car-insurance-faq" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">
            Tulsa &amp; Oklahoma Auto Insurance FAQ
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
            Frequently Asked Questions About Cheap Car Insurance in Tulsa
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Straight answers to {HOMEPAGE_FAQS.length} of the most common questions Tulsa and Oklahoma drivers ask
            about minimum 25/50/25 liability, full coverage, hail protection, SR-22 filings, and multi-carrier discounts.
          </p>
        </div>

        {/* Jump Links for FAQ Categories */}
        <nav
          aria-label="FAQ topic jump links"
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {HOMEPAGE_FAQ_CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-medium hover:bg-blue-100 transition-colors"
            >
              {category.title}
            </a>
          ))}
        </nav>

        {/* All FAQ Answers Rendered 100% in SSR HTML via Native <details>/<summary> */}
        <div className="space-y-12">
          {HOMEPAGE_FAQ_CATEGORIES.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-24">
              <h3 className="text-2xl font-bold text-gray-900 mb-5 pb-2 border-b border-gray-200">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.items.map((faq, idx) => (
                  <details
                    key={faq.question}
                    open={idx < 2}
                    className="group border border-gray-200 rounded-xl bg-white open:bg-blue-50/20 open:border-blue-200 transition-colors"
                  >
                    <summary className="cursor-pointer list-none px-6 py-4 flex items-center justify-between gap-4 font-semibold text-gray-900 hover:text-blue-700">
                      <span>{faq.question}</span>
                      <svg
                        className="w-5 h-5 text-gray-500 flex-shrink-0 transition-transform group-open:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </summary>
                    <div className="px-6 pb-5 pt-1 text-gray-700 leading-relaxed">
                      <p>{faq.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-slate-50 rounded-2xl border border-gray-200 p-8 text-center">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Have More Questions About Oklahoma Car Insurance?
          </h3>
          <p className="text-gray-600 mb-6">
            Explore our complete Oklahoma Mega-FAQ or speak directly with a licensed Tulsa insurance agent (OK License #{agencyConfig.oklahomaLicenseNumber}).
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 bg-white border border-gray-300 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Read Full Oklahoma FAQ Guide
            </Link>
            <a
              href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call {agencyConfig.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
