// Centralized Hub-and-Spoke Internal Link Graph Registry for cheapestcarinsurancetulsa.com
// Pure data + deterministic topic clustering (zero runtime DB/network dependencies)

export interface CityHubLink {
  slug: string;
  city: string;
  county: string;
  href: string;
  anchorText: string;
  corridor: string;
  group: 'tulsa-metro' | 'statewide';
}

export interface CoveragePillarLink {
  id: string;
  href: string;
  title: string;
  anchorText: string;
  shortDescription: string;
  category: 'coverage' | 'carrier' | 'guide' | 'tool';
}

export type TopicClusterId =
  | 'oklahoma-laws'
  | 'cheap-rates'
  | 'full-coverage-weather'
  | 'high-risk-teens'
  | 'carriers-quotes'
  | 'tulsa-local';

export interface TopicCluster {
  id: TopicClusterId;
  label: string;
  pillarHref: string;
  pillarLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  keywords: string[];
}

export const TULSA_CITY_LINKS: CityHubLink[] = [
  {
    slug: 'tulsa',
    city: 'Tulsa',
    county: 'Tulsa County',
    href: '/',
    anchorText: 'Tulsa Car Insurance',
    corridor: 'I-44, US-169 & Midtown',
    group: 'tulsa-metro',
  },
  {
    slug: 'broken-arrow',
    city: 'Broken Arrow',
    county: 'Tulsa & Wagoner County',
    href: '/car-insurance-broken-arrow',
    anchorText: 'Broken Arrow Car Insurance',
    corridor: 'BA Expressway (SH-51) & Creek Turnpike',
    group: 'tulsa-metro',
  },
  {
    slug: 'owasso',
    city: 'Owasso',
    county: 'Tulsa & Rogers County',
    href: '/car-insurance-owasso',
    anchorText: 'Owasso Car Insurance',
    corridor: 'US-169 & 86th St N',
    group: 'tulsa-metro',
  },
  {
    slug: 'bixby',
    city: 'Bixby',
    county: 'Tulsa County',
    href: '/car-insurance-bixby',
    anchorText: 'Bixby Car Insurance',
    corridor: 'Memorial Dr & US-64',
    group: 'tulsa-metro',
  },
  {
    slug: 'jenks',
    city: 'Jenks',
    county: 'Tulsa County',
    href: '/car-insurance-jenks',
    anchorText: 'Jenks Car Insurance',
    corridor: 'US-75 & Creek Turnpike',
    group: 'tulsa-metro',
  },
  {
    slug: 'sand-springs',
    city: 'Sand Springs',
    county: 'Tulsa County',
    href: '/car-insurance-sand-springs',
    anchorText: 'Sand Springs Car Insurance',
    corridor: 'US-412 & SH-97',
    group: 'tulsa-metro',
  },
  {
    slug: 'sapulpa',
    city: 'Sapulpa',
    county: 'Creek County',
    href: '/car-insurance-sapulpa',
    anchorText: 'Sapulpa Car Insurance',
    corridor: 'Route 66 & I-44 Turner Turnpike',
    group: 'tulsa-metro',
  },
  {
    slug: 'glenpool',
    city: 'Glenpool',
    county: 'Tulsa County',
    href: '/car-insurance-glenpool',
    anchorText: 'Glenpool Car Insurance',
    corridor: 'US-75 South Corridor',
    group: 'tulsa-metro',
  },
  {
    slug: 'collinsville',
    city: 'Collinsville',
    county: 'Tulsa County',
    href: '/car-insurance-collinsville',
    anchorText: 'Collinsville Car Insurance',
    corridor: 'US-169 North & SH-20',
    group: 'tulsa-metro',
  },
  {
    slug: 'oklahoma-city',
    city: 'Oklahoma City',
    county: 'Oklahoma County',
    href: '/car-insurance-oklahoma-city',
    anchorText: 'Oklahoma City Car Insurance',
    corridor: 'I-35, I-40 & I-44 Metro',
    group: 'statewide',
  },
  {
    slug: 'oklahoma',
    city: 'Statewide Oklahoma',
    county: 'All 77 Oklahoma Counties',
    href: '/cheap-car-insurance-oklahoma',
    anchorText: 'Cheapest Car Insurance in Oklahoma',
    corridor: 'Tulsa, OKC & Rural OK',
    group: 'statewide',
  },
  {
    slug: 'near-me',
    city: 'Near Me (Local Quotes)',
    county: 'Northeast Oklahoma',
    href: '/cheap-car-insurance-near-me',
    anchorText: 'Cheap Car Insurance Near Me',
    corridor: 'Compare 10 Carriers Online',
    group: 'statewide',
  },
];

