/**
 * Upload large photos from public/ to Cloudinary and rewrite
 * lib/site-photo-cloudinary.ts. Logos, icons and SVGs stay local.
 *
 * Credentials from the environment or .env.local. Never hardcode them.
 *   CLOUDINARY_CLOUD_NAME or NEXT_PUBLIC_CLOUDINARY_CLOUD
 *   CLOUDINARY_API_KEY or API_KEY
 *   CLOUDINARY_API_SECRET or API_SECRET
 *
 *   node scripts/upload-site-photos.mjs
 */
import { execFileSync } from 'node:child_process';
import { readdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { v2 as cloudinary } from 'cloudinary';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const OUT_FILE = path.join(ROOT, 'lib', 'site-photo-cloudinary.ts');
const MIN_BYTES = 150 * 1024;
const PREFIX = 'we-decor/site';
const PHOTO_EXT = new Set(['.webp', '.jpg', '.jpeg', '.png']);

async function loadEnvLocal() {
  let text = '';
  try {
    text = await readFile(path.join(ROOT, '.env.local'), 'utf8');
  } catch {
    return;
  }
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || !line.includes('=')) continue;
    const i = line.indexOf('=');
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

function skip(rel) {
  const name = path.basename(rel).toLowerCase();
  if (rel.startsWith('brand/')) return true;
  if (name.endsWith('.svg') || name.endsWith('.ico')) return true;
  if (
    name.startsWith('favicon') ||
    name.startsWith('icon') ||
    name.startsWith('apple-touch') ||
    name === 'logo-schema.png'
  ) {
    return true;
  }
  return false;
}

async function listPhotos(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await listPhotos(full, acc);
      continue;
    }
    if (!entry.isFile()) continue;
    const rel = path.relative(PUBLIC_DIR, full).split(path.sep).join('/');
    if (skip(rel)) continue;
    if (!PHOTO_EXT.has(path.extname(rel).toLowerCase())) continue;
    const info = await stat(full);
    if (info.size >= MIN_BYTES) acc.push({ full, rel, size: info.size });
  }
  return acc;
}

function publicIdFor(rel) {
  const noExt = rel.replace(/\.(webp|jpe?g|png)$/i, '');
  return `${PREFIX}/${noExt}`;
}

async function uploadOne(file, attempt = 1) {
  const publicId = publicIdFor(file.rel);
  try {
    const result = await cloudinary.uploader.upload(file.full, {
      public_id: publicId,
      overwrite: true,
      unique_filename: false,
      resource_type: 'image',
      invalidate: true,
    });
    return result.secure_url;
  } catch (err) {
    if (attempt >= 4) throw err;
    await new Promise((r) => setTimeout(r, attempt * 1500));
    return uploadOne(file, attempt + 1);
  }
}

function writeManifest(entries) {
  const lines = entries
    .sort((a, b) => a.rel.localeCompare(b.rel))
    .map((entry) => `  ${JSON.stringify('/' + entry.rel)}: ${JSON.stringify(entry.url)},`);
  return `/**
 * Local \`/public\` paths that have been uploaded to Cloudinary.
 * Values are the delivery URL with no transformation segment.
 * Rewritten by \`scripts/upload-site-photos.mjs\`.
 */
export const SITE_PHOTO_CLOUDINARY: Record<string, string> = {
${lines.join('\n')}
}
`;
}

async function main() {
  await loadEnvLocal();
  const cloudName =
    process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD || '';
  const apiKey = process.env.CLOUDINARY_API_KEY || process.env.API_KEY || '';
  const apiSecret = process.env.CLOUDINARY_API_SECRET || process.env.API_SECRET || '';
  if (!cloudName || !apiKey || !apiSecret) {
    console.error(
      'Missing Cloudinary credentials. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET.'
    );
    process.exit(1);
  }

  cloudinary.config({
    cloud_name: cloudName,
    api_key: apiKey,
    api_secret: apiSecret,
    secure: true,
  });

  const files = await listPhotos(PUBLIC_DIR);
  console.log(`Uploading ${files.length} photos at or above ${MIN_BYTES} bytes`);
  const uploaded = [];
  const failed = [];
  const queue = [...files];
  async function worker() {
    while (queue.length) {
      const file = queue.shift();
      if (!file) return;
      try {
        const url = await uploadOne(file);
        uploaded.push({ rel: file.rel, url, size: file.size });
        console.log(`ok ${file.rel} (${Math.round(file.size / 1024)}KB)`);
      } catch (err) {
        failed.push(file.rel);
        console.error(`fail ${file.rel}: ${err instanceof Error ? err.message : 'upload error'}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, () => worker()));

  if (uploaded.length) {
    await writeFile(OUT_FILE, writeManifest(uploaded));
    execFileSync('npx', ['prettier', '--write', OUT_FILE], { stdio: 'inherit' });
    console.log(`Wrote ${uploaded.length} URLs to lib/site-photo-cloudinary.ts`);
  }
  if (failed.length) {
    console.error(`Failed: ${failed.length}`);
    process.exit(1);
  }
}

main();
