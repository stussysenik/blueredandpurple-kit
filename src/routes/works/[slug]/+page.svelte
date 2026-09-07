<!-- Work detail page — each work IS its own full-page recreation -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { works } from '../../../lib/works';

  // Pixel display face data for "after" work
  const GLYPHS = [
    '01110 10001 11111 10001 10001', // A
    '11111 10000 11110 10000 10000', // F
    '11111 00100 00100 00100 00100', // T
    '11111 10000 11110 10000 11111', // E
    '11110 10001 11110 10010 10001', // R
  ].map((g) => g.replaceAll(' ', ''));

  const DATES = [
    ['16 Mar', 'Berlin'],
    ['18 Mar', 'Prague'],
    ['21 Mar', 'Vienna'],
    ['24 Mar', 'Milan'],
    ['27 Mar', 'Paris'],
    ['29 Mar', 'London'],
  ];

  let slug = $derived($page.params.slug);
  let work = $derived(works.find(w => w.slug === slug));
  let blue = $derived(work?.palette?.[0] ?? 'var(--ink)');
  let blueLight = $derived(work?.palette?.[1] ?? 'var(--work-accent)');
</script>

<svelte:head>
  <title>{work?.title ?? 'Work'} — blue red + purple</title>
</svelte:head>

{#if work}
  <!-- Archived case-study copy (former narrative prose archived in frontmatter comment) -->
  <main class="site" style="--work-accent:{blue};--blue-2:{blueLight}">
    {#if slug === 'after'}
      <!-- After — pixel display face work -->
      <div class="site__mark" role="img" aria-label="{work.title} — pixel wordmark">
        {#each GLYPHS as glyph}
          <span class="glyph">
            {#each glyph.split('') as bit}
              <i data-on={bit === '1' ? '' : undefined}></i>
            {/each}
          </span>
        {/each}
      </div>
      <p class="site__tag font-mono ttu tracked">On tour</p>
      <ol class="site__index font-mono">
        {#each DATES as [date, city], i}
          <li class="row">
            <span class="row__num">{String(i + 1).padStart(2, '0')}</span>
            <span class="row__date">{date}</span>
            <span class="row__city ttu tracked">{city}</span>
            <span class="row__cta ttu">Tickets</span>
          </li>
        {/each}
      </ol>
      <p class="site__foot font-mono ttu tracked">Mailing list</p>
    {:else}
      <!-- Generic work page for other works -->
      <div class="work-page">
        <img class="work-page__image" src={work.image} alt={work.title} />
        <h1 class="work-page__title">{work.title}</h1>
        <p class="work-page__summary">{work.summary}</p>
        {#if work.mechanic}
          <p class="work-page__mechanic font-mono">{work.mechanic}</p>
        {/if}
      </div>
    {/if}
  </main>
  <a class="back-link font-mono ttu tracked f7" href="/works">← Back to works</a>
{/if}

<style>
  .site {
    container-type: inline-size;
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    align-items: center;
    background-color: var(--paper);
    color: var(--ink);
    padding: 7% 6% 4.5%;
  }

  .site__mark {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 5.5%;
    width: 35.2cqw;
    color: var(--work-accent, var(--spot, var(--ink)));
  }
  .glyph {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 11%;
  }
  .glyph i {
    aspect-ratio: 1;
  }
  .glyph i[data-on] {
    background-color: currentColor;
  }

  .site__tag {
    margin: 5.5% 0 0;
    font-size: clamp(0.7rem, 1.28cqw, 1.3rem);
    color: var(--ink-2);
  }

  .site__index {
    width: 44.8cqw;
    margin: 2.5% 0 0;
    padding: 0;
    list-style: none;
    font-size: clamp(0.8rem, 1.52cqw, 1.55rem);
  }
  .row {
    display: grid;
    grid-template-columns: 2.4em 4.6em 1fr auto;
    align-items: baseline;
    gap: 1em;
    padding: 0.55em 0;
    border-top: 1px solid var(--line, var(--ink-2));
  }
  .row:last-child {
    border-bottom: 1px solid var(--line, var(--ink-2));
  }
  .row__num { color: var(--ink-3, var(--ink-2)); }
  .row__date { color: var(--ink-1, var(--ink)); }
  .row__city { letter-spacing: 0.12em; }
  .row__cta {
    font-size: 0.82em;
    letter-spacing: 0.14em;
    color: var(--ink-2);
    transition: color var(--dur, 0.25s) var(--ease, ease);
  }
  .row:hover .row__cta {
    color: var(--blue-2, var(--work-accent, var(--ink)));
  }

  .site__foot {
    margin: auto 0 0;
    font-size: clamp(0.7rem, 1.28cqw, 1.3rem);
    color: var(--ink-3, var(--ink-2));
  }

  @container (max-width: 40rem) {
    .site__mark { width: 62cqw; }
    .site__index { width: 82cqw; }
  }

  .work-page {
    padding: clamp(4rem, 10vh, 8rem) var(--edge);
    max-width: 60rem;
    margin: 0 auto;
  }
  .work-page__title {
    font-family: var(--font-display);
    font-weight: var(--wght-display);
    font-size: var(--type-display);
    text-transform: uppercase;
    color: var(--ink);
  }
  .work-page__summary {
    font-size: var(--type-body);
    color: var(--ink-1);
    margin-top: 1rem;
  }
  .work-page__mechanic {
    font-size: var(--type-label);
    color: var(--ink-2);
    margin-top: 1rem;
  }
  .work-page__image {
    width: 100%;
    height: auto;
    border-radius: 0.3rem;
    margin-bottom: 2rem;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  .back-link {
    position: relative;
    z-index: 1;
    display: block;
    padding: 1.5rem var(--edge) 3rem;
    text-decoration: none;
    color: var(--ink-2);
    border-top: 1px solid var(--line);
    transition: color 0.2s var(--ease);
  }
  .back-link:hover {
    color: #00a95c;
  }
</style>
