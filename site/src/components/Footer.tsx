import Link from 'next/link';
import Image from 'next/image';
import { agencyConfig, oklahomaCompliance, federalCompliance, authoritativeSources } from '@/lib/config';
import { TULSA_CITY_LINKS } from '@/lib/linkGraph';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info - Full NAP for Local SEO */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.jpg"
                alt="Cheapest Car Insurance Tulsa"
                width={50}
                height={50}
                className="h-12 w-auto rounded"
              />
              <h3 className="text-xl font-bold">{agencyConfig.name}</h3>
            </Link>
            <p className="text-gray-400 mb-4">
              Independent Oklahoma insurance agency comparing personal auto rates from {agencyConfig.carriers.length} carriers in Tulsa, Oklahoma City, and across Oklahoma.
            </p>
            <address className="text-gray-400 not-italic mb-4">
              <p>{agencyConfig.address.street}</p>
              <p>{agencyConfig.address.city}, {agencyConfig.address.state} {agencyConfig.address.zip}</p>
            </address>
            <p className="text-gray-400">
              <strong>Phone:</strong>{' '}
              <a href={`tel:${agencyConfig.phone.replace(/\D/g, '')}`} className="hover:text-white">
                {agencyConfig.phone}
              </a>
            </p>
            <p className="text-gray-400">
              <strong>Hours:</strong> Mon–Fri 9AM–5PM CT
            </p>
            {agencyConfig.oklahomaLicenseNumber && (
              <p className="text-gray-400 mt-2">
                <strong>OK License:</strong> #{agencyConfig.oklahomaLicenseNumber}
              </p>
            )}
          </div>

          {/* Coverage & Pillars */}
          <div>
            <h4 className="text-base font-semibold mb-4">Coverage Guides</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/coverage" className="text-gray-400 hover:text-white transition-colors">
                  All Coverage Options
                </Link>
              </li>
              <li>
                <Link href="/coverage/liability" className="text-gray-400 hover:text-white transition-colors">
                  25/50/25 Liability Insurance
                </Link>
              </li>
              <li>
                <Link href="/coverage/full-coverage" className="text-gray-400 hover:text-white transition-colors">
                  Full Coverage Car Insurance
                </Link>
              </li>
              <li>
                <Link href="/coverage/sr22" className="text-gray-400 hover:text-white transition-colors">
                  SR-22 Insurance Oklahoma
                </Link>
              </li>
              <li>
                <Link href="/coverage/uninsured-motorist" className="text-gray-400 hover:text-white transition-colors">
                  Uninsured Motorist (UM/UIM)
                </Link>
              </li>
              <li>
                <Link href="/coverage/non-owner" className="text-gray-400 hover:text-white transition-colors">
                  Non-Owner Car Insurance
                </Link>
              </li>
              <li>
                <Link href="/coverage/high-risk-dui" className="text-gray-400 hover:text-white transition-colors">
                  High-Risk &amp; DUI Insurance
                </Link>
              </li>
              <li>
                <Link href="/coverage/young-drivers" className="text-gray-400 hover:text-white transition-colors">
                  Teen &amp; Young Drivers
                </Link>
              </li>
              <li>
                <Link href="/carriers" className="text-gray-400 hover:text-white transition-colors">
                  Compare 10 Carriers
                </Link>
              </li>
              <li>
                <Link href="/progressive-car-insurance" className="text-gray-400 hover:text-white transition-colors">
                  Progressive Car Insurance
                </Link>
              </li>
              <li>
                <Link href="/home-insurance" className="text-gray-400 hover:text-white transition-colors">
                  Home &amp; Auto Bundle
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links & Tools */}
          <div>
            <h4 className="text-base font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Tulsa Car Insurance
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-gray-400 hover:text-white transition-colors">
                  Get a Free Quote
                </Link>
              </li>
              <li>
                <Link href="/estimate" className="text-gray-400 hover:text-white transition-colors">
                  Rate Estimator
                </Link>
              </li>
              <li>
                <Link href="/tools" className="text-gray-400 hover:text-white transition-colors">
                  Interactive Tools Hub
                </Link>
              </li>
              <li>
                <Link href="/tools/oklahoma-coverage-calculator" className="text-gray-400 hover:text-white transition-colors">
                  OK Coverage Calculator
                </Link>
              </li>
              <li>
                <Link href="/tools/sr22-timeline-calculator" className="text-gray-400 hover:text-white transition-colors">
                  SR-22 Timeline Calculator
                </Link>
              </li>
              <li>
                <Link href="/tulsa-car-insurance-data" className="text-gray-400 hover:text-white transition-colors">
                  2026 Tulsa Insurance Data
                </Link>
              </li>
              <li>
                <Link href="/oklahoma-car-insurance-guide" className="text-gray-400 hover:text-white transition-colors">
                  Oklahoma Insurance Guide
                </Link>
              </li>
              <li>
                <Link href="/cheap-car-insurance-oklahoma" className="text-gray-400 hover:text-white transition-colors">
                  Cheapest Insurance Oklahoma
                </Link>
              </li>
              <li>
                <Link href="/cheap-car-insurance-near-me" className="text-gray-400 hover:text-white transition-colors">
                  Cheap Car Insurance Near Me
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-gray-400 hover:text-white transition-colors">
                  Oklahoma Auto FAQ
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-gray-400 hover:text-white transition-colors">
                  Insurance Blog
                </Link>
              </li>
              <li>
                <Link href="/industry-news" className="text-gray-400 hover:text-white transition-colors">
                  Industry News
                </Link>
              </li>
            </ul>
          </div>

          {/* Agency, Legal & Trust */}
          <div>
            <h4 className="text-base font-semibold mb-4">Agency &amp; Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact &amp; Carrier Directory
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/editorial-standards" className="text-gray-400 hover:text-white transition-colors">
                  Editorial Standards
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/sms-terms" className="text-gray-400 hover:text-white transition-colors">
                  SMS Terms
                </Link>
              </li>
              <li>
                <Link href="/accessibility" className="text-gray-400 hover:text-white transition-colors">
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Areas - Complete Geo Hub Mesh */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <h4 className="text-sm font-semibold text-gray-400 mb-3">Oklahoma Service Areas</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-gray-400">
            {TULSA_CITY_LINKS.map((area) => (
              <Link
                key={area.href}
                href={area.href}
                className="hover:text-white transition-colors"
              >
                {area.anchorText}
              </Link>
            ))}
          </div>
        </div>

        {/* Official Resources - E-E-A-T Authority Signals */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <h4 className="text-sm font-semibold text-gray-400 mb-3">Official Oklahoma Resources</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <a
              href={authoritativeSources.oid.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              OK Insurance Department
            </a>
            <a
              href={authoritativeSources.naic.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              NAIC Consumer Info
            </a>
            <a
              href={authoritativeSources.serviceOklahoma.vehicles.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Service OK – Vehicles
            </a>
            <a
              href={authoritativeSources.uvedok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Oklahoma UVED Program
            </a>
          </div>
        </div>

        {/* Carriers */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <h4 className="text-sm font-semibold text-gray-400 mb-3">Our Carrier Partners</h4>
          <div className="flex flex-wrap gap-3 text-sm text-gray-400">
            {agencyConfig.carriers.map((carrier) => (
              <span key={carrier.id}>{carrier.name}</span>
            ))}
          </div>
        </div>

        {/* Disclosures */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-xs text-gray-500 space-y-2">
          <p>{oklahomaCompliance.disclosures.notAllCarriers}</p>
          <p>{oklahomaCompliance.disclosures.quoteAccuracy}</p>
          <p>{federalCompliance.ftc.materialConnection}</p>
        </div>

        {/* Copyright & Trademark */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {currentYear} {agencyConfig.name}. All rights reserved.</p>
          <p className="text-xs text-gray-500 mt-2">
            Cheapest Car Insurance&trade; is a trademark of {agencyConfig.legalName}. USPTO Serial #{agencyConfig.trademark.serialNumber}.
          </p>
        </div>
      </div>
    </footer>
  );
}
