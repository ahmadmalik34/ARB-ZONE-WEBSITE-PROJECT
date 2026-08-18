/**
 * Derives every brand asset the site ships from a single source of truth:
 * `assets/brand/logo-source.png` (the untouched master logo).
 *
 * Run with `npm run brand` after replacing the master logo.
 *
 * Outputs:
 *   public/brand/arb-zone-logo.png   full lockup, empty canvas trimmed
 *   public/brand/arb-zone-mark.png   the "A" glyph + cyan node only
 *   public/brand/og.png              1200x630 social card
 *   src/app/icon.png                 favicon (Next.js app-icon convention)
 *   src/app/apple-icon.png           iOS touch icon
 */
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import sharp from 'sharp';

const ROOT = process.cwd();
const SRC = path.join(ROOT, 'assets', 'brand', 'logo-source.png');
const BRAND = path.join(ROOT, 'public', 'brand');
const APP = path.join(ROOT, 'src', 'app');

const INK = '#07080A';
const LINE = '#1A1E26';
const CYAN = '#56E1D8';

/** Tight content box of the artwork, ignoring fully transparent padding. */
async function contentBox(file, alphaThreshold = 8) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  let x0 = width;
  let y0 = height;
  let x1 = -1;
  let y1 = -1;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      if (data[(y * width + x) * channels + 3] > alphaThreshold) {
        if (x < x0) x0 = x;
        if (x > x1) x1 = x;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
    }
  }

  if (x1 < 0) throw new Error(`${file} appears to be fully transparent`);
  return { left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

/** Grows a box by `pad` px without leaving the source bounds. */
function pad(box, amount, bounds) {
  const left = Math.max(0, box.left - amount);
  const top = Math.max(0, box.top - amount);
  return {
    left,
    top,
    width: Math.min(bounds.width - left, box.width + amount * 2),
    height: Math.min(bounds.height - top, box.height + amount * 2),
  };
}

/**
 * The lockup is "mark + wordmark" separated by a run of empty columns.
 * Finding that gap lets us slice out the mark without hardcoded pixels,
 * so the pipeline survives a re-exported logo.
 */
async function markBox(file, lockup) {
  const { data, info } = await sharp(file).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, channels } = info;
  const rowEnd = lockup.top + lockup.height;

  const columnInk = [];
  for (let x = lockup.left; x < lockup.left + lockup.width; x += 1) {
    let sum = 0;
    for (let y = lockup.top; y < rowEnd; y += 1) sum += data[(y * width + x) * channels + 3];
    columnInk.push(sum / lockup.height);
  }

  // Walk right until we clear the mark, then find where the wordmark resumes.
  let i = 0;
  while (i < columnInk.length && columnInk[i] <= 6) i += 1;
  while (i < columnInk.length && columnInk[i] > 6) i += 1;
  const gapStart = i;
  while (i < columnInk.length && columnInk[i] <= 6) i += 1;

  const gapWidth = i - gapStart;
  if (gapWidth < 8) throw new Error('Could not find the gap between mark and wordmark');

  return {
    left: lockup.left,
    top: lockup.top,
    width: gapStart + Math.floor(gapWidth / 2),
    height: lockup.height,
  };
}

const transparent = { r: 0, g: 0, b: 0, alpha: 0 };

/**
 * Maximum-effort PNG. The artwork is a soft white glow over transparency, so
 * palette quantisation bands it visibly — we keep full colour and lean on
 * filtering plus sensible output dimensions instead.
 */
const png = { compressionLevel: 9, effort: 10, adaptiveFiltering: true, palette: false };

/**
 * The lockup never renders wider than ~200 CSS px on this site. 600px covers
 * that at 3x device pixel ratio with room to spare, and keeps the file small.
 */
const LOCKUP_OUTPUT_WIDTH = 600;
const MARK_OUTPUT_WIDTH = 420;

async function main() {
  if (!fs.existsSync(SRC)) throw new Error(`Missing master logo at ${SRC}`);
  fs.mkdirSync(BRAND, { recursive: true });

  const meta = await sharp(SRC).metadata();
  const bounds = { width: meta.width, height: meta.height };
  const tight = await contentBox(SRC);
  const lockup = pad(tight, 8, bounds);
  const mark = pad(await markBox(SRC, tight), 8, bounds);

  await sharp(SRC)
    .extract(lockup)
    .resize({ width: LOCKUP_OUTPUT_WIDTH, withoutEnlargement: true })
    .png(png)
    .toFile(path.join(BRAND, 'arb-zone-logo.png'));

  await sharp(SRC)
    .extract(mark)
    .resize({ width: MARK_OUTPUT_WIDTH, withoutEnlargement: true })
    .png(png)
    .toFile(path.join(BRAND, 'arb-zone-mark.png'));

  const squareMark = async (size) =>
    sharp(SRC).extract(mark).resize(size, size, { fit: 'contain', background: transparent }).toBuffer();

  await sharp({ create: { width: 512, height: 512, channels: 4, background: transparent } })
    .composite([{ input: await squareMark(400), gravity: 'center' }])
    .png(png)
    .toFile(path.join(APP, 'icon.png'));

  await sharp({ create: { width: 180, height: 180, channels: 4, background: INK } })
    .composite([{ input: await squareMark(132), gravity: 'center' }])
    .png(png)
    .toFile(path.join(APP, 'apple-icon.png'));

  const frame = Buffer.from(
    `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
       <rect x="48" y="48" width="1104" height="534" fill="none" stroke="${LINE}" stroke-width="1"/>
       <rect x="48" y="462" width="1104" height="1" fill="${LINE}"/>
       <path d="M48 48 h44 M48 48 v44" stroke="${CYAN}" stroke-width="2" fill="none"/>
       <path d="M1152 582 h-44 M1152 582 v-44" stroke="${CYAN}" stroke-width="2" fill="none"/>
     </svg>`,
  );

  const ogLockup = await sharp(SRC).extract(lockup).resize({ width: 720 }).toBuffer();
  const ogMeta = await sharp(ogLockup).metadata();

  await sharp({ create: { width: 1200, height: 630, channels: 4, background: INK } })
    .composite([
      { input: ogLockup, left: Math.round((1200 - ogMeta.width) / 2), top: Math.round(255 - ogMeta.height / 2) },
      { input: frame, left: 0, top: 0 },
    ])
    .png(png)
    .toFile(path.join(BRAND, 'og.png'));

  for (const file of [
    'public/brand/arb-zone-logo.png',
    'public/brand/arb-zone-mark.png',
    'public/brand/og.png',
    'src/app/icon.png',
    'src/app/apple-icon.png',
  ]) {
    const out = await sharp(path.join(ROOT, file)).metadata();
    const kb = (fs.statSync(path.join(ROOT, file)).size / 1024).toFixed(1);
    console.log(`  ${file.padEnd(34)} ${out.width}x${out.height}  ${kb} KB`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
