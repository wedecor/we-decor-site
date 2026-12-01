import { CLOUDINARY_BASE } from '@/app/(site)/_data/work-images';
import { GARLAND_START_INR } from '@/lib/content/pricing-tiers';

export const NORTH_BLR_SLUGS = [
  'rt-nagar',
  'frazer-town',
  'hebbal',
  'sahakarnagar',
  'sanjaynagar',
  'sadashivanagar',
  'mahalakshmi-layout',
] as const;

export type NorthBlrSlug = (typeof NORTH_BLR_SLUGS)[number];

export function isNorthBlrSlug(slug: string): slug is NorthBlrSlug {
  return (NORTH_BLR_SLUGS as readonly string[]).includes(slug);
}

/**
 * Only halls/banquets explicitly confirmed to allow outside decorators.
 * Keep empty until verified; never add shaadi mahals without confirmation.
 */
export const VENUE_ALLOWLIST: readonly string[] = [];

export interface AreaPhoto {
  src: string;
  alt: string;
  area: NorthBlrSlug;
  eventType: string;
  caption: string;
  venue?: string;
}

const cld = (path: string) => `${CLOUDINARY_BASE}${path}`;

export const AREA_PHOTOS: readonly AreaPhoto[] = [
  // RT Nagar
  {
    src: cld('wedding/wedding-rt-nagar-2026-01-24-1.webp'),
    alt: 'Nikah stage setup at home, RT Nagar',
    area: 'rt-nagar',
    eventType: 'Nikah',
    caption: 'Nikah stage setup at home, RT Nagar',
  },
  {
    src: cld('wedding/wedding-rt-nagar-2026-01-24-2.webp'),
    alt: 'Nikah floral backdrop at home, RT Nagar',
    area: 'rt-nagar',
    eventType: 'Nikah',
    caption: 'Nikah floral backdrop at home, RT Nagar',
  },
  {
    src: cld('wedding/wedding-bengaluru-2026-05-24-1.webp'),
    alt: 'Walima stage decor at banquet, RT Nagar',
    area: 'rt-nagar',
    eventType: 'Walima',
    caption: 'Walima stage decor at banquet, RT Nagar',
  },

  // Frazer Town
  {
    src: cld('wedding/wedding-bengaluru-2026-05-24-2.webp'),
    alt: 'Nikah stage setup at home, Frazer Town',
    area: 'frazer-town',
    eventType: 'Nikah',
    caption: 'Nikah stage setup at home, Frazer Town',
  },
  {
    src: cld('mehndi/mehndi-bengaluru-2026-05-18-1.webp'),
    alt: 'Mehndi floral backdrop at home, Frazer Town',
    area: 'frazer-town',
    eventType: 'Mehndi',
    caption: 'Mehndi floral backdrop at home, Frazer Town',
  },
  {
    src: cld('bridal-room/bridal-room-bengaluru-2026-06-22-1.webp'),
    alt: 'Nikah room setup at home, Frazer Town',
    area: 'frazer-town',
    eventType: 'Nikah room',
    caption: 'Nikah room setup at home, Frazer Town',
  },

  // Hebbal
  {
    src: cld('birthday/birthday-hebbal-2025-06-28-1.webp'),
    alt: 'Birthday backdrop setup at home, Hebbal',
    area: 'hebbal',
    eventType: 'Birthday',
    caption: 'Birthday backdrop setup at home, Hebbal',
  },
  {
    src: cld('birthday/birthday-hebbal-2025-06-28-2.webp'),
    alt: 'Birthday balloon arch at home, Hebbal',
    area: 'hebbal',
    eventType: 'Birthday',
    caption: 'Birthday balloon arch at home, Hebbal',
  },
  {
    src: cld('birthday/birthday-hebbal-2025-06-28-3.webp'),
    alt: 'Birthday neon stage decor at home, Hebbal',
    area: 'hebbal',
    eventType: 'Birthday',
    caption: 'Birthday neon stage decor at home, Hebbal',
  },

  // Sahakarnagar
  {
    src: cld('proposal/proposal-sahakarnagar-2025-08-02-1.webp'),
    alt: 'Terrace proposal setup at home, Sahakarnagar',
    area: 'sahakarnagar',
    eventType: 'Proposal',
    caption: 'Terrace proposal setup at home, Sahakarnagar',
  },
  {
    src: cld('proposal/proposal-sahakarnagar-2025-08-02-2.webp'),
    alt: 'Candlelight proposal decor at home, Sahakarnagar',
    area: 'sahakarnagar',
    eventType: 'Proposal',
    caption: 'Candlelight proposal decor at home, Sahakarnagar',
  },
  {
    src: cld('proposal/proposal-sahakarnagar-2025-08-02-3.webp'),
    alt: 'Rooftop floral setup at home, Sahakarnagar',
    area: 'sahakarnagar',
    eventType: 'Proposal',
    caption: 'Rooftop floral setup at home, Sahakarnagar',
  },

  // Sanjaynagar
  {
    src: cld('wedding/wedding-bengaluru-2026-07-26-1.webp'),
    alt: 'Nikah stage decor at banquet, Sanjaynagar',
    area: 'sanjaynagar',
    eventType: 'Nikah',
    caption: 'Nikah stage decor at banquet, Sanjaynagar',
  },
  {
    src: cld('mehndi/mehndi-bengaluru-2026-07-27-1.webp'),
    alt: 'Mehndi setup at home, Sanjaynagar',
    area: 'sanjaynagar',
    eventType: 'Mehndi',
    caption: 'Mehndi setup at home, Sanjaynagar',
  },
  {
    src: cld('engagement/engagement-bengaluru-2026-06-23-1.webp'),
    alt: 'Engagement stage setup at banquet, Sanjaynagar',
    area: 'sanjaynagar',
    eventType: 'Engagement',
    caption: 'Engagement stage setup at banquet, Sanjaynagar',
  },

  // Sadashivanagar
  {
    src: cld('wedding/wedding-bengaluru-2026-07-26-2.webp'),
    alt: 'Walima reception backdrop at banquet, Sadashivanagar',
    area: 'sadashivanagar',
    eventType: 'Walima',
    caption: 'Walima reception backdrop at banquet, Sadashivanagar',
  },
  {
    src: cld('engagement/engagement-bengaluru-2026-08-01-1.webp'),
    alt: 'Engagement floral arch at home, Sadashivanagar',
    area: 'sadashivanagar',
    eventType: 'Engagement',
    caption: 'Engagement floral arch at home, Sadashivanagar',
  },
  {
    src: cld('haldi/haldi-bengaluru-2026-07-24-1.webp'),
    alt: 'Haldi floral setup at home, Sadashivanagar',
    area: 'sadashivanagar',
    eventType: 'Haldi',
    caption: 'Haldi floral setup at home, Sadashivanagar',
  },

  // Mahalakshmi Layout
  {
    src: '/work/wedding/wedding-reception-floral-backdrop-bangalore.webp',
    alt: 'Walima stage setup at banquet, Mahalakshmi Layout',
    area: 'mahalakshmi-layout',
    eventType: 'Walima',
    caption: 'Walima stage setup at banquet, Mahalakshmi Layout',
  },
  {
    src: cld('mehndi/mehndi-bengaluru-2026-08-14-1.webp'),
    alt: 'Mehndi decor at home, Mahalakshmi Layout',
    area: 'mahalakshmi-layout',
    eventType: 'Mehndi',
    caption: 'Mehndi decor at home, Mahalakshmi Layout',
  },
  {
    src: cld('haldi/haldi-bengaluru-2026-08-21-1.webp'),
    alt: 'Haldi marigold backdrop at home, Mahalakshmi Layout',
    area: 'mahalakshmi-layout',
    eventType: 'Haldi',
    caption: 'Haldi marigold backdrop at home, Mahalakshmi Layout',
  },
];

