'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';

const coverageNavLinks = [
  { href: '/coverage', label: 'All Coverage Options' },
  { href: '/coverage/liability', label: '25/50/25 Liability' },
  { href: '/coverage/full-coverage', label: 'Full Coverage' },
  { href: '/coverage/sr22', label: 'SR-22 Insurance' },
  { href: '/coverage/uninsured-motorist', label: 'Uninsured Motorist' },
  { href: '/coverage/non-owner', label: 'Non-Owner Insurance' },
  { href: '/coverage/high-risk-dui', label: 'High-Risk & DUI' },
  { href: '/coverage/young-drivers', label: 'Teen & Young Drivers' },
  { href: '/carriers', label: 'Compare 10 Carriers' },
  { href: '/progressive-car-insurance', label: 'Progressive Quotes' },
  { href: '/home-insurance', label: 'Home & Auto Bundle' },
];

const toolsNavLinks = [
  { href: '/tools', label: 'All Insurance Tools' },
  { href: '/tools/oklahoma-coverage-calculator', label: 'OK Coverage Calculator' },
  { href: '/tools/sr22-timeline-calculator', label: 'SR-22 Timeline Calculator' },
  { href: '/estimate', label: '4-Step Rate Estimator' },
  { href: '/tulsa-car-insurance-data', label: '2026 Tulsa Insurance Data' },
  { href: '/oklahoma-car-insurance-guide', label: 'Oklahoma Insurance Guide' },
];

const locationNavLinks = [
  { href: '/cheap-car-insurance-oklahoma', label: 'Statewide Oklahoma' },
  { href: '/cheap-car-insurance-near-me', label: 'Cheap Insurance Near Me' },
  { href: '/car-insurance-broken-arrow', label: 'Broken Arrow' },
  { href: '/car-insurance-owasso', label: 'Owasso' },
  { href: '/car-insurance-bixby', label: 'Bixby' },
  { href: '/car-insurance-jenks', label: 'Jenks' },
  { href: '/car-insurance-sand-springs', label: 'Sand Springs' },
  { href: '/car-insurance-sapulpa', label: 'Sapulpa' },
  { href: '/car-insurance-glenpool', label: 'Glenpool' },
  { href: '/car-insurance-collinsville', label: 'Collinsville' },
  { href: '/car-insurance-oklahoma-city', label: 'Oklahoma City' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
      <nav aria-label="Primary Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center">
              <Image
                src="/logo.jpg"
                alt="Cheapest Car Insurance Tulsa"
                width={60}
                height={60}
                className="h-14 w-auto"
                priority
              />
              <span className="ml-3 text-lg font-bold text-gray-900 hidden sm:block">
                Cheapest Car Insurance
              </span>
            </Link>
          </div>

          {/* Desktop Navigation — 100% SSR-present links (dropdowns use CSS visibility, never conditional unmounting) */}
          <div className="hidden lg:flex lg:items-center lg:space-x-6">
            {/* Coverage Dropdown */}
            <div className="relative group">
              <Link
                href="/coverage"
                className="inline-flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium py-2 transition-colors"
              >
                Coverage
                <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1 w-60 z-50">
                <ul className="bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                  {coverageNavLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Oklahoma Locations Dropdown */}
            <div className="relative group">
              <Link
                href="/cheap-car-insurance-oklahoma"
                className="inline-flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium py-2 transition-colors"
              >
                Areas Served
                <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1 w-60 z-50">
                <ul className="bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                  {locationNavLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tools & Data Dropdown */}
            <div className="relative group">
              <Link
                href="/tools"
                className="inline-flex items-center gap-1 text-gray-700 hover:text-blue-600 font-medium py-2 transition-colors"
              >
                Tools
                <svg className="w-4 h-4 text-gray-400 group-hover:text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1 w-64 z-50">
                <ul className="bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                  {toolsNavLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link href="/carriers" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Carriers
            </Link>
            <Link href="/faq" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              FAQ
            </Link>
            <Link href="/blog" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Blog
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Contact
            </Link>

            {/* Primary Quote CTA — Direct SSR <Link> with CSS dropdown for Home/Renters */}
            <div className="relative group">
              <Link
                href="/quote"
                className="inline-flex items-center gap-1.5 bg-blue-600 text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Get a Quote
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute right-0 top-full pt-1 w-52 z-50">
                <ul className="bg-white rounded-xl shadow-lg border border-gray-100 py-2">
                  <li>
                    <Link
                      href="/quote"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium transition-colors"
                    >
                      Auto Insurance Quote
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/home-insurance"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium transition-colors"
                    >
                      Home Insurance
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/estimate"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 font-medium transition-colors"
                    >
                      Instant Rate Estimator
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/quote"
              className="bg-blue-600 text-white text-sm font-semibold px-3.5 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Quote
            </Link>
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="text-gray-700 hover:text-blue-600 p-1"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-gray-100 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <Link href="/oklahoma-car-insurance-guide" className="text-gray-700 hover:text-blue-600 py-1.5 font-medium" onClick={() => setMobileMenuOpen(false)}>
                OK Insurance Guide
              </Link>
              <Link href="/estimate" className="text-gray-700 hover:text-blue-600 py-1.5 font-medium" onClick={() => setMobileMenuOpen(false)}>
                Rate Estimator
              </Link>
              <Link href="/faq" className="text-gray-700 hover:text-blue-600 py-1.5 font-medium" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </Link>
              <Link href="/blog" className="text-gray-700 hover:text-blue-600 py-1.5 font-medium" onClick={() => setMobileMenuOpen(false)}>
                Blog
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-blue-600 py-1.5 font-medium" onClick={() => setMobileMenuOpen(false)}>
                Contact &amp; Carriers
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-blue-600 py-1.5 font-medium" onClick={() => setMobileMenuOpen(false)}>
                About Us
              </Link>
            </div>

            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Coverage Guides</p>
              <div className="grid grid-cols-2 gap-1.5 text-sm">
                {coverageNavLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-gray-700 hover:text-blue-600 py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Tools &amp; Data</p>
              <div className="grid grid-cols-2 gap-1.5 text-sm">
                {toolsNavLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-gray-700 hover:text-blue-600 py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Oklahoma Areas</p>
              <div className="grid grid-cols-2 gap-1.5 text-sm">
                {locationNavLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-gray-700 hover:text-blue-600 py-1"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
