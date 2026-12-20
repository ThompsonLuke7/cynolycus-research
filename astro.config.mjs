// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Static site. `build.format: 'file'` writes article/does-pe-matter.html, which Cloudflare
// serves at /article/does-pe-matter (no trailing slash).
export default defineConfig({
  site: 'https://research.cynolycus.net',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [mdx()],
});
