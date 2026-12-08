import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { agencyConfig, carrierCount, serviceAreas, founderConfig } from "@/lib/config";

export const metadata: Metadata = {
  // Base URL for resolving relative URLs
  metadataBase: new URL('https://cheapestcarinsurancetulsa.com'),

  title: {
    default: `Cheapest Car Insurance Tulsa, OK | Compare & Save`,
    template: "%s | Cheapest Car Insurance Tulsa",
  },
  description: `Compare car insurance rates from 10+ carriers in Tulsa, OK. See your best price in 2 minutes. Licensed local agent, free quotes.`,
  keywords: ["car insurance Tulsa", "auto insurance Tulsa OK", "cheap car insurance Tulsa", "Oklahoma car insurance", "Tulsa insurance quotes"],
  authors: [{ name: agencyConfig.name }],
  creator: agencyConfig.name,
  publisher: agencyConfig.name,

  // Icons for various platforms
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
  },

  // Web app manifest
  manifest: '/site.webmanifest',

  // Open Graph for social sharing
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cheapestcarinsurancetulsa.com",
    siteName: agencyConfig.name,
    title: `Cheapest Car Insurance Tulsa, OK | Compare & Save`,
    description: `Compare car insurance rates from 10+ carriers in Tulsa, OK. See your best price in 2 minutes. Licensed local agent, free quotes.`,
    images: [
      {
        url: "https://cheapestcarinsurancetulsa.com/og-home.jpg",
        width: 1200,
        height: 630,
        alt: "Cheapest Car Insurance Tulsa",
      },
    ],
  },

  // Twitter cards
  twitter: {
    card: "summary_large_image",
    title: `Cheapest Car Insurance Tulsa, OK | Compare & Save`,
    description: `Compare car insurance rates from 10+ carriers in Tulsa, OK. See your best price in 2 minutes.`,
  },

  // Comprehensive robots directives for Google
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Category for better classification
  category: 'Insurance',

  // Verification for search consoles (add your verification codes)
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
    // yandex: 'your-yandex-verification',
    // bing: 'your-bing-verification',
  },

  // Additional metadata
  other: {
    'geo.region': 'US-OK',
    'geo.placename': 'Tulsa',
    'geo.position': `${agencyConfig.geo.latitude};${agencyConfig.geo.longitude}`,
    'ICBM': `${agencyConfig.geo.latitude}, ${agencyConfig.geo.longitude}`,
  },
};

// Enhanced JSON-LD structured data for local SEO
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://cheapestcarinsurancetulsa.com/#website",
      "url": "https://cheapestcarinsurancetulsa.com/",
      "name": agencyConfig.name,
      "inLanguage": "en-US",
      "publisher": {
        "@id": "https://cheapestcarinsurancetulsa.com/#organization"
      }
    },
    {
      "@type": "InsuranceAgency",
      "@id": "https://cheapestcarinsurancetulsa.com/#organization",
      "name": agencyConfig.name,
      "legalName": agencyConfig.legalName,
      "description": `Compare auto insurance from ${carrierCount} carriers in Tulsa, OK. Licensed independent agency serving Tulsa County and Northeast Oklahoma.`,
      "url": "https://cheapestcarinsurancetulsa.com/",
      "logo": "https://cheapestcarinsurancetulsa.com/logo.jpg",
      "image": "https://cheapestcarinsurancetulsa.com/og-home.jpg",
      "telephone": agencyConfig.phone,
      "email": agencyConfig.email,
      "hasCredential": {
        "@type": "EducationalOccupationalCredential",
        "credentialCategory": "Insurance Agency License",
        "name": "Oklahoma Insurance License",
        "identifier": agencyConfig.oklahomaLicenseNumber,
        "recognizedBy": {
          "@type": "GovernmentOrganization",
          "name": "Oklahoma Insurance Department",
          "url": "https://www.oid.ok.gov/"
        }
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": agencyConfig.address.street,
        "addressLocality": agencyConfig.address.city,
        "addressRegion": agencyConfig.address.state,
        "postalCode": agencyConfig.address.zip,
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": agencyConfig.geo.latitude,
        "longitude": agencyConfig.geo.longitude
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          "opens": agencyConfig.hours.weekdays.open,
          "closes": agencyConfig.hours.weekdays.close
        }
      ],
      "areaServed": [
        ...serviceAreas.primary.map(area => ({
          "@type": "City",
          "name": area.city,
          "containedInPlace": {
            "@type": "State",
            "name": "Oklahoma"
          }
        })),
        {
          "@type": "AdministrativeArea",
          "name": "Tulsa County"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Northeast Oklahoma"
        }
      ],
      "serviceType": [
        "Auto Insurance",
        "Car Insurance",
        "Vehicle Insurance",
        "Liability Insurance",
        "Full Coverage Insurance"
      ],
      "sameAs": [
        agencyConfig.social.facebook,
        agencyConfig.google.businessUrl
      ],
      "founder": {
        "@type": "Person",
        "@id": "https://cheapestcarinsurancetulsa.com/#founder",
        "name": founderConfig.name,
        "jobTitle": founderConfig.title,
        "description": founderConfig.shortBio,
        "hasCredential": {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "license",
          "name": "Oklahoma Insurance License",
          "identifier": founderConfig.credentials[0]?.number,
          "recognizedBy": {
            "@type": "Organization",
            "name": "Oklahoma Insurance Department",
            "url": "https://www.oid.ok.gov/"
          }
        }
      },
      "knowsAbout": [
        "Auto Insurance",
        "Car Insurance",
        "Oklahoma Insurance Law",
        "Insurance Rate Comparison",
        "Liability Insurance",
        "Full Coverage Insurance",
        "Uninsured Motorist Coverage"
      ],
      "slogan": `Compare Car Insurance from ${carrierCount} Carriers`,
      "foundingLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Tulsa",
          "addressRegion": "OK",
          "addressCountry": "US"
        }
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": agencyConfig.google.rating,
        "reviewCount": agencyConfig.google.reviewCount,
        "bestRating": 5,
        "worstRating": 1
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Car Insurance Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Liability Car Insurance",
              "description": "Oklahoma minimum coverage 25/50/25"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Full Coverage Car Insurance",
              "description": "Comprehensive and collision coverage"
            }
          }
        ]
      },
      "priceRange": "$$"
    }
  ]
};

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Harbor SEO - AI-optimized titles, descriptions, and schema */}
        <Script
          id="harbor-seo"
          data-harbor-site="nd7ae1tp1kj5ykvkkm8bz1hv9d80hqh8"
          src="https://outgoing-oyster-428.convex.site/api/harbor-seo.js?siteId=nd7ae1tp1kj5ykvkkm8bz1hv9d80hqh8"
          strategy="beforeInteractive"
          async
        />
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-NQ76MQPF');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NQ76MQPF"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* Microsoft Clarity - Heatmaps & Analytics */}
        <Script
          id="microsoft-clarity"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
              })(window, document, "clarity", "script", "v8cht6ph81");
            `,
          }}
        />
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
