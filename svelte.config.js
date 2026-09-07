import adapter from '@sveltejs/adapter-auto';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// Static one-pager. UnoCSS is the single build-enforced styling truth
// (uno.config.ts). No Tailwind reset — our own preflight lives in the config.
/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),
  kit: {
    adapter: adapter(),
    paths: {
      base: '',
    },
    prerender: {
      handleHttpError: 'warn',
    },
  },
};

export default config;
