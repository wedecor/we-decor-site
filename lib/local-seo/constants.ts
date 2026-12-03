import { SITE_URL, SITE_EMAIL } from '@/lib/site';
import { CONTACT } from '@/lib/contact';
import { absoluteUrl } from '@/lib/metadata';
import { LOGO_SRC, HERO_BANNER_SRC } from '@/lib/images';

/** Stable @id anchors for JSON-LD graph linking */
export const SCHEMA_IDS = {
  /** Single business entity. LocalBusiness is an Organization subtype. */
  localBusiness: `${SITE_URL}/#localbusiness`,
  /** Alias of localBusiness — no separate parent company exists. */
  organization: `${SITE_URL}/#localbusiness`,
  website: `${SITE_URL}/#website`,
  serviceCatalog: `${SITE_URL}/#service-catalog`,
} as const;

/** NAP — keep identical across site, schema, and Google Business Profile */
export const NAP = {
  name: 'We Decor Events',
  alternateName: ['We Decor', 'We Decor - Event Planner & Decorator in Bangalore'],
  description:
    'Event decorators in Bengaluru for nikah, walima, mehndi, haldi, weddings, birthdays and home functions, plus fresh garlands and gajre. Studio in Basavanagudi; serving all of Bangalore with free site visits.',
  url: SITE_URL,
  email: SITE_EMAIL,
  telephone: CONTACT.PRIMARY_NUMBER,
  telephoneDisplay: CONTACT.displayNumbers[0],
  secondaryTelephone: CONTACT.SECONDARY_NUMBER,
  streetAddress: 'Royal Manor, Ranoji Rao Road, Basavanagudi',
  addressLocality: 'Bengaluru',
  addressRegion: 'Karnataka',
  postalCode: '560004',
  addressCountry: 'IN',
  logo: absoluteUrl(LOGO_SRC),
  image: absoluteUrl(HERO_BANNER_SRC),
  /** ISO 8601 year-month (GBP: opened June 2022). */
  foundingDate: '2022-06',
} as const;

export const GEO = {
  city: 'Bengaluru',
  cityAlternate: 'Bangalore',
  region: 'Karnataka',
  regionCode: 'IN-KA',
  country: 'IN',
  countryName: 'India',
  // GBP pin for Royal Manor, Ranoji Rao Road, Basavanagudi — do not edit without checking the live Google Business Profile.
  latitude: 12.941671,
  longitude: 77.578531,
} as const;

/** Verified Google Business Profile Place ID for We Decor Events (Basavanagudi, Bengaluru). */
export const DEFAULT_GOOGLE_PLACE_ID = 'ChIJCac5p8MVrjsRge3h_FhBR70';

/** Canonical social & entity URLs — align with live profiles */
export const SOCIAL_PROFILES = {
  instagram: 'https://www.instagram.com/wedecorbangalore/',
  threads: 'https://www.threads.com/@wedecorbangalore',
  facebook: 'https://www.facebook.com/people/We-Decor-Events/61592091312020/',
  youtube: 'https://www.youtube.com/@wedecor',
  pinterest: 'https://in.pinterest.com/wedecorevents/',
  linkedin: 'https://www.linkedin.com/company/wedecorevents/',
  justdial:
    'https://www.justdial.com/Bangalore/Wedecor-Events-Near-Rizwan-Masjid-Jp-Nagar/080PXX80-XX80-250506142813-D2D3_BZDET',
  wedeazzy: 'https://wedeazzy.com/vendor/we-decor-events-bangalore',
  instavendor: 'https://instavendor.in/vendor/wedecorbangalore',
  magicpin:
    'https://magicpin.in/Bangalore/Kanakapura/Other/We-Decor-Event-Planner-Decorator-In-Bangalore/store/185b927',
  servicescorpo: 'https://servicescorpo.com/ad/We-Decor/8250',
  indiaonline: 'https://www.indiaonline.in/bengaluru/business/we-decor-events-121535',
  eventsplace: 'https://eventsplace.in/vendors/we-decor-events',
  linktree: 'https://linktr.ee/wedecorevents',
  taplink: 'https://wedecorevents.taplink.bio/',
  bharathlisting:
    'https://bharathlisting.com/listing/karnataka/bangalore/event-planners/we-decor-events',
  addyp: 'https://addyp.com/listing/karnataka/bangalore/event-planners/we-decor-events',
  googleMaps: (placeId?: string) =>
    placeId ? `https://www.google.com/maps/place/?q=place_id:${placeId}` : undefined,
} as const;

