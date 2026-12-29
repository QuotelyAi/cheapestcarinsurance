import { Metadata } from 'next';
import LocationPage from '@/components/LocationPage';
import { carrierCount } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';

const city = 'Owasso';
const county = 'Tulsa & Rogers';
const slug = 'owasso';
const driveTime = '18–22 minutes';

export const metadata: Metadata = buildMetadata({
  title: `Cheap Car Insurance ${city}, OK (2026–2027) | Quotes`,
  absoluteTitle: true,
  description: `Compare ${city}, OK (74055) car insurance rates from ${carrierCount} carriers. Online 25/50/25 liability, full coverage, teen & bundle quotes from a licensed OK agency.`,
  path: `/car-insurance-${slug}`,
  keywords: [
    `car insurance ${city}`,
    `car insurance ${city} OK`,
    `cheap car insurance ${city}`,
    `${city} car insurance quotes`,
    `74055 car insurance`,
  ],
});

export default function OwassoInsurance() {
  return <LocationPage city={city} county={county} slug={slug} driveTime={driveTime} />;
}
