import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const analytics = `<!-- Cloudflare Web Analytics -->
<script type="module"
  src="https://static.cloudflareinsights.com/beacon.min.js"
  data-cf-beacon='{"token":"d3f2f554f4f74f8bb1f987fb279874ff"}'></script>
<!-- End Cloudflare Web Analytics -->`;

const cloudflareAnalytics = {
  name: 'beyondbabel-cloudflare-analytics',

  hooks: {
    'astro:build:done': async ({ dir }) => {
      const root = fileURLToPath(dir);
      let pages = 0;

      async function visit(folder) {
        const entries = await readdir(folder, {
          withFileTypes: true
        });

        for (const entry of entries) {
          const filename = join(folder, entry.name);

          if (entry.isDirectory()) {
            await visit(filename);
            continue;
          }

          if (!entry.isFile() || !entry.name.endsWith('.html')) {
            continue;
          }

          const html = await readFile(filename, 'utf8');

          if (html.includes('static.cloudflareinsights.com')) {
            throw new Error(
              'Script Cloudflare déjà présent : ' + filename
            );
          }

          const closingBody = html.lastIndexOf('</body>');

          if (closingBody === -1) {
            throw new Error(
              'Balise body manquante : ' + filename
            );
          }

          const updated =
            html.slice(0, closingBody) +
            analytics +
            html.slice(closingBody);

          await writeFile(filename, updated);
          pages++;
        }
      }

      await visit(root);

      if (pages === 0) {
        throw new Error('Aucune page HTML trouvée');
      }

      console.log(
        '[Beyond Babel] Cloudflare Analytics installé sur',
        pages,
        'pages HTML.'
      );
    }
  }
};

export default defineConfig({
  site: 'https://beyondbabel.net',
  output: 'static',
  integrations: [sitemap(), cloudflareAnalytics]
});
