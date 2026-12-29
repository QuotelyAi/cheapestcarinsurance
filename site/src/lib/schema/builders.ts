// Pure @graph & node builders for cheapestcarinsurancetulsa.com
import { agencyConfig, carrierCount, founderConfig, serviceAreas } from '@/lib/config';
import {
  CITY_GEO_REGISTRY,
  OKLAHOMA_STATE_WIKIDATA,
  SCHEMA_IDS,
  SITE_HOME_URL,
  SITE_URL,
  VERIFIED_ENTITY,
} from './constants';
import type {
  AreaServedItem,
  ArticleNode,
  BreadcrumbListNode,
  DatasetNode,
  FAQPageNode,
  HowToNode,
  ImageObjectNode,
  InsuranceAgencyNode,
  ItemListNode,
  OrganizationReviewExtensionNode,
  PersonNode,
  QuestionNode,
  ReviewNode,
  SchemaGraph,
  SchemaNode,
  ServiceNode,
  ThingReference,
  WebApplicationNode,
  WebPageNode,
  WebSiteNode,
} from './types';
import { normalizeIsoDate, toAbsoluteUrl, toCanonicalUrl } from './utils';

/** Wrap any array of non-null SchemaNodes into a valid SchemaGraph. */
export function buildGraph(nodes: Array<SchemaNode | null | undefined>): SchemaGraph {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.filter((n): n is SchemaNode => Boolean(n)),
  };
}

/**
 * GLOBAL GRAPH (emitted ONCE in src/app/layout.tsx).
 * Contains: WebSite, ImageObject (#logo), ImageObject (#primaryimage),
 * Person (#founder), InsuranceAgency (#organization — NO sitewide aggregateRating,
 * NO invalid serviceType on InsuranceAgency).
 */
