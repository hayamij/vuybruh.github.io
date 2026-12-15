import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import exifr from 'exifr';

const ROOT = process.cwd();
const INPUT_DIR = path.join(ROOT, 'photo');
const PUBLIC_PHOTOS_DIR = path.join(ROOT, 'public', 'photos');
const THUMB_DIR = path.join(PUBLIC_PHOTOS_DIR, 'thumb');
const FULL_DIR = path.join(PUBLIC_PHOTOS_DIR, 'full');
const OUTPUT_TS = path.join(ROOT, 'src', 'data', 'photos.generated.ts');

const SUPPORTED_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);

// Automatic mapping from shooting date (YYYY-MM-DD) to concept slug.
// You can add new shoot dates here or override individual filenames in PHOTO_CONCEPT_OVERRIDES.
const DATE_TO_CONCEPT = {
  '2026-12-13': 'dappled-canopy',
  '2026-12-12': 'amber-room',
  '2026-11-22': 'meadow-guitar',
  '2026-12-06': 'dusk-nocturne',
  '2026-12-10': 'golden-horizon',
  '2026-12-02': 'quiet-field',
  '2026-11-08': 'riverside-drift',
  '2026-11-14': 'silent-glade',
};

const PHOTO_CONCEPT_OVERRIDES = {};

