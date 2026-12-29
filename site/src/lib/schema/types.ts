// Strict TypeScript interfaces for unified @graph JSON-LD structured data

export type SchemaContext = 'https://schema.org';

export interface IdReference {
  '@id': string;
}

export interface ImageObjectNode {
  '@type': 'ImageObject';
  '@id': string;
  url: string;
  contentUrl: string;
  width?: number;
  height?: number;
  caption?: string;
  inLanguage?: string;
}

export interface PostalAddressNode {
  '@type': 'PostalAddress';
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  addressCountry: 'US';
}

export interface GeoCoordinatesNode {
  '@type': 'GeoCoordinates';
  latitude: number;
  longitude: number;
}

export interface GeoCircleNode {
  '@type': 'GeoCircle';
  geoMidpoint: GeoCoordinatesNode;
  geoRadius: number; // meters
}

export interface AdministrativeAreaNode {
  '@type': 'AdministrativeArea' | 'City' | 'State';
  name: string;
  sameAs?: string;
  containedInPlace?: {
    '@type': 'State' | 'AdministrativeArea';
    name: string;
    sameAs?: string;
  };
}

export interface PostalCodeAreaNode {
  '@type': 'PostalAddress';
  postalCode: string;
  addressLocality: string;
  addressRegion: 'OK';
  addressCountry: 'US';
}

export type AreaServedItem =
  | AdministrativeAreaNode
  | GeoCircleNode
  | PostalCodeAreaNode;

export interface OpeningHoursSpecNode {
  '@type': 'OpeningHoursSpecification';
  dayOfWeek: Array<
    'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'
  >;
  opens: string;
  closes: string;
}

export interface CredentialNode {
  '@type': 'EducationalOccupationalCredential';
  credentialCategory: string;
  name: string;
  identifier: string;
  recognizedBy: {
    '@type': 'GovernmentOrganization';
    '@id'?: string;
    name: string;
    url: string;
  };
}

export interface ContactPointNode {
  '@type': 'ContactPoint';
  telephone: string;
  contactType: 'customer service' | 'sales' | 'quotes';
  areaServed: string | string[];
  availableLanguage: string[];
  email?: string;
}

export interface OfferCatalogNode {
  '@type': 'OfferCatalog';
  name: string;
  itemListElement: Array<{
    '@type': 'Offer';
    itemOffered: {
      '@type': 'Service';
      name: string;
      serviceType: string;
      description: string;
      url?: string;
    };
  }>;
}

export interface AggregateRatingNode {
  '@type': 'AggregateRating';
  ratingValue: number;
  reviewCount: number;
  bestRating: 5;
  worstRating: 1;
}

export interface ReviewNode {
  '@type': 'Review';
  '@id': string;
  author: {
    '@type': 'Person';
    name: string;
  };
  reviewRating: {
    '@type': 'Rating';
    ratingValue: number;
    bestRating: 5;
    worstRating: 1;
  };
  reviewBody: string;
  datePublished?: string;
  publisher?: {
    '@type': 'Organization';
    name: string;
  };
  itemReviewed: IdReference;
}

export interface PersonNode {
  '@type': 'Person';
  '@id': string;
  name: string;
  jobTitle: string;
  description: string;
  url: string;
  worksFor: IdReference;
  hasCredential: CredentialNode[];
  knowsAbout: string[];
  sameAs?: string[];
}

export interface SearchActionNode {
  '@type': 'SearchAction';
  target: {
    '@type': 'EntryPoint';
    urlTemplate: string;
  };
  'query-input': 'required name=search_term_string';
}

export interface WebSiteNode {
  '@type': 'WebSite';
  '@id': string;
  url: string;
  name: string;
  alternateName?: string[];
  description: string;
  inLanguage: 'en-US';
  publisher: IdReference;
  potentialAction?: SearchActionNode;
}

export interface InsuranceAgencyNode {
  '@type': 'InsuranceAgency';
  '@id': string;
  name: string;
  legalName: string;
  alternateName: string[];
  description: string;
  url: string;
  logo: IdReference;
  image: IdReference;
  telephone: string;
  email: string;
  priceRange: string;
  slogan: string;
  hasMap: string;
  publishingPrinciples: string;
  identifier: {
    '@type': 'PropertyValue';
    propertyID: string;
    value: string;
  };
  hasCredential: CredentialNode;
  address: PostalAddressNode;
  geo: GeoCoordinatesNode;
  openingHoursSpecification: OpeningHoursSpecNode[];
  contactPoint: ContactPointNode[];
  areaServed: AreaServedItem[];
  sameAs: string[];
  founder: IdReference;
  foundingLocation: {
    '@type': 'Place';
    address: Pick<PostalAddressNode, '@type' | 'addressLocality' | 'addressRegion' | 'addressCountry'>;
  };
  knowsAbout: string[];
  hasOfferCatalog: OfferCatalogNode;
}