export function buildGlobalGraph(options?: { enableSearchAction?: boolean }): SchemaGraph {
  const logoNode: ImageObjectNode = {
    '@type': 'ImageObject',
    '@id': SCHEMA_IDS.logo,
    url: VERIFIED_ENTITY.logo.url,
    contentUrl: VERIFIED_ENTITY.logo.url,
    width: VERIFIED_ENTITY.logo.width,
    height: VERIFIED_ENTITY.logo.height,
    caption: VERIFIED_ENTITY.logo.caption,
    inLanguage: 'en-US',
  };

  const defaultImageNode: ImageObjectNode = {
    '@type': 'ImageObject',
    '@id': SCHEMA_IDS.defaultImage,
    url: VERIFIED_ENTITY.defaultOgImage.url,
    contentUrl: VERIFIED_ENTITY.defaultOgImage.url,
    width: VERIFIED_ENTITY.defaultOgImage.width,
    height: VERIFIED_ENTITY.defaultOgImage.height,
    caption: VERIFIED_ENTITY.defaultOgImage.caption,
    inLanguage: 'en-US',
  };

  const websiteNode: WebSiteNode = {
    '@type': 'WebSite',
    '@id': SCHEMA_IDS.website,
    url: SITE_HOME_URL,
    name: VERIFIED_ENTITY.name,
    alternateName: [...VERIFIED_ENTITY.alternateName],
    description: `Compare auto insurance rates from ${carrierCount} carriers in Tulsa and across Oklahoma. Licensed independent Oklahoma agency (#${VERIFIED_ENTITY.oklahomaLicenseNumber}).`,
    inLanguage: 'en-US',
    publisher: { '@id': SCHEMA_IDS.organization },
    ...(options?.enableSearchAction
      ? {
          potentialAction: {
            '@type': 'SearchAction',
            target: {
              '@type': 'EntryPoint',
              urlTemplate: `${SITE_URL}/blog?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
          },
        }
      : {}),
  };

  const founderNode: PersonNode = {
    '@type': 'Person',
    '@id': SCHEMA_IDS.founder,
    name: founderConfig.name,
    jobTitle: founderConfig.title,
    description: founderConfig.bio,
    url: `${SITE_URL}/about`,
    worksFor: { '@id': SCHEMA_IDS.organization },
    hasCredential: founderConfig.credentials.map((cred) => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'license',
      name: cred.name,
      identifier: cred.number,
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        '@id': SCHEMA_IDS.oid,
        name: cred.issuedBy,
        url: cred.url,
      },
    })),
    knowsAbout: founderConfig.expertise,
  };

  const globalAreaServed: AreaServedItem[] = [
    {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: VERIFIED_ENTITY.geo.latitude,
        longitude: VERIFIED_ENTITY.geo.longitude,
      },
      geoRadius: 48280,
    },
    ...Object.values(CITY_GEO_REGISTRY).map((c) => ({
      '@type': 'City' as const,
      name: c.city,
      sameAs: c.wikidataUrl,
      containedInPlace: {
        '@type': 'State' as const,
        name: 'Oklahoma',
        sameAs: OKLAHOMA_STATE_WIKIDATA,
      },
    })),
    ...serviceAreas.counties.map((county) => ({
      '@type': 'AdministrativeArea' as const,
      name: county,
      containedInPlace: {
        '@type': 'State' as const,
        name: 'Oklahoma',
        sameAs: OKLAHOMA_STATE_WIKIDATA,
      },
    })),
    {
      '@type': 'State',
      name: 'Oklahoma',
      sameAs: OKLAHOMA_STATE_WIKIDATA,
    },
  ];

  const orgNode: InsuranceAgencyNode = {
    '@type': 'InsuranceAgency',
    '@id': SCHEMA_IDS.organization,
    name: VERIFIED_ENTITY.name,
    legalName: VERIFIED_ENTITY.legalName,
    alternateName: [...VERIFIED_ENTITY.alternateName],
    description: `Licensed independent Oklahoma auto insurance agency comparing rates from ${carrierCount} carriers for Tulsa, Broken Arrow, Owasso, Bixby, Jenks, Oklahoma City, and statewide drivers.`,
    url: SITE_HOME_URL,
    logo: { '@id': SCHEMA_IDS.logo },
    image: { '@id': SCHEMA_IDS.defaultImage },
    telephone: VERIFIED_ENTITY.telephoneE164,
    email: VERIFIED_ENTITY.email,
    priceRange: '$$',
    slogan: `Compare Car Insurance from ${carrierCount} Carriers`,
    hasMap: VERIFIED_ENTITY.gbpMapUrl,
    publishingPrinciples: `${SITE_URL}/editorial-standards`,
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Oklahoma Insurance Department License',
      value: VERIFIED_ENTITY.oklahomaLicenseNumber,
    },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Insurance Agency License',
      name: 'Oklahoma Insurance Agency License',
      identifier: VERIFIED_ENTITY.oklahomaLicenseNumber,
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        '@id': SCHEMA_IDS.oid,
        name: 'Oklahoma Insurance Department',
        url: 'https://www.oid.ok.gov/',
      },
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: agencyConfig.address.street,
      addressLocality: agencyConfig.address.city,
      addressRegion: agencyConfig.address.state,
      postalCode: agencyConfig.address.zip,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: VERIFIED_ENTITY.geo.latitude,
      longitude: VERIFIED_ENTITY.geo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: agencyConfig.hours.weekdays.open,
        closes: agencyConfig.hours.weekdays.close,
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: VERIFIED_ENTITY.telephoneE164,
        contactType: 'quotes',
        areaServed: 'US-OK',
        availableLanguage: ['English'],
        email: VERIFIED_ENTITY.email,
      },
    ],
    areaServed: globalAreaServed,
    sameAs: [...VERIFIED_ENTITY.sameAs],
    founder: { '@id': SCHEMA_IDS.founder },
    foundingLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tulsa',
        addressRegion: 'OK',
        addressCountry: 'US',
      },
    },
    knowsAbout: [
      'Auto Insurance',
      'Oklahoma 25/50/25 Liability Car Insurance',
      'Full Coverage Auto Insurance',
      'SR-22 Insurance Oklahoma',
      'Uninsured Motorist Coverage',
      'Non-Owner Car Insurance',
      'Oklahoma Insurance Regulations',
      'Home and Auto Insurance Bundling',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Oklahoma Personal Insurance Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Oklahoma 25/50/25 Liability Car Insurance',
            serviceType: 'Liability Auto Insurance',
            description:
              'State-minimum 25/50/25 personal auto liability insurance compared across 10 Oklahoma carriers.',
            url: `${SITE_URL}/coverage/liability`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Full Coverage Car Insurance',
            serviceType: 'Full Coverage Auto Insurance',
            description:
              'Comprehensive, collision, and liability auto insurance with Oklahoma hail and storm protection.',
            url: `${SITE_URL}/coverage/full-coverage`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'SR-22 Filing Support',
            serviceType: 'SR-22 Auto Insurance',
            description:
              'Electronic SR-22 financial responsibility filings for Oklahoma drivers.',
            url: `${SITE_URL}/coverage/sr22`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Uninsured & Underinsured Motorist Coverage',
            serviceType: 'Uninsured Motorist Auto Insurance',
            description:
              'UM/UIM protection for Tulsa and Oklahoma drivers against uninsured motorists and hit-and-run collisions.',
            url: `${SITE_URL}/coverage/uninsured-motorist`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Non-Owner Car Insurance Oklahoma',
            serviceType: 'Non-Owner Auto Insurance',
            description:
              'Liability and SR-22 coverage for Oklahoma drivers who borrow or rent vehicles without owning a car.',
            url: `${SITE_URL}/coverage/non-owner`,
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Homeowners & Auto Bundling',
            serviceType: 'Home Insurance',
            description:
              'Tulsa homeowners insurance and multi-policy auto bundle comparisons.',
            url: `${SITE_URL}/home-insurance`,
          },
        },
      ],
    },
  };

  return buildGraph([websiteNode, logoNode, defaultImageNode, founderNode, orgNode]);
}

export function buildImageNode(params: {
  pageUrl: string;
  src: string;
  width?: number;
  height?: number;
  caption?: string;
}): ImageObjectNode {
  const canonical = toCanonicalUrl(params.pageUrl);
  const abs = toAbsoluteUrl(params.src);
  return {
    '@type': 'ImageObject',
    '@id': `${canonical}#primaryimage`,
    url: abs,
    contentUrl: abs,
    ...(params.width ? { width: params.width } : {}),
    ...(params.height ? { height: params.height } : {}),
    ...(params.caption ? { caption: params.caption } : {}),
    inLanguage: 'en-US',
  };
}

export function buildBreadcrumbNode(
  pageUrlOrPath: string,
  items: Array<{ name: string; path?: string; href?: string }>
): BreadcrumbListNode {
  const canonical = toCanonicalUrl(pageUrlOrPath);
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: toCanonicalUrl(item.path ?? item.href ?? canonical),
    })),
  };
}

