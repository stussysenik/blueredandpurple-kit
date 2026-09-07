// Works collection — loaded directly from JSON files (SvelteKit has no Astro content collections)
import type { Work } from '../content/works-schema';

// Import all work JSON files
const workModules = import.meta.glob('../content/works/*.json', { query: '?json', import: 'default' });

/** Load all works from the collection, sorted deterministically. */
export async function getWorks(): Promise<Work[]> {
  const works: Work[] = [];
  for (const [path, loader] of Object.entries(workModules)) {
    const data = (await loader()) as Work;
    works.push(data);
  }
  return works
    .filter((w) => !w.hidden)
    .toSorted(
      (a, b) =>
        Number(b.real ?? false) - Number(a.real ?? false) ||
        b.year - a.year ||
        a.title.localeCompare(b.title),
    );
}

/** Get a single work by slug. */
export async function getWork(slug: string): Promise<Work | undefined> {
  const path = `../content/works/${slug}.json`;
  const loader = workModules[path];
  if (!loader) return undefined;
  return (await loader()) as Work;
}

// Static works list for synchronous contexts (e.g., design page)
import afterJson from '../content/works/after.json';
import b374Json from '../content/works/b374.json';
import b421Json from '../content/works/b421.json';
import b508Json from '../content/works/b508.json';
import b970Json from '../content/works/b970.json';
import d429Json from '../content/works/d429.json';
import d445Json from '../content/works/d445.json';
import f853Json from '../content/works/f853.json';
import g858Json from '../content/works/g858.json';
import h724Json from '../content/works/h724.json';
import l384Json from '../content/works/l384.json';
import p673Json from '../content/works/p673.json';
import skrillexJson from '../content/works/skrillex.json';
import smacJson from '../content/works/smac.json';

export const works: Work[] = [
  afterJson as Work,
  b374Json as Work,
  b421Json as Work,
  b508Json as Work,
  b970Json as Work,
  d429Json as Work,
  d445Json as Work,
  f853Json as Work,
  g858Json as Work,
  h724Json as Work,
  l384Json as Work,
  p673Json as Work,
  skrillexJson as Work,
  smacJson as Work,
]
  .filter((w) => !w.hidden)
  .toSorted(
    (a, b) =>
      Number(b.real ?? false) - Number(a.real ?? false) ||
      b.year - a.year ||
      a.title.localeCompare(b.title),
  );
