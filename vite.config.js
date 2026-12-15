import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const SITE = 'https://vinexfg.github.io';

// Páginas estáticas que entram no sitemap (além da home).
const PAGINAS = [
  { caminho: '/', changefreq: 'monthly', priority: '1.0' },
  { caminho: '/curriculo/', changefreq: 'monthly', priority: '0.8' },
  { caminho: '/projeto/backup-restore-checker/', changefreq: 'yearly', priority: '0.7' },
  { caminho: '/projeto/nexus-core-erp/', changefreq: 'yearly', priority: '0.7' },
  { caminho: '/projeto/green-signal/', changefreq: 'yearly', priority: '0.7' },
  { caminho: '/projeto/cantinago/', changefreq: 'yearly', priority: '0.7' },
  { caminho: '/projeto/dentefacil/', changefreq: 'yearly', priority: '0.7' },
  { caminho: '/projeto/biblioteca-floca/', changefreq: 'yearly', priority: '0.7' },
  { caminho: '/projeto/airsoft-ops/', changefreq: 'yearly', priority: '0.7' },
  { caminho: '/projeto/erp-oficina/', changefreq: 'yearly', priority: '0.7' },
];

// O sitemap é reescrito a cada build com a data do dia: antes a data ficava
// parada em dezembro e o Google achava que o site não mudava mais.
function sitemapComDataDoBuild() {
  return {
    name: 'sitemap-com-data-do-build',
    apply: 'build',
    closeBundle() {
      const hoje = new Date().toISOString().slice(0, 10);
      const urls = PAGINAS.map(
        ({ caminho, changefreq, priority }) =>
          '  <url>\n' +
          `    <loc>${SITE}${caminho}</loc>\n` +
          `    <lastmod>${hoje}</lastmod>\n` +
          `    <changefreq>${changefreq}</changefreq>\n` +
          `    <priority>${priority}</priority>\n` +
          '  </url>'
      ).join('\n');

      const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        `${urls}\n</urlset>\n`;

      writeFileSync(resolve('dist', 'sitemap.xml'), xml, 'utf-8');
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [react(), sitemapComDataDoBuild()],
});