export const COVERAGE_PILLAR_LINKS: CoveragePillarLink[] = [
  {
    id: 'coverage-hub',
    href: '/coverage',
    title: 'All Oklahoma Coverage Options',
    anchorText: 'Oklahoma Car Insurance Coverage Hub',
    shortDescription: 'Compare every personal auto coverage type available in Tulsa and Oklahoma.',
    category: 'coverage',
  },
  {
    id: 'liability',
    href: '/coverage/liability',
    title: '25/50/25 Liability Insurance',
    anchorText: 'Oklahoma 25/50/25 Liability Insurance',
    shortDescription: 'State-minimum liability coverage limits, penalties, and lowest legal rates.',
    category: 'coverage',
  },
  {
    id: 'full-coverage',
    href: '/coverage/full-coverage',
    title: 'Full Coverage Car Insurance',
    anchorText: 'Full Coverage Auto Insurance in Tulsa',
    shortDescription: 'Comprehensive hail/storm and collision protection for financed or newer cars.',
    category: 'coverage',
  },
  {
    id: 'sr22',
    href: '/coverage/sr22',
    title: 'SR-22 Insurance Filing',
    anchorText: 'Oklahoma SR-22 Car Insurance',
    shortDescription: 'Fast electronic SR-22 certificates filed with Service Oklahoma.',
    category: 'coverage',
  },
  {
    id: 'uninsured-motorist',
    href: '/coverage/uninsured-motorist',
    title: 'Uninsured Motorist (UM/UIM)',
    anchorText: 'Uninsured Motorist Coverage in Oklahoma',
    shortDescription: 'Protect yourself and passengers from uninsured or hit-and-run drivers.',
    category: 'coverage',
  },
  {
    id: 'non-owner',
    href: '/coverage/non-owner',
    title: 'Non-Owner Car Insurance',
    anchorText: 'Non-Owner Auto Insurance Oklahoma',
    shortDescription: 'Affordable liability and SR-22 policies for drivers who do not own a car.',
    category: 'coverage',
  },
  {
    id: 'high-risk-dui',
    href: '/coverage/high-risk-dui',
    title: 'High-Risk & DUI Auto Insurance',
    anchorText: 'High-Risk & DUI Car Insurance in Tulsa',
    shortDescription: 'Oklahoma coverage options after a DUI, violations, bad credit, or policy lapse.',
    category: 'coverage',
  },
  {
    id: 'young-drivers',
    href: '/coverage/young-drivers',
    title: 'Teen & Young Driver Insurance',
    anchorText: 'Teen & Student Car Insurance in Tulsa',
    shortDescription: 'Good student, driver’s ed, and telematics savings for ages 16–24 in Oklahoma.',
    category: 'coverage',
  },
  {
    id: 'carriers',
    href: '/carriers',
    title: 'Compare 10 Oklahoma Carriers',
    anchorText: 'Compare 10 Tulsa Auto Insurance Carriers',
    shortDescription: 'Filterable side-by-side matrix comparing all 10 carriers represented by our agency.',
    category: 'carrier',
  },
  {
    id: 'tulsa-data',
    href: '/tulsa-car-insurance-data',
    title: '2026 Tulsa Insurance Data Hub',
    anchorText: '2026 Tulsa & Oklahoma Car Insurance Data',
    shortDescription: 'ZIP code risk factors, statutory penalties, weather exposure, and commuter corridor stats.',
    category: 'guide',
  },
  {
    id: 'oklahoma-guide',
    href: '/oklahoma-car-insurance-guide',
    title: 'Oklahoma Car Insurance Guide',
    anchorText: 'Complete Oklahoma Car Insurance Guide',
    shortDescription: 'Oklahoma 25/50/25 laws, UVED enforcement, discounts, and rate factors.',
    category: 'guide',
  },
  {
    id: 'progressive',
    href: '/progressive-car-insurance',
    title: 'Progressive Car Insurance',
    anchorText: 'Compare Progressive Car Insurance in Tulsa',
    shortDescription: 'Compare Progressive side by side with 9 other Oklahoma carriers.',
    category: 'carrier',
  },
  {
    id: 'home-insurance',
    href: '/home-insurance',
    title: 'Tulsa Home & Auto Bundle',
    anchorText: 'Home Insurance in Tulsa (Bundle & Save)',
    shortDescription: 'Protect your Oklahoma home against hail and wind while unlocking bundle discounts.',
    category: 'coverage',
  },
  {
    id: 'estimate',
    href: '/estimate',
    title: 'Rate Estimator Calculator',
    anchorText: 'Oklahoma Car Insurance Rate Estimator',
    shortDescription: 'Preview ballpark monthly premiums for liability or full coverage in minutes.',
    category: 'tool',
  },
  {
    id: 'tools-hub',
    href: '/tools',
    title: 'Oklahoma Insurance Tools Hub',
    anchorText: 'Interactive Oklahoma Insurance Calculators',
    shortDescription: 'Explore our coverage estimator, Oklahoma coverage calculator, and SR-22 timeline tool.',
    category: 'tool',
  },
  {
    id: 'coverage-calculator',
    href: '/tools/oklahoma-coverage-calculator',
    title: 'Oklahoma Coverage Calculator',
    anchorText: 'Oklahoma Coverage & Rate Calculator',
    shortDescription: 'Estimate 25/50/25 liability vs. full coverage costs by Tulsa ZIP, age, and driving record.',
    category: 'tool',
  },
  {
    id: 'sr22-calculator',
    href: '/tools/sr22-timeline-calculator',
    title: 'SR-22 Timeline Calculator',
    anchorText: 'Oklahoma SR-22 Filing Timeline Calculator',
    shortDescription: 'Project your 3-year Service Oklahoma SR-22 end date, filing fees, and compliance checklist.',
    category: 'tool',
  },
  {
    id: 'faq',
    href: '/faq',
    title: 'Oklahoma Auto Insurance FAQ',
    anchorText: 'Oklahoma Car Insurance FAQ',
    shortDescription: 'Answers to the top 30+ Tulsa & Oklahoma car insurance questions.',
    category: 'guide',
  },
  {
    id: 'contact',
    href: '/contact',
    title: 'Contact & Carrier Directory',
    anchorText: 'Agency Contact & Oklahoma Carrier Phone Directory',
    shortDescription: 'Reach our Tulsa office or look up 24/7 Oklahoma auto carrier claims numbers.',
    category: 'tool',
  },
];

