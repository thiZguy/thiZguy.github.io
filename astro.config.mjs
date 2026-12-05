import react from '@astrojs/react';
import { defineConfig } from 'astro/config';

// BASE_PATH=/portafolio-santiago si el sitio termina publicado en una subcarpeta.
export default defineConfig({
  site: 'https://thizguy.github.io',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'always',
  integrations: [react()],
  devToolbar: { enabled: false },
});
