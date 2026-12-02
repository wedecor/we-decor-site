import { workForArea, workUrl } from '@/app/(site)/_data/work-images';
import { CAR_START_INR, GARLAND_START_INR } from '@/lib/content/pricing-tiers';
import {
  isNorthBlrSlug,
  NORTH_BLR_SLUGS,
  type NorthBlrSlug,
} from '@/lib/local-seo/north-blr-slugs';

export { isNorthBlrSlug, NORTH_BLR_SLUGS, type NorthBlrSlug };

/**
 * Only halls/banquets explicitly confirmed to allow outside decorators.
 * Keep empty until verified; never add shaadi mahals without confirmation.
 */
export const VENUE_ALLOWLIST: readonly string[] = [];

export interface AreaPhoto {
  file: string;
  src: string;
  alt: string;
  area: NorthBlrSlug;
  eventType: string;
  caption: string;
  venue?: string;
}

/**
 * Derived directly from verified areaSlug entries in app/(site)/_data/work-images.ts
 * so area galleries can never drift or claim unverified neighbourhoods.
 */
export const AREA_PHOTOS: readonly AreaPhoto[] = NORTH_BLR_SLUGS.flatMap((slug) =>
  workForArea(slug).map((item) => ({
    file: item.file,
    src: workUrl(item),
    alt: item.alt,
    area: slug,
    eventType: item.occasion,
    caption: item.alt,
  }))
);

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

export const GARLAND_MIN_ORDER_INR = GARLAND_START_INR; // ₹1,500 minimum order, mix any items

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
  { item: 'Chonda', price: GARLAND_START_INR, unit: 'starting (min. order)', sameDay: false },
  { item: 'Gajre', price: GARLAND_START_INR, unit: 'starting (min. order)', sameDay: false },
  { item: 'Kaleere', price: GARLAND_START_INR, unit: 'starting (min. order)', sameDay: false },
  {
    item: 'Floral Bangles',
    price: GARLAND_START_INR,
    unit: 'starting (min. order)',
    sameDay: false,
  },
  { item: 'Car Bouquet', price: CAR_START_INR, unit: 'starting', sameDay: false },
];

export interface CancellationPolicy {
  advancePercent: number;
  refundRules: readonly string[];
  noticeDays?: number;
}

export const CANCELLATION_POLICY: CancellationPolicy | null = {
  advancePercent: 10,
  refundRules: [
    '10% nominal advance to confirm your booking date (non-refundable).',
    '40% payable one day before the event.',
    'Remaining 50% balance payable after setup completion.',
    'Rescheduling is available only for genuine reasons.',
  ],
};
