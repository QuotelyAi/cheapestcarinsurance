import Link from 'next/link';
import { TULSA_CITY_LINKS } from '@/lib/linkGraph';

export interface TulsaCityHubLinksProps {
  /** Current city slug (e.g. 'broken-arrow', 'tulsa', 'oklahoma-city') to omit from links */
  currentSlug?: string;
  /** Optional heading override */
  title?: string;
  /** Optional subtitle override */
  subtitle?: string;
  /** 'grid' renders detailed cards with corridors; 'compact' renders clean pill links */
  variant?: 'grid' | 'compact';
  /** Include OKC, Statewide Oklahoma, and Near Me links (default: true) */
  showStatewide?: boolean;
  /** Optional outer container className */
  className?: string;
}

export default function TulsaCityHubLinks({
  currentSlug,
  title = 'Car Insurance Across Tulsa & Oklahoma',
  subtitle = 'Compare local personal auto insurance quotes across Tulsa County suburbs, Oklahoma City, and statewide Oklahoma.',
  variant = 'grid',
  showStatewide = true,
  className = '',
}: TulsaCityHubLinksProps) {
  const links = TULSA_CITY_LINKS.filter((item) => {
    if (currentSlug && item.slug === currentSlug) return false;
    if (!showStatewide && item.group !== 'tulsa-metro') return false;
    return true;
  });

  if (variant === 'compact') {
    return (
      <nav
        aria-label="Tulsa Metro and Oklahoma Service Areas"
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
      aria-label="Tulsa Metro and Oklahoma Service Areas"
      className={`py-14 bg-gray-50 border-t border-gray-200 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-600">{subtitle}</p>
        </div>

        <nav aria-label="Oklahoma City and Suburb Car Insurance Pages">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {links.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block h-full bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-400 hover:shadow-sm transition-all group"
                >
                  <span className="block font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                    {item.anchorText}
                  </span>
                  <span className="block text-xs text-gray-500 mt-1">
                    {item.county} &middot; {item.corridor}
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
