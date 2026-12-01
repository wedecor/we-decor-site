import { describe, expect, it } from 'vitest';
import cloudinaryLoader, {
  applyCloudinaryTransforms,
  cloudinaryQuality,
} from '@/lib/cloudinaryLoader';
import { SITE_PHOTO_CLOUDINARY } from '@/lib/site-photo-cloudinary';

describe('cloudinaryQuality', () => {
  it('stays at q_auto:good below 80 and steps up at 80', () => {
    expect(cloudinaryQuality(undefined)).toBe('q_auto:good');
    expect(cloudinaryQuality(70)).toBe('q_auto:good');
    expect(cloudinaryQuality(75)).toBe('q_auto:good');
    expect(cloudinaryQuality(79)).toBe('q_auto:good');
    expect(cloudinaryQuality(80)).toBe('q_auto:best');
    expect(cloudinaryQuality(90)).toBe('q_auto:best');
  });
});

describe('applyCloudinaryTransforms', () => {
  it('replaces an existing transform and keeps the public id', () => {
    const src =
      'https://res.cloudinary.com/dux3m2saz/image/upload/f_auto,q_auto/we-decor/web-set/birthday/cake.webp';
    expect(applyCloudinaryTransforms(src, 640, 75)).toBe(
      'https://res.cloudinary.com/dux3m2saz/image/upload/f_auto,q_auto:good,c_limit,w_640/we-decor/web-set/birthday/cake.webp'
    );
  });

  it('does not stack widths when a transform is already present', () => {
    const src =
      'https://res.cloudinary.com/dux3m2saz/image/upload/w_800,c_limit/we-decor/web-set/haldi/marigold.webp';
    const out = applyCloudinaryTransforms(src, 1200, 70);
    expect(out).toContain('/f_auto,q_auto:good,c_limit,w_1200/');
    expect(out).not.toContain('w_800');
  });

  it('keeps a version segment', () => {
    const src =
      'https://res.cloudinary.com/dux3m2saz/image/upload/v1753045457/we-decor/engagement/arch.webp';
    expect(applyCloudinaryTransforms(src, 800, 80)).toBe(
      'https://res.cloudinary.com/dux3m2saz/image/upload/f_auto,q_auto:best,c_limit,w_800/v1753045457/we-decor/engagement/arch.webp'
    );
  });

  it('leaves local files and other hosts alone', () => {
    expect(applyCloudinaryTransforms('/brand/logo-gold-navbar.png', 384, 75)).toBe(
      '/brand/logo-gold-navbar.png'
    );
    expect(applyCloudinaryTransforms('https://example.com/photo.webp', 800, 75)).toBe(
      'https://example.com/photo.webp'
    );
  });
});

describe('cloudinaryLoader', () => {
  it('passes non-Cloudinary src through with no query string', () => {
    expect(cloudinaryLoader({ src: '/work/car/wedding-car.webp', width: 640, quality: 70 })).toBe(
      '/work/car/wedding-car.webp'
    );
  });

  it('maps an uploaded public path when the manifest has one', () => {
    const [local, remote] = Object.entries(SITE_PHOTO_CLOUDINARY)[0] ?? [];
    if (!local || !remote) return;
    const out = cloudinaryLoader({ src: local, width: 1080, quality: 75 });
    expect(out.startsWith('https://res.cloudinary.com/')).toBe(true);
    expect(out).toContain('f_auto,q_auto:good,c_limit,w_1080');
    expect(out).not.toContain('/_next/image');
  });
});
