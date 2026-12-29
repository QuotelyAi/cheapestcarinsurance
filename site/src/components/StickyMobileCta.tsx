import Link from 'next/link';
import { agencyConfig } from '@/lib/config';

/**
 * Mobile-only sticky conversion bar (zero CLS: fixed out-of-flow positioning,
 * server-rendered with zero client hydration shift, safe-area inset aware).
 */
export default function StickyMobileCta() {
  const telHref = `tel:${agencyConfig.phone.replace(/\D/g, '')}`;

  return (
    <aside
      aria-label="Mobile quick quote and phone actions"
      className="sticky-mobile-cta md:hidden print:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-200/90 shadow-[0_-4px_20px_rgba(15,23,42,0.10)] px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))]"
    >
      <div className="max-w-lg mx-auto grid grid-cols-2 gap-2.5">
        <a
          href={telHref}
          aria-label={`Call ${agencyConfig.name} at ${agencyConfig.phone}`}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-3 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-sm hover:bg-slate-800 active:bg-slate-950 transition-colors"
        >
          <svg
            className="w-4 h-4 flex-shrink-0 text-emerald-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
          <span className="truncate">{agencyConfig.phone}</span>
        </a>

        <Link
          href="/quote"
          className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-3 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 active:bg-blue-800 transition-colors shadow-sm"
        >
          <span>Free Quote</span>
          <svg
            className="w-4 h-4 flex-shrink-0"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.25}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </Link>
      </div>
    </aside>
  );
}
