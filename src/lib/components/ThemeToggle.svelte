<!-- Theme toggle — light/dark persisted to localStorage -->
<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { getStore, type Theme } from '../../state/store';

  let theme = $state<Theme>('light');

  onMount(() => {
    const store = getStore();
    theme = store.getState().theme;
    const unsub = store.subscribe((s) => {
      theme = s.theme;
    });
    return unsub;
  });

  function toggle() {
    getStore().dispatch({ type: 'toggleTheme' });
  }
</script>

<button
  type="button"
  aria-pressed={theme === 'dark'}
  aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
  onclick={toggle}
>
  {#if theme === 'dark'}
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.1" /><path d="M12 2.6v2.4M12 19v2.4M4.3 4.3l1.7 1.7M18 18l1.7 1.7M2.6 12H5M19 12h2.4M4.3 19.7l1.7-1.7M18 6l1.7-1.7" /></svg>
  {:else}
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 14.5A7 7 0 0 1 9.5 6a5.5 5.5 0 1 0 8.5 8.5z" /></svg>
  {/if}
</button>

<style>
  :global(.theme-toggle-host) {
    position: fixed;
    right: max(var(--chrome-inset, 1.4rem), env(safe-area-inset-right));
    bottom: max(var(--chrome-inset, 1.4rem), env(safe-area-inset-bottom));
    z-index: 4;
  }
  button {
    display: inline-flex;
    padding: 0;
    background: none;
    border: none;
    color: var(--ink);
    cursor: pointer;
    transition: color var(--dur) var(--ease);
    -webkit-tap-highlight-color: transparent;
  }
  button:hover, button:focus-visible {
    color: var(--spot);
    outline: none;
  }
  svg {
    display: block;
    width: 1.15rem;
    height: 1.15rem;
  }
  @media (prefers-reduced-motion: reduce) {
    button { transition: none; }
  }
</style>