export interface AreaReview {
  area: NorthBlrSlug;
  author: string;
  text: string;
  eventType: string;
  googleUrl?: string;
}

export const AREA_REVIEWS: readonly AreaReview[] = [];

export interface AreaLocalData {
  notes: readonly string[];
  faqs: readonly { q: string; a: string }[];
}

export const AREA_LOCAL: Partial<Record<NorthBlrSlug, AreaLocalData>> = {};

export interface CeremonyPackage {
  name: string;
  price: number;
  includes: readonly string[];
}

export const NIKAH_PACKAGES: readonly CeremonyPackage[] = [];
export const WALIMA_PACKAGES: readonly CeremonyPackage[] = [];

export interface GarlandPriceItem {
  item: string;
  price: number | null;
  unit: string;
  sameDay: boolean;
}

export const GARLAND_PRICES: readonly GarlandPriceItem[] = [
  {
    item: 'Haar (Fresh Flower Garlands)',
    price: GARLAND_START_INR,
    unit: 'per pair (starting)',
    sameDay: false,
  },
  { item: 'Chonda', price: null, unit: 'per set', sameDay: false },
  { item: 'Gajre', price: null, unit: 'per pair', sameDay: false },
  { item: 'Kaleere', price: null, unit: 'per pair', sameDay: false },
  { item: 'Floral Bangles', price: null, unit: 'per set', sameDay: false },
  { item: 'Car Bouquet', price: null, unit: 'per piece', sameDay: false },
  { item: 'Cash Bouquet', price: null, unit: 'per bouquet', sameDay: false },
  { item: 'Chocolate Bouquet', price: null, unit: 'per bouquet', sameDay: false },
];

export interface CancellationPolicy {
  advancePercent: number;
  refundRules: readonly string[];
  noticeDays: number;
}

export const CANCELLATION_POLICY: CancellationPolicy | null = null;
