import { NAP } from '@/lib/local-seo/constants';

/**
 * Single source of truth for owner-confirmed business facts (2 Dec 2026).
 *
 * Claims we must NOT make:
 * - HALDI_FLOOR_PROTECTION = false (do not claim floor protection / drop-cloths / turmeric splash protection)
 * - ZERO_WALL_DAMAGE = false (do not claim zero wall damage / damage-free / apartment-safe / nail-free)
 * - DECORATE_IN_MOSQUES = false (do not claim decorating inside mosques / masjids)
 * - NAME_HALLS = false (do not name specific halls, shaadi mahals, kalyana mantapas, or hotels)
 */
export const SERVICE_AREA = 'all of Bangalore';
export const FREE_SITE_VISIT = 'free site visit anywhere in Bangalore';
export const CAR_DECOR_METHOD = 'decorated using paint-safe tape';
export const PARDA = 'parda / separate seating for men and women, included in nikah setups';
export const VENUE_PHRASE = 'homes, apartments and banquet halls across all of Bangalore';

function formatFoundingMonthYear(foundingDate: string): string {
  const [year, month] = foundingDate.split('-');
  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const monthIdx = Number(month) - 1;
  const monthName = monthNames[monthIdx] ?? '';
  return monthName && year ? `${monthName} ${year}` : foundingDate;
}

export const FOUNDED_DATE_TEXT = formatFoundingMonthYear(NAP.foundingDate);
export const FOUNDED_LABEL = `In business since ${FOUNDED_DATE_TEXT}`;
/** Owner-confirmed (3 Dec 2026). */
export const EVENTS_DECORATED = '500+';