export function getSameAsLinks(): string[] {
  const placeId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID?.trim() || DEFAULT_GOOGLE_PLACE_ID;
  const links: string[] = [
    SOCIAL_PROFILES.instagram,
    SOCIAL_PROFILES.threads,
    SOCIAL_PROFILES.facebook,
    SOCIAL_PROFILES.youtube,
    SOCIAL_PROFILES.pinterest,
    SOCIAL_PROFILES.linkedin,
    SOCIAL_PROFILES.justdial,
    SOCIAL_PROFILES.wedeazzy,
    SOCIAL_PROFILES.instavendor,
    SOCIAL_PROFILES.magicpin,
    SOCIAL_PROFILES.servicescorpo,
    SOCIAL_PROFILES.indiaonline,
    SOCIAL_PROFILES.eventsplace,
    SOCIAL_PROFILES.linktree,
    SOCIAL_PROFILES.taplink,
    SOCIAL_PROFILES.bharathlisting,
    SOCIAL_PROFILES.addyp,
  ];
  const maps = SOCIAL_PROFILES.googleMaps(placeId);
  if (maps) links.push(maps);
  return links;
}

/** Core decoration services for Service + Offer schema */
export const CORE_DECORATION_SERVICES = [
  {
    id: 'wedding-decoration',
    name: 'Wedding Decoration',
    serviceType: 'Wedding decoration',
    description:
      'Complete wedding and reception decor in Bengaluru — mandap, stage, floral, and venue styling.',
    path: '/services/wedding-setup',
  },
  {
    id: 'birthday-decoration',
    name: 'Birthday Decoration',
    serviceType: 'Birthday decoration',
    description:
      'Creative birthday party decoration at homes, apartments, and clubhouses across Bangalore.',
    path: '/services/birthday-decoration',
  },
  {
    id: 'balloon-decoration',
    name: 'Balloon Decoration',
    serviceType: 'Balloon decoration',
    description:
      'Balloon arches, backdrops, and themed balloon decor for celebrations in Bengaluru.',
    path: '/services/balloon-decoration',
  },
  {
    id: 'proposal-decoration',
    name: 'Proposal Decoration',
    serviceType: 'Proposal decoration',
    description: 'Romantic proposal and engagement setups with lights, florals, and custom themes.',
    path: '/services/proposal-decoration',
  },
  {
    id: 'haldi-decoration',
    name: 'Haldi Decoration',
    serviceType: 'Haldi decoration',
    description:
      'Traditional and contemporary haldi ceremony decor with marigold, yellow themes, and backdrops.',
    path: '/services/haldi-decoration',
  },
  {
    id: 'bridal-room-decoration',
    name: 'Bridal Room Decoration',
    serviceType: 'Bridal room decoration',
    description:
      'Elegant bridal room and pre-wedding room decor with flowers, drapes, and ambient lighting.',
    path: '/services/room-decoration',
  },
  {
    id: 'car-decoration',
    name: 'Car Decoration',
    serviceType: 'Car decoration',
    description:
      'Wedding car floral and ribbon decoration in Bangalore, decorated using paint-safe tape with vehicle-specific styling.',
    path: '/services/car-decoration',
  },
  {
    id: 'theme-decoration',
    name: 'Theme Decoration',
    serviceType: 'Theme party decoration',
    description:
      'Custom theme party and event decoration tailored to your venue and occasion in Bangalore.',
    // Catalog-only: no page owns #service-theme-decoration. Do not point path
    // at /services/decoration — that URL is the umbrella #service-decoration.
  },
] as const;

export const OPENING_HOURS = {
  dayOfWeek: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ] as const,
  // Schema.org convention for a 24-hour business (GBP: Open 24 hours).
  opens: '00:00',
  closes: '23:59',
  replyPromise: 'Reply within 1 hour, 9am–10pm',
  displayHome: `${GEO.city} · Reply within 1 hour, 9am–10pm`,
  displayFooter: `${GEO.cityAlternate} · Reply within 1 hour, 9am–10pm`,
} as const;

export const REPLY_PROMISE = OPENING_HOURS.replyPromise;

/**
 * Google Business Profile aggregate rating for JSON-LD.
 * Verified 2026-12-03 via live Google Places API (rating / user_ratings_total).
 * Update both values together whenever GBP changes — do not invent or round.
 */
export const GOOGLE_RATING = 4.9;
/**
 * Keep in step with the live Google count — `/reviews` reads the real figure
 * from the Places API, so a stale constant makes the meta descriptions and
 * the AggregateRating schema disagree with the page they sit on. It drifted
 * to 76 while the profile was at 81.
 */
export const GOOGLE_REVIEW_COUNT = 83;
