import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({
  site: 'https://naukhangreenwin.github.io',
  base: '/maimuse-preview',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always', assets: '_a' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  vite: { plugins: [tailwindcss()] },
});
