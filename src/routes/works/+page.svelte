<!-- Project Index — full-screen, centered, scrollable -->
<script lang="ts">
  import { onMount } from 'svelte';
  import ThemeToggle from '../../lib/components/ThemeToggle.svelte';
  import { works } from '../../lib/works';

  const ORDER = ['restaurant', 'hotel', 'music', 'books', 'vintage'];
  const rank = (c) => (ORDER.includes(c) ? ORDER.indexOf(c) : ORDER.length);
  const groups = [...new Set(works.map((w) => w.category))]
    .toSorted((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((category) => ({
      category,
      items: works.filter((w) => w.category === category),
    }));

  let ghostUrl = $state('');

  function setGhost(url) {
    ghostUrl = url ? `url("${url}")` : '';
  }

  onMount(() => {
    if (works.length > 0) {
      setGhost(works[0].image);
    }
  });
</script>

<svelte:head>
  <title>Works — blue red + purple</title>
</svelte:head>

<a class="back-link font-mono ttu tracked f7" href="/">← Back to home</a>

<main class="index" style="--ghost-bg: {ghostUrl}">
  <span class="index__ghost" aria-hidden="true" style="background-image: {ghostUrl}"></span>

  <h1 class="visually-hidden">Project index</h1>
  {#each groups as { category, items }}
    <section class="group">
      <h2 class="group__label font-mono ttu tracked">{category}</h2>
      <ul class="index__list">
        {#each items as w}
          <li>
            <a class="row" href="/works/{w.slug}"
               onpointerenter={() => setGhost(w.image)}
               onfocus={() => setGhost(w.image)}>
              <span class="row__title">{w.title}</span>
            </a>
          </li>
        {/each}
      </ul>
    </section>
  {/each}
</main>

<ThemeToggle />

<style>
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
    border: 0;
  }

  .back-link {
    position: fixed;
    top: var(--chrome-inset);
    left: calc(var(--edge) + 8rem);
    z-index: 4;
    text-decoration: none;
    color: var(--ink-2);
    transition: color 0.2s var(--ease);
    mix-blend-mode: difference;
    color: #fff;
    opacity: 0.6;
  }
  .back-link:hover {
    opacity: 1;
  }

  .index {
    position: relative;
    z-index: 1;
    min-height: 100svh;
    display: grid;
    align-content: center;
    row-gap: clamp(2.2rem, 5.5vh, 3.6rem);
    color: var(--ink);
    padding: clamp(4.5rem, 11vh, 7rem) 1rem clamp(4rem, 9vh, 5.5rem);
  }

  .group__label {
    text-align: center;
    font-size: var(--type-label);
    font-weight: 500;
    color: var(--ink-2);
    margin: 0 0 0.7rem;
  }

  .index__ghost {
    position: fixed;
    inset: 0;
    z-index: -1;
    background-position: center;
    background-size: cover;
    filter: blur(56px) saturate(1.1);
    opacity: 0.22;
    transform: scale(1.15);
    transition: opacity 0.5s var(--ease);
    pointer-events: none;
  }

  .index__list {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.1rem;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .row {
    position: relative;
    display: inline-flex;
    align-items: flex-start;
    gap: 0.35rem;
    padding: 0.1rem 0.6rem;
    text-decoration: none;
    color: var(--ink-2);
    transition: color 0.25s var(--ease);
  }
  .row:hover, .row:focus-visible {
    color: var(--ink);
    outline: none;
  }
  .row__title {
    font-family: var(--font-display);
    font-weight: var(--wght-display);
    font-size: clamp(1.8rem, 5.5vw, 4rem);
    line-height: 1.08;
    letter-spacing: var(--tracking-display);
    color: inherit;
  }
  @media (prefers-reduced-motion: reduce) {
    .index__ghost, .row { transition: none; }
  }
</style>
