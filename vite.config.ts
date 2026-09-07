import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import unocss from '@unocss/vite';

export default defineConfig({
  plugins: [
    unocss(),
    sveltekit(),
  ],
  // GLSL shaders import as raw strings (matching astro ?raw imports)
  assetsInclude: ['**/*.glsl'],
});
