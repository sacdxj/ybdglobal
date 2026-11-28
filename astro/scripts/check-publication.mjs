import fs from 'node:fs';
import path from 'node:path';

const issues = [];
const routes = [];
const sitemapFile = path.resolve('dist/sitemap-0.xml');
const sitemap = fs.existsSync(sitemapFile) ? fs.readFileSync(sitemapFile, 'utf8') : '';
const sitemapRoutes = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname));
const privateBuild = process.env.PUBLIC_NOINDEX === 'true';
for (const name of fs.readdirSync('src/content/site').filter(n => n.endsWith('.md'))) {
  const source = fs.readFileSync(path.join('src/content/site', name), 'utf8');
  const frontmatter = source.split(/^---\s*$/m)[1] || '';
  const field = key => frontmatter.match(new RegExp(`^${key}:\\s*["']?([^"'\\r\\n]+)`, 'm'))?.[1].trim();
  const route = field('route');
  const status = field('status') || 'draft';
  if (!route) { issues.push(`${name}: missing route`); continue; }
  const file = path.join('dist', route, 'index.html');
  if (status === 'draft') {
    if (fs.existsSync(file) && !/http-equiv="refresh"/i.test(fs.readFileSync(file, 'utf8'))) issues.push(`${route}: draft content rendered`);
    if (sitemapRoutes.has(route)) issues.push(`${route}: draft in sitemap`);
    continue;
  }
  if (!fs.existsSync(file)) { issues.push(`${route}: missing output`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const noindex = /<meta\b[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html);
  const expectedNoindex = privateBuild || status !== 'published';
  if (noindex !== expectedNoindex) issues.push(`${route}: publication status and robots disagree`);
  if (sitemapRoutes.has(route) === expectedNoindex) issues.push(`${route}: publication status and sitemap disagree`);
  routes.push(route);
}
for (const route of sitemapRoutes) if (!routes.includes(route)) issues.push(`${route}: non-content route in sitemap`);
const redirects = JSON.parse(fs.readFileSync('vercel.json', 'utf8')).redirects || [];
for (const rule of redirects) {
  if (!routes.includes(rule.destination)) issues.push(`${rule.source}: redirect destination missing`);
  if (rule.source === rule.destination) issues.push(`${rule.source}: redirect loop`);
}
console.log(JSON.stringify({ contentRoutes: routes.length, sitemapRoutes: sitemapRoutes.size, redirects: redirects.length, issues }, null, 2));
if (issues.length) process.exitCode = 1;
