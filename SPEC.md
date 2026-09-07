# SPEC — blueredandpurple: SvelteKit port

This is a 1:1 port of the Astro version (`blueredandpurple-prod`) to SvelteKit with Svelte 5 runes.

## Key differences from Astro version

- **Framework**: SvelteKit 2 + Svelte 5 (runes) instead of Astro 5
- **Components**: Native Svelte components with runes ($state, $derived, $effect) instead of Lit web components
- **Content**: Direct JSON imports instead of Astro content collections
- **Rendering**: SvelteKit SSR/client instead of Astro's static output
- **Styling**: UnoCSS via Vite plugin instead of @astrojs/unoCSS

## What's preserved

- All design tokens and mode kernels (1:1)
- Color law enforcement
- Shader background pipeline (WebGL2)
- Wheel math (pure functions)
- State management (one atom, one reducer)
- All test suites
- All work data
- All scripts (design-doc, scrape-works, ref-geometry)
- Tachyons vocabulary preset

## Tech stack

| Concern     | Choice |
|-------------|--------|
| Framework   | SvelteKit 2 + Svelte 5 |
| CSS         | UnoCSS + Tachyons preset (attributify) |
| Scroll      | Lenis |
| Animation   | GSAP |
| Content     | Direct JSON imports |
| Lint/types  | oxlint + svelte-check |
| Test        | vitest |
