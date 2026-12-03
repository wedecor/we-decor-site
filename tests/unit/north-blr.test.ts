import { describe, expect, it } from 'vitest';
import { workForArea } from '@/app/(site)/_data/work-images';
import { AREA_PHOTOS, GARLAND_PRICES, VENUE_ALLOWLIST } from '@/lib/local-seo/north-blr';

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

  it('matches every AREA_PHOTOS entry to a work-images entry with the same file and areaSlug', () => {
    expect(AREA_PHOTOS.length).toBeGreaterThan(0);
    for (const photo of AREA_PHOTOS) {
      const workEntries = workForArea(photo.area);
      const match = workEntries.find((w) => w.file === photo.file && w.areaSlug === photo.area);
      expect(match).toBeDefined();
    }
  });

  it('never assigns the same photo src to multiple areas', () => {
    const seenSrc = new Set<string>();
    for (const photo of AREA_PHOTOS) {
      expect(seenSrc.has(photo.src)).toBe(false);
      seenSrc.add(photo.src);
    }
  });

  it('includes all 6 specialist garland & bouquet items', () => {
    expect(GARLAND_PRICES).toHaveLength(6);
  });
});
