/**
 * Refreshes each project's mark in src/assets/logos from the favicon its live
 * site serves, so the tile on /work shows the icon the product uses today.
 *
 *   npm run logos            # every project with a demo URL
 *   npm run logos tuna lyvid # just these ids
 *
 * Run deliberately, alongside the screenshots: previews.yml runs both on a
 * GitHub runner. A logo is written at the size of the one it replaces (64px
 * unless the old file says otherwise), so a refresh changes the picture and
 * nothing about the layout. A project whose site gives no usable icon keeps
 * its old file. docs/architecture.md, "Screenshots".
 */
import { existsSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { chromium } from 'playwright';
import { collection } from './frontmatter.mjs';

const OUT = 'src/assets/logos';
const DEFAULT_SIZE = 64;

const only = process.argv.slice(2);
const wanted = collection('projects')
  .filter((p) => p.demo && !p.hidden)
  .filter((p) => only.length === 0 || only.includes(p.slug));
if (wanted.length === 0) {
  console.error(only.length ? `No project matched: ${only.join(', ')}` : 'No projects with a demo.');
  process.exit(1);
}

/** The size of the file being replaced, so the tile keeps its proportions. */
async function sizeOf(file) {
  if (!existsSync(file)) return DEFAULT_SIZE;
  const { width } = await sharp(file).metadata();
  return width ?? DEFAULT_SIZE;
}

/**
 * Runs in the site's own page: lists its icons for the light scheme (a
 * `media` that does not match is another look) and draws the sharpest one at
 * `size` px. The browser decodes ICO, SVG and PNG alike, which sharp cannot
 * (ICO frames are often BMP), and same-origin icons leave the canvas readable.
 */
function drawBestIcon(size) {
  const links = [...document.querySelectorAll('link[rel~="icon"], link[rel="shortcut icon"]')]
    .filter((l) => !l.media || matchMedia(l.media).matches)
    .map((l) => l.href);
  const candidates = [...new Set([...links, new URL('/favicon.ico', location.href).href])];

  const load = (src) =>
    new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });

  return (async () => {
    const tried = [];
    let best = null;
    for (const src of candidates) {
      const img = await load(src);
      if (!img) {
        tried.push(`${src} (no image)`);
        continue;
      }
      const vector = /\.svg(\?|$)/i.test(src) || img.naturalWidth === 0;
      const px = vector ? Infinity : img.naturalWidth;
      tried.push(`${src} (${vector ? 'svg' : px + 'px'})`);
      if (!best || px > best.px) best = { img, src, px };
    }
    if (!best) return { tried };

    // Drawn at least at its own size, then scaled down outside the page with
    // a better filter than the canvas has.
    const edge = Number.isFinite(best.px) ? Math.max(best.px, size) : size * 4;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = edge;
    canvas.getContext('2d').drawImage(best.img, 0, 0, edge, edge);
    try {
      return { src: best.src, px: best.px, data: canvas.toDataURL('image/png'), tried };
    } catch {
      return { tried: [...tried, `${best.src} (cross-origin, unreadable)`] };
    }
  })();
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const context = await browser.newContext({ colorScheme: 'light' });

let failed = 0;
for (const project of wanted) {
  const file = path.join(OUT, `${project.slug}.png`);
  const page = await context.newPage();
  try {
    const response = await page.goto(project.demo, { waitUntil: 'networkidle', timeout: 45000 });
    const status = response?.status() ?? 0;
    if (status >= 400) throw new Error(`HTTP ${status}`);
    const size = await sizeOf(file);
    const found = await page.evaluate(drawBestIcon, size);
    if (!found.data) throw new Error(`no usable icon; tried ${found.tried.join(', ')}`);

    const png = Buffer.from(found.data.split(',')[1], 'base64');
    const out = await sharp(png)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer();
    await writeFile(file, out);
    const from = Number.isFinite(found.px) ? `${found.px}px` : 'svg';
    console.log(`ok    ${project.slug.padEnd(22)} ${found.src} (${from})  ->  ${path.basename(file)} ${size}px`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL  ${project.slug.padEnd(22)} ${project.demo}  ${error.message.split('\n')[0]}`);
  } finally {
    await page.close();
  }
}

await browser.close();

// Failures keep their old file; the exit code says so without blocking the rest.
if (failed > 0) {
  console.error(`\n${failed} of ${wanted.length} kept their previous logo.`);
  process.exitCode = 1;
}
