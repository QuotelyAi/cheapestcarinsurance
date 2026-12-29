import { Metadata } from 'next';
import LocationPage from '@/components/LocationPage';
import { carrierCount } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';

const city = 'Broken Arrow';
const county = 'Tulsa & Wagoner';
const slug = 'broken-arrow';
const driveTime = '12–15 minutes';

export const metadata: Metadata = buildMetadata({
  title: `Cheap Car Insurance ${city}, OK (2026–2027) | Quotes`,
  absoluteTitle: true,
  description: `Compare ${city}, OK car insurance quotes (74011–74014) from ${carrierCount} carriers. Fast online 25/50/25 liability, full coverage & SR-22 from a licensed OK agency.`,
  path: `/car-insurance-${slug}`,
  keywords: [
    `car insurance ${city}`,
    `car insurance ${city} OK`,
    `cheap car insurance ${city}`,
    `${city} car insurance quotes`,
    `${city} 25/50/25 liability insurance`,
  ],
});

export default function BrokenArrowInsurance() {
  return <LocationPage city={city} county={county} slug={slug} driveTime={driveTime} />;
}
