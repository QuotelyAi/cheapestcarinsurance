import { Metadata } from 'next';
import LocationPage from '@/components/LocationPage';
import { carrierCount } from '@/lib/config';

const city = 'Jenks';
const county = 'Tulsa';
const slug = 'jenks';
const driveTime = '12 minutes';

export const metadata: Metadata = {
  title: {
    absolute: `Cheap Car Insurance ${city}, OK (2026–2027) | Online Quotes`,
  },
  description: `Compare ${city}, OK car insurance quotes for 2026–2027 from ${carrierCount} carriers. Fast online 25/50/25 liability & full coverage comparison from a licensed OK agency.`,
  keywords: [
    `car insurance ${city}`,
    `auto insurance ${city} OK`,
    `cheap car insurance ${city} 2026`,
    `${city} car insurance quotes`,
    `${city} 25/50/25 liability insurance`,
  ],
  openGraph: {
    title: `Cheap Car Insurance ${city}, OK (2026–2027) | Online Quotes`,
    description: `Compare ${city}, OK car insurance quotes for 2026–2027 from ${carrierCount} carriers. Fast online 25/50/25 liability & full coverage comparison.`,
    type: 'website',
  },
  alternates: {
    canonical: `https://cheapestcarinsurancetulsa.com/car-insurance-${slug}`,
  },
};

export default function JenksInsurance() {
  return <LocationPage city={city} county={county} slug={slug} driveTime={driveTime} />;
}
