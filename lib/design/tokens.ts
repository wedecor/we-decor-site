/**
 * Ivory / charcoal / gold editorial system.
 * `ivory` is the charcoal ink. The name stayed because `text-lux-ivory` is
 * the primary text colour across the site; the page ground is `bg`.
 */
export const LUX = {
  bg: '#FBF7EF',
  surface: '#FFFFFF',
  elevated: '#F4EFE4',
  mutedSurface: '#FFFFFF',
  /**
   * Deep gold for small text. The board's #8A6A2F is 4.7:1 on #FBF7EF and
   * 4.38:1 on the warm band #F4EFE4, so the ink is one step darker.
   */
  gold: '#81632C',
  goldDeep: '#6E5424',
  /** Same text gold. The old cream value disappeared on ivory. */
  goldSoft: '#81632C',
  /** Frames, rules, and hairlines only. */
  goldBright: '#E4B652',
  ivory: '#23262B',
  champagne: '#F4EFE4',
  text: '#23262B',
  /** Board slate is #6C7175 (4.6:1 on ivory, 4.3:1 on #F4EFE4). */
  textSecondary: '#666A6E',
  textMuted: '#666A6E',
  border: 'rgba(228, 182, 82, 0.45)',
  divider: 'rgba(35, 38, 43, 0.10)',
  overlay: 'rgba(35, 38, 43, 0.42)',
  cardBg: '#FFFFFF',
  /** Enquiry-form field fill. Flat white, one hairline, no gradient. */
  inputBg: '#FFFFFF',
} as const;

export const BRAND = {
  name: 'WE DECOR',
  tagline: 'Bringing Dreams to Life',
  taglineDisplay: 'BRINGING DREAMS TO LIFE',
  monogram: 'WD',
  city: 'Bengaluru',
  /** Positioning line from the brand kit — sits under the wordmark in the lockups. */
  descriptor: 'EVENTS · DECOR · CELEBRATIONS',
} as const;
