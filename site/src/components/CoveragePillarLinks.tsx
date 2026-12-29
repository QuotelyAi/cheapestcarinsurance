import Link from 'next/link';
import { COVERAGE_PILLAR_LINKS } from '@/lib/linkGraph';

export interface CoveragePillarLinksProps {
  /** Current page pathname (e.g. '/coverage/sr22') to omit self-link */
  currentHref?: string;
  /** Optional heading override */
  title?: string;
  /** Optional subtitle override */
  subtitle?: string;
  /** 'grid' renders structured cards; 'compact' renders inline pill links */
  variant?: 'grid' | 'compact';
  /** Include interactive tool/directory links (/estimate, /faq, /contact) (default: true) */
  includeTools?: boolean;
  /** Optional outer container className */
  className?: string;
}

export default function CoveragePillarLinks({
  currentHref,
  title = 'Oklahoma Auto Insurance Coverage Guides & Tools',
  subtitle = 'Explore Oklahoma 25/50/25 liability rules, full coverage, SR-22 filings, uninsured motorist protection, and carrier comparisons.',
  variant = 'grid',
  includeTools = true,
  className = '',
}: CoveragePillarLinksProps) {
  const normalizedCurrent = currentHref ? currentHref.replace(/\/+$/, '') || '/' : undefined;

  const links = COVERAGE_PILLAR_LINKS.filter((item) => {
    if (normalizedCurrent && item.href === normalizedCurrent) return false;
    if (!includeTools && item.category === 'tool') return false;
    return true;
  });

  if (variant === 'compact') {
    return (
      <nav
        aria-label="Oklahoma Car Insurance Coverage Guides"
        className={`border-t border-gray-200 pt-8 mt-10 ${className}`}
      >
        <h2 className="text-lg font-semibold text-gray-900 mb-3">{title}</h2>
        <div className="flex flex-wrap gap-2.5">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-100 px-3.5 py-1.5 rounded-full transition-colors"
            >
              {item.anchorText}
            </Link>
          ))}
        </div>
      </nav>
    );
  }

  return (
    <section
      aria-label="Oklahoma Car Insurance Coverage Guides"
      className={`py-14 bg-white border-t border-gray-200 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-600">{subtitle}</p>
        </div>

        <nav aria-label="Coverage Pillar Navigation">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block h-full bg-gray-50 rounded-xl border border-gray-200 p-5 hover:border-blue-400 hover:bg-blue-50/40 transition-all group"
                >
                  <span className="block font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                    {item.anchorText}
                  </span>
                  <span className="block text-sm text-gray-600 mt-1.5 leading-relaxed">
                    {item.shortDescription}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
