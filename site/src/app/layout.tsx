import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyMobileCta from "@/components/StickyMobileCta";
import JsonLd from "@/components/JsonLd";
import { agencyConfig, carrierCount } from "@/lib/config";
import { buildGlobalGraph, VERIFIED_ENTITY } from "@/lib/schema";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cheapestcarinsurancetulsa.com"),

  title: {
    default: `Cheapest Car Insurance Tulsa, OK | Compare & Save`,
    template: "%s | Cheapest Car Insurance Tulsa",
  },
  description: `Compare car insurance rates from ${carrierCount} carriers in Tulsa, OK. See your best price in 2 minutes. Licensed local Oklahoma agent, free quotes.`,
  keywords: [
    "car insurance Tulsa",
    "auto insurance Tulsa OK",
    "cheap car insurance Tulsa",
    "Oklahoma car insurance",
    "Tulsa insurance quotes",
  ],
  authors: [{ name: agencyConfig.name }],
  creator: agencyConfig.name,
  publisher: agencyConfig.name,

  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cheapestcarinsurancetulsa.com/",
    siteName: agencyConfig.name,
    title: `Cheapest Car Insurance Tulsa, OK | Compare & Save`,
    description: `Compare car insurance rates from ${carrierCount} carriers in Tulsa, OK. See your best price in 2 minutes. Licensed local Oklahoma agent, free quotes.`,
    images: [
      {
        url: VERIFIED_ENTITY.defaultOgImage.url,
        width: VERIFIED_ENTITY.defaultOgImage.width,
        height: VERIFIED_ENTITY.defaultOgImage.height,
        alt: VERIFIED_ENTITY.defaultOgImage.caption,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: "@CheapCarInsLLC",
    title: `Cheapest Car Insurance Tulsa, OK | Compare & Save`,
    description: `Compare car insurance rates from ${carrierCount} carriers in Tulsa, OK. Licensed local Oklahoma agent, free quotes.`,
    images: [VERIFIED_ENTITY.defaultOgImage.url],
  },

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  category: "Insurance",

  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
  },

  other: {
    "geo.region": "US-OK",
    "geo.placename": "Tulsa",
    "geo.position": `${agencyConfig.geo.latitude};${agencyConfig.geo.longitude}`,
    ICBM: `${agencyConfig.geo.latitude}, ${agencyConfig.geo.longitude}`,
  },
};

// Unified global @graph JSON-LD (WebSite + SearchAction, Logo, DefaultImage, Founder, InsuranceAgency)
// Strictly excludes sitewide self-serving aggregateRating and invalid serviceType on InsuranceAgency.
const globalGraph = buildGlobalGraph({ enableSearchAction: true });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.clarity.ms" />
        <JsonLd id="schema-global" data={globalGraph} />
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
            style={{ display: "none", visibility: "hidden" }}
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
        <main className="min-h-screen">{children}</main>
        <Footer />
        <StickyMobileCta />
      </body>
    </html>
  );
}
