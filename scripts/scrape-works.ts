// scrape:works — seed future work batches from the Cargo API (SPEC task 4.0).
// See astro version for full docs. This is a 1:1 port.
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { hexToHsl } from '../src/uno/hue.ts';

const here = dirname(fileURLToPath(import.meta.url));
const stageDir = resolve(here, 'scraped');
const collectionDir = resolve(here, '../src/content/works');
const refDir = resolve(here, '../refs/works');
const SHOT_WIDTH = 1600;

interface CargoScreenshot {
  hash?: string;
  name?: string;
}

interface CargoSite {
  website_title?: string;
  css_url?: string;
  domain?: string;
  site_url?: string;
  direct_link?: string;
  screenshot?: CargoScreenshot | unknown[];
}

function screenshotUrl(shot: CargoSite['screenshot']): string | undefined {
  if (!shot || Array.isArray(shot)) return undefined;
  const { hash, name } = shot;
  return hash && name ? `https://freight.cargo.site/w/${SHOT_WIDTH}/i/${hash}/${name}` : undefined;
}

async function downloadImage(url: string, slug: string): Promise<boolean> {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 blueredandpurple/1' } });
  if (!res.ok) return false;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.byteLength < 1024) return false;
  mkdirSync(refDir, { recursive: true });
  writeFileSync(resolve(refDir, `${slug}.jpg`), buf);
  return true;
}

const slugify = (name: string): string =>
  name
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

function extractPalette(css: string, max = 4): string[] {
  const counts = new Map<string, number>();
  for (const match of css.matchAll(/#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})\b/g)) {
    const body = match[1];
    if (!body) continue;
    const full =
      body.length === 3
        ? body
            .split('')
            .map((c) => c + c)
            .join('')
        : body;
    const norm = `#${full.toLowerCase()}`;
    const { s, l } = hexToHsl(norm);
    if (s < 0.18 || l < 0.06 || l > 0.96) continue;
    counts.set(norm, (counts.get(norm) ?? 0) + 1);
  }
  return [...counts.entries()]
    .toSorted((a, b) => b[1] - a[1])
    .slice(0, max)
    .map(([color]) => color);
}

async function fetchJson(url: string): Promise<CargoSite> {
  const res = await fetch(url, { headers: { 'user-agent': 'blueredandpurple-scrape/1' } });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  return (await res.json()) as CargoSite;
}

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url, { headers: { 'user-agent': 'blueredandpurple-scrape/1' } });
  return res.ok ? res.text() : '';
}

async function scrape(id: string, slugOverride?: string): Promise<void> {
  const site = await fetchJson(`https://api.cargo.site/v1/sites/${id}`);
  const title = site.website_title?.trim() || `Cargo ${id}`;
  const slug = slugOverride || slugify(title) || `cargo-${id}`;
  const css = site.css_url ? await fetchText(site.css_url) : '';
  const palette = extractPalette(css);
  const source = site.domain || site.site_url || site.direct_link;
  const shot = screenshotUrl(site.screenshot);
  const gotImage = shot ? await downloadImage(shot, slug) : false;

  const draft = {
    slug,
    title,
    category: 'TODO(restaurant|hotel|music|vintage|books)',
    year: new Date().getFullYear(),
    image: 'TODO — curate a licensed stock photo into public/works/<slug>.jpg',
    summary: 'TODO — lorem prose pending copywriting',
    ...(palette.length ? { palette } : {}),
    mechanic: 'TODO — distill the signature mechanic from the source',
    ...(source ? { source } : {}),
    real: false,
  };

  mkdirSync(stageDir, { recursive: true });
  writeFileSync(resolve(stageDir, `${slug}.json`), JSON.stringify(draft, null, 2) + '\n');
  const collides = existsSync(resolve(collectionDir, `${slug}.json`));
  console.log(
    `  ${id} → ${slug}  palette=[${palette.join(', ') || '—'}]` +
      `  ref=${gotImage ? '✓ refs/works/' + slug + '.jpg' : shot ? '✗ download failed' : '— no screenshot'}` +
      (collides ? `  ⚠ already curated — JSON + public imagery untouched` : ''),
  );
}

async function main(): Promise<void> {
  const args = process.argv.slice(2).filter(Boolean);
  if (args.length === 0) {
    console.error('Usage: pnpm scrape:works <cargoId>[:<slug>] [...]');
    process.exitCode = 1;
    return;
  }
  console.log(`Scraping ${args.length} site(s) → ${stageDir} + refs/works/`);
  for (const arg of args) {
    const [id, slugOverride] = arg.split(':');
    if (!id) continue;
    try {
      await scrape(id, slugOverride);
    } catch (err) {
      console.error(`  ${id} → failed: ${(err as Error).message}`);
    }
  }
  console.log(
    'Review each draft: set category to a valid enum, write summary/mechanic,\n' +
      'add a curated /works image, then move it into src/content/works/.',
  );
}

await main();