function toSlug(filename) {
  return path
    .basename(filename, path.extname(filename))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function normalizeCamera(model) {
  if (!model) return 'Sony α7C II';
  const clean = String(model).trim();
  if (clean.includes('ILCE-7CM2')) return 'Sony α7C II';
  return clean;
}

function normalizeLens(lens) {
  if (!lens) return '';
  const clean = String(lens).trim();
  if (clean === '----' || clean === '---') return '';
  if (clean.startsWith('24-70mm F2.8 DG DN')) return 'Sigma 24–70mm f/2.8 Art';
  if (clean.includes('FE 24-70mm F4')) return 'Sony FE 24–70mm f/4 ZA';
  if (clean.includes('Viltrox 85mm')) return 'Viltrox 85mm f/1.8';
  if (clean.includes('FE 28mm F2')) return 'Sony FE 28mm f/2';
  return clean;
}

function formatShutter(exposureTime) {
  if (!exposureTime || typeof exposureTime !== 'number') return '';
  if (exposureTime >= 1) return `${exposureTime.toFixed(1).replace(/\.0$/, '')}s`;
  return `1/${Math.round(1 / exposureTime)}s`;
}

function formatDateParts(dateValue) {
  if (!dateValue) return { isoDate: '2026-12-01', displayDate: '12.2026' };
  const d = dateValue instanceof Date ? dateValue : new Date(dateValue);
  if (Number.isNaN(d.getTime())) return { isoDate: '2026-12-01', displayDate: '12.2026' };
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return {
    isoDate: `${yyyy}-${mm}-${dd}`,
    displayDate: `${dd}.${mm}.${yyyy}`,
  };
}

async function needsUpdate(srcPath, destPath) {
  try {
    const [srcStat, destStat] = await Promise.all([fs.stat(srcPath), fs.stat(destPath)]);
    return srcStat.mtimeMs > destStat.mtimeMs || destStat.size === 0;
  } catch {
    return true;
  }
}

async function main() {
  await fs.mkdir(THUMB_DIR, { recursive: true });
  await fs.mkdir(FULL_DIR, { recursive: true });

  const entries = await fs.readdir(INPUT_DIR, { withFileTypes: true });
  const files = entries
    .filter((e) => e.isFile() && SUPPORTED_EXT.has(path.extname(e.name).toLowerCase()))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b));

  console.log(`Found ${files.length} source photos in photo/`);

  const photos = [];
  const activeSlugs = new Set();

  for (let idx = 0; idx < files.length; idx++) {
    const filename = files[idx];
    const slug = toSlug(filename);
    activeSlugs.add(`${slug}.webp`);

    const srcPath = path.join(INPUT_DIR, filename);
    const thumbPath = path.join(THUMB_DIR, `${slug}.webp`);
    const fullPath = path.join(FULL_DIR, `${slug}.webp`);

    let exif = null;
    try {
      exif = await exifr.parse(srcPath, {
        pick: ['DateTimeOriginal', 'Model', 'LensModel', 'FocalLength', 'FNumber', 'ISO', 'ExposureTime'],
      });
    } catch {
      exif = null;
    }

    const baseSharp = sharp(srcPath).rotate();
    const meta = await baseSharp.metadata();
    const origW = meta.width ?? 1500;
    const origH = meta.height ?? 1000;
    // Account for EXIF orientation 5-8 where sharp .rotate() swaps dimensions
    const swapped = meta.orientation && meta.orientation >= 5 && meta.orientation <= 8;
    const width = swapped ? origH : origW;
    const height = swapped ? origW : origH;
    const aspectRatio = Number((width / height).toFixed(3));
    const orientation = aspectRatio > 1.8 ? 'cinema' : aspectRatio < 0.9 ? 'portrait' : 'landscape';

    const updateThumb = await needsUpdate(srcPath, thumbPath);
    const updateFull = await needsUpdate(srcPath, fullPath);

    let thumbMeta = { width: 900, height: Math.round(900 / aspectRatio) };
    if (updateThumb) {
      const info = await sharp(srcPath)
        .rotate()
        .resize({ width: 960, height: 960, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 82, effort: 4 })
        .toFile(thumbPath);
      thumbMeta = { width: info.width, height: info.height };
    } else {
      const info = await sharp(thumbPath).metadata();
      thumbMeta = { width: info.width ?? thumbMeta.width, height: info.height ?? thumbMeta.height };
    }

    let fullMeta = { width: 2048, height: Math.round(2048 / aspectRatio) };
    if (updateFull) {
      const info = await sharp(srcPath)
        .rotate()
        .resize({ width: 2048, height: 2048, fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 86, effort: 4 })
        .toFile(fullPath);
      fullMeta = { width: info.width, height: info.height };
    } else {
      const info = await sharp(fullPath).metadata();
      fullMeta = { width: info.width ?? fullMeta.width, height: info.height ?? fullMeta.height };
    }

    const { isoDate, displayDate } = formatDateParts(exif?.DateTimeOriginal);
    const concept = PHOTO_CONCEPT_OVERRIDES[filename] ?? DATE_TO_CONCEPT[isoDate] ?? 'dappled-canopy';

    photos.push({
      id: slug,
      sourceName: filename,
      concept,
      thumbSrc: `photos/thumb/${slug}.webp`,
      fullSrc: `photos/full/${slug}.webp`,
      width: fullMeta.width,
      height: fullMeta.height,
      thumbWidth: thumbMeta.width,
      thumbHeight: thumbMeta.height,
      aspectRatio,
      orientation,
      date: isoDate,
      displayDate,
      camera: normalizeCamera(exif?.Model),
      lens: normalizeLens(exif?.LensModel),
      focalLength: exif?.FocalLength ? `${Math.round(exif.FocalLength)}mm` : '',
      aperture: exif?.FNumber ? `f/${Number(exif.FNumber).toFixed(1).replace(/\.0$/, '')}` : '',
      shutter: formatShutter(exif?.ExposureTime),
      iso: exif?.ISO ? `ISO ${exif.ISO}` : '',
    });

    if ((idx + 1) % 10 === 0 || idx === files.length - 1) {
      console.log(`Processed ${idx + 1}/${files.length} photos...`);
    }
  }

  // Clean up orphaned webp files if source photos were removed
  for (const dir of [THUMB_DIR, FULL_DIR]) {
    const existing = await fs.readdir(dir);
    for (const file of existing) {
      if (file.endsWith('.webp') && !activeSlugs.has(file)) {
        await fs.unlink(path.join(dir, file));
      }
    }
  }

  // Sort photos chronologically (newest concept shoots first, frames in sequence within each shoot)
  photos.sort((a, b) => {
    if (a.date !== b.date) return b.date.localeCompare(a.date);
    return a.sourceName.localeCompare(b.sourceName);
  });

  const tsContent = `// AUTO-GENERATED by scripts/optimize-photos.mjs — do not edit manually.
// To update photos, add/remove files in photo/ and run: npm run photos

export interface PhotoItem {
  id: string;
  sourceName: string;
  concept: string;
  thumbSrc: string;
  fullSrc: string;
  width: number;
  height: number;
  thumbWidth: number;
  thumbHeight: number;
  aspectRatio: number;
  orientation: 'landscape' | 'portrait' | 'cinema';
  date: string;
  displayDate: string;
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutter: string;
  iso: string;
}

export const PHOTOS: PhotoItem[] = ${JSON.stringify(photos, null, 2)};
`;

  await fs.mkdir(path.dirname(OUTPUT_TS), { recursive: true });
  await fs.writeFile(OUTPUT_TS, tsContent, 'utf8');
  console.log(`Wrote ${photos.length} entries to src/data/photos.generated.ts`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
