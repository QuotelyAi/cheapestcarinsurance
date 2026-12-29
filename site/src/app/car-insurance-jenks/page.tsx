import { Metadata } from 'next';
import LocationPage from '@/components/LocationPage';
import { carrierCount } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';

const city = 'Jenks';
const county = 'Tulsa';
const slug = 'jenks';
const driveTime = '12–15 minutes';

export const metadata: Metadata = buildMetadata({
  title: `Cheap Car Insurance ${city}, OK (2026–2027) | Quotes`,
  absoluteTitle: true,
  description: `Compare ${city}, OK (74037) car insurance quotes from ${carrierCount} carriers. Fast online 25/50/25 liability, full coverage & teen quotes from a licensed OK agency.`,
  path: `/car-insurance-${slug}`,
  keywords: [
    `car insurance ${city}`,
    `car insurance ${city} OK`,
    `cheap car insurance ${city}`,
    `${city} car insurance quotes`,
    `74037 car insurance`,
  ],
});

export default function JenksInsurance() {
  return <LocationPage city={city} county={county} slug={slug} driveTime={driveTime} />;
}
