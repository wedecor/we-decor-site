import { SITE_PHOTO_CLOUDINARY } from './site-photo-cloudinary';

const CLOUD_HOST = 'res.cloudinary.com';
const UPLOAD_MARKER = '/image/upload/';
const TRANSFORM_PARAM = /^[a-z]{1,3}_[A-Za-z0-9:]+$/;

export function cloudinaryQuality(quality?: number): 'q_auto:good' | 'q_auto:best' {
  if (typeof quality === 'number' && quality >= 80) return 'q_auto:best';
  return 'q_auto:good';
}

function isTransformSegment(segment: string): boolean {
  if (!segment || segment.includes('.')) return false;
  return segment.split(',').every((part) => TRANSFORM_PARAM.test(part));
}

/** Insert one Cloudinary transform. Non-Cloudinary URLs are returned unchanged. */
export function applyCloudinaryTransforms(src: string, width: number, quality?: number): string {
  const clean = src.split('#')[0]?.split('?')[0] ?? src;
  let url: URL;
  try {
    url = new URL(clean);
  } catch {
    return src;
  }
  if (url.hostname !== CLOUD_HOST) return src;

  const markerAt = url.pathname.indexOf(UPLOAD_MARKER);
  if (markerAt === -1) return src;

  const rest = url.pathname.slice(markerAt + UPLOAD_MARKER.length);
  const kept: string[] = [];
  for (const part of rest.split('/')) {
    if (!part) continue;
    if (/^v\d+$/.test(part)) {
      kept.push(part);
      continue;
    }
    if (isTransformSegment(part)) continue;
    kept.push(part);
  }

  const widthPx = Math.max(1, Math.round(width));
  const transform = `f_auto,${cloudinaryQuality(quality)},c_limit,w_${widthPx}`;
  const prefix = url.pathname.slice(0, markerAt);
  url.pathname = `${prefix}${UPLOAD_MARKER}${transform}/${kept.join('/')}`;
  return url.toString();
}

export default function cloudinaryLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  const mapped = SITE_PHOTO_CLOUDINARY[src];
  if (mapped) return applyCloudinaryTransforms(mapped, width, quality);
  if (src.includes(CLOUD_HOST)) return applyCloudinaryTransforms(src, width, quality);
  return src;
}