export function buildWebPageNode(params: {
  path: string;
  name: string;
  description: string;
  type?: WebPageNode['@type'];
  hasBreadcrumb?: boolean;
  primaryImageId?: string;
  datePublished?: string;
  dateModified?: string;
  reviewedByFounder?: boolean;
  speakableSelectors?: string[];
  mainEntity?: WebPageNode['mainEntity'];
}): WebPageNode {
  const url = toCanonicalUrl(params.path);
  return {
    '@type': params.type ?? 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: params.name,
    description: params.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': SCHEMA_IDS.website },
    about: { '@id': SCHEMA_IDS.organization },
    ...(params.hasBreadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...(params.primaryImageId ? { primaryImageOfPage: { '@id': params.primaryImageId } } : {}),
    ...(params.datePublished ? { datePublished: normalizeIsoDate(params.datePublished) } : {}),
    ...(params.dateModified ? { dateModified: normalizeIsoDate(params.dateModified) } : {}),
    ...(params.reviewedByFounder
      ? {
          reviewedBy: { '@id': SCHEMA_IDS.founder },
          lastReviewed: normalizeIsoDate(params.dateModified ?? params.datePublished).slice(0, 10),
        }
      : {}),
    ...(params.speakableSelectors?.length
      ? {
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: params.speakableSelectors,
          },
        }
      : {}),
    ...(params.mainEntity ? { mainEntity: params.mainEntity } : {}),
  };
}

export function buildQuestionNodes(
  faqs: Array<{ question: string; answer: string }>
): QuestionNode[] {
  return faqs
    .filter((f) => f.question.trim() && f.answer.trim())
    .map((faq) => ({
      '@type': 'Question',
      name: faq.question.trim(),
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer.trim(),
      },
    }));
}

