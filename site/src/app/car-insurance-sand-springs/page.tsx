import { Metadata } from 'next';
import LocationPage from '@/components/LocationPage';
import { carrierCount } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';

const city = 'Sand Springs';
const county = 'Tulsa & Osage';
const slug = 'sand-springs';
const driveTime = '18–22 minutes';

export const metadata: Metadata = buildMetadata({
  title: `Cheap Car Insurance ${city}, OK (2026–2027) | Quotes`,
  absoluteTitle: true,
  description: `Compare ${city}, OK (74063) car insurance quotes from ${carrierCount} carriers. Fast online 25/50/25 liability, full coverage & SR-22 from a licensed OK agency.`,
  path: `/car-insurance-${slug}`,
  keywords: [
    `car insurance ${city}`,
    `car insurance ${city} OK`,
    `cheap car insurance ${city}`,
    `${city} car insurance quotes`,
    `74063 car insurance`,
  ],
});

export default function SandSpringsInsurance() {
  return <LocationPage city={city} county={county} slug={slug} driveTime={driveTime} />;
}
