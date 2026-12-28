import { Metadata } from 'next';
import LocationPage from '@/components/LocationPage';
import { carrierCount } from '@/lib/config';

const city = 'Sapulpa';
const county = 'Creek';
const slug = 'sapulpa';
const driveTime = '20 minutes';

export const metadata: Metadata = {
  title: {
    absolute: `Cheap Car Insurance ${city}, OK (2026–2027) | Online Quotes`,
  },
  description: `Compare ${city}, OK car insurance quotes for 2026–2027 from ${carrierCount} carriers. Fast online 25/50/25 liability & full coverage quotes for ${county} County drivers.`,
  keywords: [
    `car insurance ${city}`,
    `auto insurance ${city} OK`,
    `cheap car insurance ${city} 2026`,
    `${city} car insurance quotes`,
    `${county} County car insurance`,
  ],
  openGraph: {
    title: `Cheap Car Insurance ${city}, OK (2026–2027) | Online Quotes`,
    description: `Compare ${city}, OK car insurance quotes for 2026–2027 from ${carrierCount} carriers. Fast online 25/50/25 liability & full coverage quotes.`,
    type: 'website',
  },
  alternates: {
    canonical: `https://cheapestcarinsurancetulsa.com/car-insurance-${slug}`,
  },
};

export default function SapulpaInsurance() {
  return <LocationPage city={city} county={county} slug={slug} driveTime={driveTime} />;
}