export function buildFaqNode(
  pageUrlOrPath: string,
  faqs: Array<{ question: string; answer: string }>
): FAQPageNode | null {
  const questions = buildQuestionNodes(faqs);
  if (!questions.length) return null;
  const url = toCanonicalUrl(pageUrlOrPath);
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    url,
    inLanguage: 'en-US',
    isPartOf: { '@id': `${url}#webpage` },
    mainEntity: questions,
  };
}

export function buildCityAreaServed(citySlug: string): AreaServedItem[] {
  const geo = CITY_GEO_REGISTRY[citySlug];
  if (!geo) {
    return [{ '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA }];
  }
  return [
    {
      '@type': 'City',
      name: geo.city,
      sameAs: geo.wikidataUrl,
      containedInPlace: {
        '@type': 'State',
        name: 'Oklahoma',
        sameAs: OKLAHOMA_STATE_WIKIDATA,
      },
    },
    {
      '@type': 'AdministrativeArea',
      name: geo.county,
      containedInPlace: {
        '@type': 'State',
        name: 'Oklahoma',
        sameAs: OKLAHOMA_STATE_WIKIDATA,
      },
    },
    {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: geo.latitude,
        longitude: geo.longitude,
      },
      geoRadius: geo.radiusMeters,
    },
    ...geo.zipCodes.map((zip) => ({
      '@type': 'PostalAddress' as const,
      postalCode: zip,
      addressLocality: geo.city,
      addressRegion: 'OK' as const,
      addressCountry: 'US' as const,
    })),
  ];
}

export function buildServiceNode(params: {
  pageUrl: string;
  name: string;
  serviceType: string;
  category?: string;
  description: string;
  areaServed?: AreaServedItem[];
}): ServiceNode {
  const url = toCanonicalUrl(params.pageUrl);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: params.name,
    serviceType: params.serviceType,
    category: params.category ?? 'Auto Insurance',
    description: params.description,
    url,
    provider: { '@id': SCHEMA_IDS.organization },
    areaServed: params.areaServed ?? [
      { '@type': 'State', name: 'Oklahoma', sameAs: OKLAHOMA_STATE_WIKIDATA },
    ],
    termsOfService: `${SITE_URL}/terms`,
  };
}

export function buildArticleNode(params: {
  pageUrl: string;
  type: 'BlogPosting' | 'Article';
  headline: string;
  description: string;
  imageId?: string;
  datePublished: string;
  dateModified: string;
  wordCount: number;
  articleSection?: string[];
  keywords?: string[];
  about?: ThingReference[];
  mentions?: ThingReference[];
  speakableSelectors?: string[];
}): ArticleNode {
  const url = toCanonicalUrl(params.pageUrl);
  return {
    '@type': params.type,
    '@id': `${url}#article`,
    headline: params.headline.slice(0, 110),
    description: params.description,
    image: { '@id': params.imageId ?? SCHEMA_IDS.defaultImage },
    datePublished: normalizeIsoDate(params.datePublished),
    dateModified: normalizeIsoDate(params.dateModified),
    author: { '@id': SCHEMA_IDS.founder },
    editor: { '@id': SCHEMA_IDS.founder },
    publisher: { '@id': SCHEMA_IDS.organization },
    mainEntityOfPage: { '@id': `${url}#webpage` },
    isPartOf: { '@id': `${url}#webpage` },
    inLanguage: 'en-US',
    wordCount: params.wordCount,
    ...(params.articleSection?.length ? { articleSection: params.articleSection } : {}),
    ...(params.keywords?.length ? { keywords: params.keywords } : {}),
    ...(params.about?.length ? { about: params.about } : {}),
    ...(params.mentions?.length ? { mentions: params.mentions } : {}),
    ...(params.speakableSelectors?.length
      ? {
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: params.speakableSelectors,
          },
        }
      : {}),
  };
}

export function buildHowToNode(params: {
  pageUrl: string;
  name: string;
  description: string;
  totalTime?: string;
  steps: Array<{ name: string; text: string; anchorId?: string }>;
}): HowToNode {
  const url = toCanonicalUrl(params.pageUrl);
  return {
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: params.name,
    description: params.description,
    ...(params.totalTime ? { totalTime: params.totalTime } : {}),
    step: params.steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
      ...(s.anchorId ? { url: `${url}#${s.anchorId}` } : {}),
    })),
  };
}

