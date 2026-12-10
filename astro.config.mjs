import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({ site: 'https://awraq-personal-journal.pages.dev', integrations: [sitemap()] });
