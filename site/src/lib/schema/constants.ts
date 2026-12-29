// Canonical @id URIs, verified GBP/KG entity constants, and Oklahoma city GeoCircle/ZIP registry
import { agencyConfig } from '@/lib/config';

export const SITE_URL = 'https://cheapestcarinsurancetulsa.com';
export const SITE_HOME_URL = `${SITE_URL}/`;

export const SCHEMA_IDS = {
  website: `${SITE_URL}/#website`,
  organization: `${SITE_URL}/#organization`,
  logo: `${SITE_URL}/#logo`,
  defaultImage: `${SITE_URL}/#primaryimage`,
  founder: `${SITE_URL}/#founder`,
  oid: 'https://www.oid.ok.gov/#organization',
} as const;

export const VERIFIED_ENTITY = {
  name: agencyConfig.name,
  legalName: agencyConfig.legalName,
  alternateName: agencyConfig.alternateName,
  telephoneE164: agencyConfig.telephoneE164,
  email: agencyConfig.email,
  oklahomaLicenseNumber: agencyConfig.oklahomaLicenseNumber,
  geo: agencyConfig.geo,
  gbpMapUrl: agencyConfig.google.hasMap,
  sameAs: agencyConfig.sameAs,
  logo: {
    url: `${SITE_URL}/logo.jpg`,
    width: 1024,
    height: 1024,
    caption: 'Cheapest Car Insurance Tulsa logo',
  },
  defaultOgImage: {
    url: `${SITE_URL}/og-home.jpg`,
    width: 1200,
    height: 630,
    caption: 'Compare Car Insurance Rates in Tulsa, Oklahoma from 10 Carriers',
  },
} as const;

export interface CityGeoConfig {
  slug: string;
  city: string;
  county: string;
  latitude: number;
  longitude: number;
  radiusMeters: number;
  zipCodes: string[];
  wikidataUrl: string;
  wikipediaUrl: string;
}

export const OKLAHOMA_STATE_WIKIDATA = 'https://www.wikidata.org/wiki/Q1649';

export const CITY_GEO_REGISTRY: Record<string, CityGeoConfig> = {
  tulsa: {
    slug: 'tulsa',
    city: 'Tulsa',
    county: 'Tulsa County',
    latitude: 36.154,
    longitude: -95.9928,
    radiusMeters: 48280,
    zipCodes: [
      '74103', '74104', '74105', '74106', '74107', '74110', '74112', '74114',
      '74115', '74116', '74119', '74120', '74126', '74127', '74128', '74129',
      '74130', '74132', '74133', '74134', '74135', '74136', '74137', '74145', '74146',
    ],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q44989',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Tulsa,_Oklahoma',
  },
  'broken-arrow': {
    slug: 'broken-arrow',
    city: 'Broken Arrow',
    county: 'Tulsa County',
    latitude: 36.0526,
    longitude: -95.7908,
    radiusMeters: 16093,
    zipCodes: ['74011', '74012', '74013', '74014'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q925729',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Broken_Arrow,_Oklahoma',
  },
  bixby: {
    slug: 'bixby',
    city: 'Bixby',
    county: 'Tulsa County',
    latitude: 35.942,
    longitude: -95.8833,
    radiusMeters: 12875,
    zipCodes: ['74008'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q879237',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Bixby,_Oklahoma',
  },
  jenks: {
    slug: 'jenks',
    city: 'Jenks',
    county: 'Tulsa County',
    latitude: 36.0229,
    longitude: -95.9683,
    radiusMeters: 9656,
    zipCodes: ['74037'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q1686743',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Jenks,_Oklahoma',
  },
  owasso: {
    slug: 'owasso',
    city: 'Owasso',
    county: 'Tulsa County',
    latitude: 36.2695,
    longitude: -95.8547,
    radiusMeters: 12875,
    zipCodes: ['74055'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q2042595',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Owasso,_Oklahoma',
  },
  'sand-springs': {
    slug: 'sand-springs',
    city: 'Sand Springs',
    county: 'Tulsa County',
    latitude: 36.1398,
    longitude: -96.1089,
    radiusMeters: 12875,
    zipCodes: ['74063'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q2093335',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sand_Springs,_Oklahoma',
  },
  sapulpa: {
    slug: 'sapulpa',
    city: 'Sapulpa',
    county: 'Creek County',
    latitude: 35.9987,
    longitude: -96.1142,
    radiusMeters: 12875,
    zipCodes: ['74066', '74067'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q2224242',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Sapulpa,_Oklahoma',
  },
  glenpool: {
    slug: 'glenpool',
    city: 'Glenpool',
    county: 'Tulsa County',
    latitude: 35.9551,
    longitude: -96.0078,
    radiusMeters: 9656,
    zipCodes: ['74033'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q2089262',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Glenpool,_Oklahoma',
  },
  collinsville: {
    slug: 'collinsville',
    city: 'Collinsville',
    county: 'Tulsa County',
    latitude: 36.3645,
    longitude: -95.8389,
    radiusMeters: 9656,
    zipCodes: ['74021'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q2181092',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Collinsville,_Oklahoma',
  },
  claremore: {
    slug: 'claremore',
    city: 'Claremore',
    county: 'Rogers County',
    latitude: 36.3126,
    longitude: -95.6161,
    radiusMeters: 12875,
    zipCodes: ['74017', '74018', '74019'],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q2035948',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Claremore,_Oklahoma',
  },
  'oklahoma-city': {
    slug: 'oklahoma-city',
    city: 'Oklahoma City',
    county: 'Oklahoma County',
    latitude: 35.4676,
    longitude: -97.5164,
    radiusMeters: 48280,
    zipCodes: [
      '73102', '73103', '73106', '73107', '73112', '73114', '73116',
      '73118', '73120', '73132', '73134', '73159', '73162', '73170',
    ],
    wikidataUrl: 'https://www.wikidata.org/wiki/Q34863',
    wikipediaUrl: 'https://en.wikipedia.org/wiki/Oklahoma_City',
  },
};
