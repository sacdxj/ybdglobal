import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';

// Use the generated robots directive as the final source of truth.
export default function indexableSitemap() {
  let outDir;
  let site;
  const integration = sitemap({
    filter(url) {
      const file = new URL(`.${new URL(url).pathname}index.html`, outDir);
      if (!existsSync(file)) return false;
      const html = readFileSync(file, 'utf8');
      return !/<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html)
        && !/http-equiv="refresh"/i.test(html);
    },
  });
  return {
    name: 'indexable-sitemap',
    hooks: {
      'astro:config:done'(args) {
        outDir = args.config.outDir;
        site = args.config.site;
        return integration.hooks['astro:config:done'](args);
      },
      async 'astro:build:done'(args) {
        await integration.hooks['astro:build:done'](args);
        // A review-only build has no indexable pages; keep robots.txt's endpoint valid.
        if (!existsSync(new URL('sitemap-index.xml', args.dir))) {
          writeFileSync(new URL('sitemap-0.xml', args.dir), '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>');
          writeFileSync(new URL('sitemap-index.xml', args.dir), `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${new URL('sitemap-0.xml', site).href}</loc></sitemap></sitemapindex>`);
        }
      },
    },
  };
}
