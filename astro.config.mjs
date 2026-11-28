// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// De oude site gebruikte URL's zonder slash (/over-ons, /diensten, /contact).
// Die blijven identiek, zodat bestaande links en rankings behouden blijven.
export default defineConfig({
  site: 'https://lockingsolutions.be',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap({ filter: (page) => !page.includes('/bedankt') && !page.includes('/fr/merci') })],
});
