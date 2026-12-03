/**
 * Verbatim customer reviews captured from We Decor's live Google Business Profile
 * on 3 Dec 2026. Used both as a fallback when Places API is unreachable and for
 * service-matched social proof near booking CTAs. Never invent or alter quotes.
 */
export interface VerifiedGoogleReview {
  author: string;
  rating: number;
  text: string;
  dateLabel: string;
  services: readonly string[];
}

export const VERIFIED_GOOGLE_REVIEWS: readonly VerifiedGoogleReview[] = [
  {
    author: 'Nitya Saini',
    rating: 5,
    text: 'Exceptional service by We Decor! The best team of event decor I’ve ever seen. Extremely professional, calm, supportive and understanding. We had a last minute event and the level of decor they did was incredible. I got so many great compliments for their work! 10/10 recommended! 💯',
    dateLabel: 'Google review',
    services: [
      'wedding-setup',
      'nikah-decoration',
      'valima-decoration',
      'reception-decoration',
      'engagement-decoration',
    ],
  },
  {
    author: 'guru dev',
    rating: 5,
    text: 'They exceptionally understand pur requirements, very happy for all the decor they did for my Haldi, wedding and for my car...',
    dateLabel: 'Google review',
    services: ['haldi-decoration', 'wedding-setup', 'car-decoration'],
  },
  {
    author: 'Zaiba Fathima',
    rating: 5,
    text: 'Got my sisters haldi decor done at home I loveeeddddd it came out beautiful thank u we decor ❤️❤️',
    dateLabel: 'Google review',
    services: ['haldi-decoration', 'home-decoration'],
  },
  {
    author: 'A.P. MITHUN',
    rating: 5,
    text: 'Affordable and beautiful decor by Zakir and team highly recommended for all the events. Thanks you so much Zakir sir.',
    dateLabel: 'Google review',
    services: [
      'nikah-decoration',
      'valima-decoration',
      'birthday-decoration',
      'baat-pakki-decoration',
      'flower-garlands-bouquets',
    ],
  },
  {
    author: 'Misba Fathima',
    rating: 5,
    text: 'Bestest decor ever❤️',
    dateLabel: 'Google review',
    services: ['room-decoration', 'bridal-entry-decoration'],
  },
];

const PRIORITY_REVIEW_SLUGS = new Set([
  'haldi-decoration',
  'nikah-decoration',
  'valima-decoration',
  'wedding-setup',
  'car-decoration',
  'birthday-decoration',
  'baat-pakki-decoration',
  'reception-decoration',
  'engagement-decoration',
  'flower-garlands-bouquets',
]);

/**
 * Returns 1–2 verified Google reviews matched to a priority service page.
 */
export function getReviewsForService(slug: string): readonly VerifiedGoogleReview[] {
  if (!PRIORITY_REVIEW_SLUGS.has(slug)) {
    return [];
  }
  const matched = VERIFIED_GOOGLE_REVIEWS.filter((r) => r.services.includes(slug));
  if (matched.length >= 2) {
    return matched.slice(0, 2);
  }
  const fallback = VERIFIED_GOOGLE_REVIEWS.filter(
    (r) => !matched.includes(r) && (r.author === 'Nitya Saini' || r.author === 'A.P. MITHUN')
  );
  return [...matched, ...fallback].slice(0, 2);
}