export const TOPIC_CLUSTERS: Record<TopicClusterId, TopicCluster> = {
  'oklahoma-laws': {
    id: 'oklahoma-laws',
    label: 'Oklahoma Laws & Minimums',
    pillarHref: '/oklahoma-car-insurance-guide',
    pillarLabel: 'Oklahoma Car Insurance Guide (25/50/25)',
    secondaryHref: '/coverage/liability',
    secondaryLabel: 'Oklahoma Liability Car Insurance',
    keywords: ['minimum', '25/50/25', 'law', 'requirement', 'uved', 'uninsured', 'penalty', 'enforcement', 'state', 'at-fault', 'oklahoma-auto-insurance-guide', 'guide-to-auto-insurance'],
  },
  'cheap-rates': {
    id: 'cheap-rates',
    label: 'Cheap Rates & Discounts',
    pillarHref: '/cheap-car-insurance-oklahoma',
    pillarLabel: 'Cheapest Car Insurance in Oklahoma',
    secondaryHref: '/estimate',
    secondaryLabel: 'Oklahoma Car Insurance Rate Estimator',
    keywords: ['cheap', 'cheaper', 'cheapest', 'save', 'saving', 'discount', 'affordable', 'low-income', 'no-deposit', 'down-payment', 'budget', 'bundle', 'calculate', 'premium', 'cost', 'credit'],
  },
  'full-coverage-weather': {
    id: 'full-coverage-weather',
    label: 'Full Coverage, Claims & Storms',
    pillarHref: '/coverage/full-coverage',
    pillarLabel: 'Full Coverage Car Insurance in Tulsa',
    secondaryHref: '/coverage/uninsured-motorist',
    secondaryLabel: 'Uninsured Motorist Coverage in Oklahoma',
    keywords: ['full-coverage', 'comprehensive', 'collision', 'storm', 'weather', 'hail', 'claim', 'accident', 'totaled', 'properly-insured', 'types-of-car-insurance', 'basics', 'premium-vs-standard'],
  },
  'high-risk-teens': {
    id: 'high-risk-teens',
    label: 'SR-22, High-Risk & Teen Drivers',
    pillarHref: '/coverage/sr22',
    pillarLabel: 'Oklahoma SR-22 Car Insurance',
    secondaryHref: '/coverage/non-owner',
    secondaryLabel: 'Non-Owner Car Insurance Oklahoma',
    keywords: ['sr22', 'sr-22', 'dui', 'high-risk', 'teen', 'young', 'new-driver', 'student', 'non-owner', 'child', 'babies', 'age', 'violation', 'ticket'],
  },
  'carriers-quotes': {
    id: 'carriers-quotes',
    label: 'Carriers & Online Quotes',
    pillarHref: '/progressive-car-insurance',
    pillarLabel: 'Compare Progressive & 10 Oklahoma Carriers',
    secondaryHref: '/quote',
    secondaryLabel: 'Get a Free Online Quote',
    keywords: ['progressive', 'geico', 'equity', 'carrier', 'online', 'same-day', 'compare', 'quote', 'buying', 'mistakes', 'cuic', 'casualty'],
  },
  'tulsa-local': {
    id: 'tulsa-local',
    label: 'Tulsa & Oklahoma City Local Guides',
    pillarHref: '/cheap-car-insurance-near-me',
    pillarLabel: 'Cheap Car Insurance Near Me',
    secondaryHref: '/car-insurance-oklahoma-city',
    secondaryLabel: 'Oklahoma City Car Insurance',
    keywords: ['tulsa', 'oklahoma-city', 'okc', 'broken-arrow', 'owasso', 'bixby', 'jenks', 'sand-springs', 'sapulpa', 'seguros', 'major-cities', 'cars-and-trucks', 'reliable-cars', 'life-events'],
  },
};