export function buildItemListNode(params: {
  pageUrl: string;
  idSuffix?: string;
  name: string;
  description?: string;
  items: Array<{ name: string; pathOrUrl: string; description?: string }>;
}): ItemListNode {
  const url = toCanonicalUrl(params.pageUrl);
  return {
    '@type': 'ItemList',
    '@id': `${url}#${params.idSuffix ?? 'itemlist'}`,
    name: params.name,
    ...(params.description ? { description: params.description } : {}),
    numberOfItems: params.items.length,
    itemListElement: params.items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: toAbsoluteUrl(item.pathOrUrl),
      ...(item.description ? { description: item.description } : {}),
    })),
  };
}

export function buildWebApplicationNode(params: {
  pageUrl: string;
  name: string;
  description: string;
  browserRequirements?: string;
}): WebApplicationNode {
  const url = toCanonicalUrl(params.pageUrl);
  return {
    '@type': 'WebApplication',
    '@id': `${url}#app`,
    name: params.name,
    url,
    description: params.description,
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    browserRequirements: params.browserRequirements ?? 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    provider: { '@id': SCHEMA_IDS.organization },
  };
}

export function buildEstimatorAppNode(): WebApplicationNode {
  return buildWebApplicationNode({
    pageUrl: `${SITE_URL}/estimate`,
    name: 'Oklahoma Auto Insurance Premium Estimator',
    description:
      'Free interactive car insurance calculator for Tulsa and Oklahoma drivers estimating 25/50/25 liability and full coverage premiums across multiple rating factors.',
  });
}

export function buildDatasetNode(params: {
  pageUrl: string;
  name: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  temporalCoverage?: string;
  spatialName?: string;
  spatialSameAs?: string;
  keywords?: string[];
  variableMeasured?: string[];
}): DatasetNode {
  const url = toCanonicalUrl(params.pageUrl);
  return {
    '@type': 'Dataset',
    '@id': `${url}#dataset`,
    name: params.name,
    description: params.description,
    url,
    inLanguage: 'en-US',
    creator: { '@id': SCHEMA_IDS.organization },
    publisher: { '@id': SCHEMA_IDS.organization },
    ...(params.datePublished ? { datePublished: normalizeIsoDate(params.datePublished) } : {}),
    ...(params.dateModified ? { dateModified: normalizeIsoDate(params.dateModified) } : {}),
    ...(params.temporalCoverage ? { temporalCoverage: params.temporalCoverage } : {}),
    spatialCoverage: {
      '@type': 'Place',
      name: params.spatialName ?? 'Tulsa, Oklahoma',
      sameAs: params.spatialSameAs ?? OKLAHOMA_STATE_WIKIDATA,
    },
    ...(params.keywords?.length ? { keywords: params.keywords } : {}),
    ...(params.variableMeasured?.length ? { variableMeasured: params.variableMeasured } : {}),
    isAccessibleForFree: true,
    license: `${SITE_URL}/terms`,
  };
}

/**
 * ONLY call on pages where reviews are visibly rendered (Homepage `/`).
 * Must include ALL visible ratings without gating (never filter low ratings).
 */
export function buildOrgReviewExtensionNode(params: {
  ratingValue: number;
  reviewCount: number;
  reviews?: Array<{
    id: string;
    authorName: string;
    rating: number;
    text: string;
    datePublished?: string;
    source: 'google' | 'website';
  }>;
}): OrganizationReviewExtensionNode {
  const reviewNodes: ReviewNode[] = (params.reviews ?? []).map((r) => ({
    '@type': 'Review',
    '@id': `${SITE_URL}/#review-${r.id}`,
    author: { '@type': 'Person', name: r.authorName },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: r.rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: r.text,
    ...(r.datePublished ? { datePublished: normalizeIsoDate(r.datePublished) } : {}),
    publisher: {
      '@type': 'Organization',
      name: r.source === 'google' ? 'Google' : VERIFIED_ENTITY.name,
    },
    itemReviewed: { '@id': SCHEMA_IDS.organization },
  }));

  return {
    '@id': SCHEMA_IDS.organization,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: Number(params.ratingValue.toFixed(1)),
      reviewCount: params.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    ...(reviewNodes.length ? { review: reviewNodes } : {}),
  };
}
