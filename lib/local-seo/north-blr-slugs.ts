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
