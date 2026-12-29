import { Metadata } from 'next';
import LocationPage from '@/components/LocationPage';
import { carrierCount } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';

const city = 'Sapulpa';
const county = 'Creek';
const slug = 'sapulpa';
const driveTime = '18–22 minutes';

export const metadata: Metadata = buildMetadata({
  title: `Cheap Car Insurance ${city}, OK (2026–2027) | Quotes`,
  absoluteTitle: true,
  description: `Compare ${city}, OK (74066) car insurance quotes from ${carrierCount} carriers. Fast online 25/50/25 liability, full coverage & SR-22 for Creek County drivers.`,
  path: `/car-insurance-${slug}`,
  keywords: [
    `car insurance ${city}`,
    `car insurance ${city} OK`,
    `cheap car insurance ${city}`,
    `${city} car insurance quotes`,
    `Creek County car insurance`,
  ],
});

export default function SapulpaInsurance() {
  return <LocationPage city={city} county={county} slug={slug} driveTime={driveTime} />;
}
