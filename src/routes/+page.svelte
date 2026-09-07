<!-- Home page — the one-pager -->
<script lang="ts">
  import { onMount } from 'svelte';
  import { mountGenerativeBackground } from '../gl/background';
  import ThemeToggle from '../lib/components/ThemeToggle.svelte';
  import wordmark from '../../public/done.svg?raw';
  import { works } from '../lib/works';

  let canvas;

  onMount(() => {
    if (canvas instanceof HTMLCanvasElement) {
      mountGenerativeBackground(canvas);
    }
  });
</script>

<svelte:head>
  <title>blue red + purple — design studio</title>
</svelte:head>

<!-- Generative-mode background -->
<div class="gen-bg" aria-hidden="true">
  <canvas bind:this={canvas} id="gen-canvas"></canvas>
</div>

<!-- Construction grid -->
<div class="grid-rig" aria-hidden="true">
  <span class="grid-rig__v grid-rig__v--1"></span>
  <span class="grid-rig__v grid-rig__v--2"></span>
  <span class="grid-rig__v grid-rig__v--3"></span>
  <span class="grid-rig__h grid-rig__h--1"></span>
  <span class="grid-rig__h grid-rig__h--2"></span>
</div>

<!-- Hero -->
<section id="hero" class="hero" data-section="00">
  <h1 class="wordmark" aria-label="blue red + purple">
    {@html wordmark}
  </h1>
  <p class="tagline font-mono ttu tracked">
    Too much blue will never amount to any red
  </p>
</section>

<!-- About -->
<section id="about" class="band" data-section="04">
  <p class="band__index font-mono">(04)</p>
  <h2 class="band__title">About us</h2>
  <p class="band__lead measure-wide lh-copy">
    We are a multi-disciplinary design communication studio that connects the unconnected by creating coherent and intuitive design. Every great idea begins with something fragile. Whether an idea is just at the beginning, taking shape, or ready to scale, we partner with our clients to build thoughtful work that feel intuitive, memorable and true to your vision.
  </p>
  <p class="band__lead measure-wide lh-copy">
    Our Formula:<br>
    –1 → 0 — Discovering possibilities through curiosity, research, and brainstorming.<br>
    0 → 1 — Bringing ideas to life through thoughtful design and technology.<br>
    1+ — Helping brands grow through continued creativity, refinement, and evolution.
  </p>
</section>

<!-- Works preview -->
<section id="works" class="band" data-section="05">
  <p class="band__index font-mono">(05)</p>
  <h2 class="band__title">Selected works</h2>
  <ul class="works-list">
    {#each works.slice(0, 6) as w}
      <li>
        <a class="works-list__row" href="/works/{w.slug}">
          <span class="works-list__title">{w.title}</span>
          <span class="works-list__cat font-mono ttu tracked f7">{w.category}</span>
        </a>
      </li>
    {/each}
  </ul>
  <a class="works-see-all font-mono ttu tracked f7" href="/works">
    See all ({works.length}) →
  </a>
</section>

<!-- Contacts -->
<section id="contacts" class="band band--last" data-section="06">
  <p class="band__index font-mono">(06)</p>
  <h2 class="band__title">Contacts</h2>
  <p class="band__lead measure lh-copy">
    <a href="mailto:hi@blueredandpurple.world" class="contact-link">
      hi@blueredandpurple.world
    </a>
  </p>
</section>

<ThemeToggle />

<style>
  .gen-bg {
    position: fixed;
    inset: 0;
    z-index: 0;
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity var(--dur) var(--ease), visibility var(--dur) var(--ease);
  }
  :global(:root[data-mode='generative']) .gen-bg {
    opacity: 1;
    visibility: visible;
  }
  #gen-canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .gen-bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background-color: var(--paper);
    opacity: 0.28;
  }

  .grid-rig {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 0;
  }
  .grid-rig__v, .grid-rig__h {
    position: absolute;
    background-color: var(--line);
    opacity: 0.6;
  }
  .grid-rig__v {
    top: 0;
    bottom: 0;
    width: 1px;
  }
  .grid-rig__v--1 { left: var(--rig-v-1); }
  .grid-rig__v--2 { left: var(--rig-v-2); }
  .grid-rig__v--3 { left: var(--rig-v-3); }
  .grid-rig__h {
    left: 0;
    right: 0;
    height: 1px;
  }
  .grid-rig__h--1 { top: var(--rig-h-1); }
  .grid-rig__h--2 { top: var(--rig-h-2); }

  .hero {
    position: relative;
    z-index: 1;
    min-height: 100svh;
    display: grid;
    align-content: center;
    gap: 1.6rem;
    padding: 6rem var(--edge) 4rem;
  }
  .wordmark {
    display: block;
    width: min(78vw, 60rem);
    margin: 0;
  }
  .wordmark :global(svg) {
    display: block;
    width: 100%;
    height: auto;
    fill: var(--ink);
  }
  .tagline {
    color: var(--ink);
    font-size: var(--type-label);
  }

  .band {
    position: relative;
    z-index: 1;
    padding: clamp(3rem, 12vh, 9rem) var(--edge);
    border-top: 1px solid var(--line);
  }
  .band--last { min-height: 60svh; }
  .band__index {
    font-size: var(--type-label);
    color: var(--ink-2);
    letter-spacing: 0.1em;
  }
  .band__title {
    font-family: var(--font-display);
    font-weight: var(--wght-display);
    line-height: 1;
    letter-spacing: var(--tracking-display);
    text-transform: uppercase;
    font-size: var(--type-display);
    margin: 0.4rem 0 1.4rem;
    color: var(--ink);
  }
  .band__lead {
    font-size: var(--type-body);
    line-height: 1.55;
    color: var(--ink-1);
  }

  .contact-link {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    margin-top: 1.8rem;
    color: var(--ink);
    font-family: var(--font-display);
    font-weight: var(--wght-display);
    font-size: clamp(1.4rem, 5vw, 3rem);
    text-transform: none;
  }
  .contact-link:hover {
    color: #00a95c;
  }

  .works-list {
    list-style: none;
    margin: 0;
    padding: 0;
  }
  .works-list__row {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.6rem 0;
    border-top: 1px solid var(--line);
    text-decoration: none;
    color: var(--ink);
    transition: color 0.2s var(--ease);
  }
  .works-list__row:hover {
    color: #00a95c;
  }
  .works-list__title {
    font-family: var(--font-display);
    font-weight: var(--wght-display);
    font-size: clamp(1.2rem, 3vw, 2rem);
    letter-spacing: var(--tracking-display);
  }
  .works-list__cat {
    color: var(--ink-3);
    transition: color 0.2s var(--ease);
  }
  .works-list__row:hover .works-list__cat {
    color: inherit;
  }
  .works-see-all {
    display: inline-block;
    margin-top: 1.4rem;
    text-decoration: none;
    color: var(--ink-2);
    transition: color 0.2s var(--ease);
  }
  .works-see-all:hover {
    color: #00a95c;
  }
</style>