export interface OrganizationReviewExtensionNode {
  '@id': string;
  aggregateRating: AggregateRatingNode;
  review?: ReviewNode[];
}

export interface SpeakableSpecificationNode {
  '@type': 'SpeakableSpecification';
  cssSelector: string[];
}

export interface QuestionNode {
  '@type': 'Question';
  name: string;
  acceptedAnswer: {
    '@type': 'Answer';
    text: string;
  };
}

export interface WebPageNode {
  '@type':
    | 'WebPage'
    | 'AboutPage'
    | 'ContactPage'
    | 'CollectionPage'
    | 'FAQPage'
    | ['WebPage', 'FAQPage'];
  '@id': string;
  url: string;
  name: string;
  description: string;
  inLanguage: 'en-US';
  isPartOf: IdReference;
  about?: IdReference;
  mainEntity?: IdReference | QuestionNode[];
  primaryImageOfPage?: IdReference;
  breadcrumb?: IdReference;
  datePublished?: string;
  dateModified?: string;
  reviewedBy?: IdReference;
  lastReviewed?: string;
  speakable?: SpeakableSpecificationNode;
}

export interface BreadcrumbListNode {
  '@type': 'BreadcrumbList';
  '@id': string;
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    item: string;
  }>;
}

export interface FAQPageNode {
  '@type': 'FAQPage';
  '@id': string;
  url: string;
  inLanguage: 'en-US';
  isPartOf: IdReference;
  mainEntity: QuestionNode[];
}

export interface ThingReference {
  '@type': 'Thing' | 'Place' | 'Organization';
  name: string;
  sameAs?: string;
}

export interface ArticleNode {
  '@type': 'BlogPosting' | 'Article';
  '@id': string;
  headline: string;
  description: string;
  image: IdReference;
  datePublished: string;
  dateModified: string;
  author: IdReference;
  editor?: IdReference;
  publisher: IdReference;
  mainEntityOfPage: IdReference;
  isPartOf: IdReference;
  inLanguage: 'en-US';
  wordCount?: number;
  articleSection?: string[];
  keywords?: string[];
  about?: ThingReference[];
  mentions?: ThingReference[];
  speakable?: SpeakableSpecificationNode;
}

export interface ServiceNode {
  '@type': 'Service';
  '@id': string;
  name: string;
  serviceType: string;
  category: string;
  description: string;
  url: string;
  provider: IdReference;
  areaServed: AreaServedItem[];
  termsOfService?: string;
  hasOfferCatalog?: OfferCatalogNode;
}

export interface HowToNode {
  '@type': 'HowTo';
  '@id': string;
  name: string;
  description: string;
  totalTime?: string;
  step: Array<{
    '@type': 'HowToStep';
    position: number;
    name: string;
    text: string;
    url?: string;
  }>;
}

export interface ItemListNode {
  '@type': 'ItemList';
  '@id': string;
  name: string;
  description?: string;
  numberOfItems: number;
  itemListOrder?:
    | 'https://schema.org/ItemListOrderDescending'
    | 'https://schema.org/ItemListUnordered';
  itemListElement: Array<{
    '@type': 'ListItem';
    position: number;
    name: string;
    url: string;
    description?: string;
  }>;
}

export interface WebApplicationNode {
  '@type': 'WebApplication';
  '@id': string;
  name: string;
  url: string;
  description: string;
  applicationCategory: 'FinanceApplication';
  operatingSystem: 'Any';
  browserRequirements: string;
  isAccessibleForFree: true;
  offers: {
    '@type': 'Offer';
    price: '0';
    priceCurrency: 'USD';
  };
  provider: IdReference;
}

export interface DatasetNode {
  '@type': 'Dataset';
  '@id': string;
  name: string;
  description: string;
  url: string;
  inLanguage: 'en-US';
  creator: IdReference;
  publisher: IdReference;
  datePublished?: string;
  dateModified?: string;
  temporalCoverage?: string;
  spatialCoverage?: {
    '@type': 'Place';
    name: string;
    sameAs?: string;
  };
  keywords?: string[];
  variableMeasured?: string[];
  isAccessibleForFree?: true;
  license?: string;
}

export type SchemaNode =
  | WebSiteNode
  | InsuranceAgencyNode
  | OrganizationReviewExtensionNode
  | PersonNode
  | ImageObjectNode
  | WebPageNode
  | BreadcrumbListNode
  | FAQPageNode
  | ArticleNode
  | ServiceNode
  | HowToNode
  | ItemListNode
  | WebApplicationNode
  | DatasetNode;

export interface SchemaGraph {
  '@context': SchemaContext;
  '@graph': SchemaNode[];
}