export interface ClusterablePost {
  id: number;
  slug: string;
  title: string;
  date?: string;
}

/**
 * Deterministically classify a blog post into one of 6 topical clusters
 * based on its slug and title so every post links cleanly to its pillar & siblings.
 */
export function classifyPostCluster(post: Pick<ClusterablePost, 'slug' | 'title'>): TopicClusterId {
  const haystack = `${post.slug} ${post.title}`.toLowerCase();
  let bestCluster: TopicClusterId = 'tulsa-local';
  let bestScore = 0;

  for (const cluster of Object.values(TOPIC_CLUSTERS)) {
    let score = 0;
    for (const kw of cluster.keywords) {
      if (haystack.includes(kw)) {
        score += kw.length > 5 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCluster = cluster.id;
    }
  }

  return bestCluster;
}

/**
 * Return the primary & secondary pillar URLs for a given post.
 */
export function getPillarForPost(post: Pick<ClusterablePost, 'slug' | 'title'>): TopicCluster {
  return TOPIC_CLUSTERS[classifyPostCluster(post)];
}

/**
 * Deterministic circular ring + cross-cluster related post selector.
 * Guarantees ZERO orphan posts: every published post inside a cluster receives
 * inbound links from its immediate ring neighbors, plus cross-cluster bridges.
 */
export function getClusterRelatedPosts<T extends ClusterablePost>(
  currentPost: T,
  allPublishedPosts: T[],
  limit: number = 4
): T[] {
  const currentCluster = classifyPostCluster(currentPost);
  const sameCluster = allPublishedPosts
    .filter((p) => classifyPostCluster(p) === currentCluster)
    .sort((a, b) => a.slug.localeCompare(b.slug));

  const selected: T[] = [];
  const seen = new Set<string>([currentPost.slug]);

  if (sameCluster.length > 1) {
    const idx = sameCluster.findIndex((p) => p.slug === currentPost.slug);
    const base = idx >= 0 ? idx : 0;
    // Pick next 2 and previous 1 in the ring so every post has guaranteed symmetric inlinks
    const offsets = [1, 2, sameCluster.length - 1, 3];
    for (const off of offsets) {
      if (selected.length >= limit) break;
      const candidate = sameCluster[(base + off) % sameCluster.length];
      if (candidate && !seen.has(candidate.slug)) {
        seen.add(candidate.slug);
        selected.push(candidate);
      }
    }
  }

  // Fill any remaining slots deterministically from neighboring posts across the full sorted list
  if (selected.length < limit) {
    const sortedAll = [...allPublishedPosts].sort((a, b) => a.slug.localeCompare(b.slug));
    const idxAll = sortedAll.findIndex((p) => p.slug === currentPost.slug);
    const baseAll = idxAll >= 0 ? idxAll : 0;
    for (let step = 1; step < sortedAll.length && selected.length < limit; step++) {
      const candidate = sortedAll[(baseAll + step) % sortedAll.length];
      if (candidate && !seen.has(candidate.slug)) {
        seen.add(candidate.slug);
        selected.push(candidate);
      }
    }
  }

  return selected.slice(0, limit);
}
