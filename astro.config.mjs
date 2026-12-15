import { defineConfig } from 'astro/config';

// Deploy configuration for GitHub Pages (https://hayamij.github.io/vuybruh.github.io/)
// If you later attach a custom domain or move to a user-root repo, change `site` and set `base: '/'`.
export default defineConfig({
  site: 'https://hayamij.github.io',
  base: '/vuybruh.github.io',
  output: 'static',
  build: {
    assets: '_astro',
  },
});
