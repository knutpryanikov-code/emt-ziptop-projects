import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.PUBLIC_SITE_ORIGIN || 'https://catalog-mvp.storage.yandexcloud.net',
  base: '/проекты',
  output: 'static',
  integrations: [react()],
  build: {
    assets: '_astro',
  },
  vite: {
    plugins: [tailwindcss()],
    server: {
      // Редирект /проекты -> /проекты/ в astro dev (см. agents.md §4)
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const path = decodeURIComponent(req.url?.split('?')[0] ?? '');
          if (path === '/проекты') {
            req.url = '/проекты/' + (req.url?.includes('?') ? '?' + req.url.split('?')[1] : '');
          }
          next();
        });
      },
    },
  },
});
