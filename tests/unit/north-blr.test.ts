import { describe, expect, it } from 'vitest';
import {
  AREA_PHOTOS,
  GARLAND_PRICES,
  NORTH_BLR_SLUGS,
  VENUE_ALLOWLIST,
} from '@/lib/local-seo/north-blr';

describe('north-blr data model', () => {
  it('only uses venues present in VENUE_ALLOWLIST', () => {
    for (const photo of AREA_PHOTOS) {
      if (photo.venue !== undefined) {
        expect(VENUE_ALLOWLIST).toContain(photo.venue);
      }
    }
  });

  it('never mentions shaadi mahal or shadi mahal in captions or alt text', () => {
    const banned = /shaa?di\s*mahal/i;
    for (const photo of AREA_PHOTOS) {
      expect(photo.caption).not.toMatch(banned);
      expect(photo.alt).not.toMatch(banned);
    }
  });

  it('never assigns the same photo src to multiple areas', () => {
    const seenSrc = new Set<string>();
    for (const photo of AREA_PHOTOS) {
      expect(seenSrc.has(photo.src)).toBe(false);
      seenSrc.add(photo.src);
    }
  });

  it('provides at least 3 photos for each of the 7 north Bangalore areas', () => {
    for (const slug of NORTH_BLR_SLUGS) {
      const count = AREA_PHOTOS.filter((p) => p.area === slug).length;
      expect(count).toBeGreaterThanOrEqual(3);
    }
  });

  it('includes all 8 specialist garland & bouquet items', () => {
    expect(GARLAND_PRICES).toHaveLength(8);
  });
});
