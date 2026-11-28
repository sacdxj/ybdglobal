import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { imageMetadata } from 'astro/assets/utils';

// Reserve the intrinsic aspect ratio without changing image files or CSS crops.
export default function imageDimensions() {
  return {
    name: 'local-image-dimensions',
    hooks: {
      async 'astro:build:done'({ dir, logger }) {
        const sizes = new Map();
        let count = 0;
        async function visit(folder) {
          for (const entry of readdirSync(folder, { withFileTypes: true })) {
            const file = new URL(entry.name + (entry.isDirectory() ? '/' : ''), folder);
            if (entry.isDirectory()) { await visit(file); continue; }
            if (!entry.name.endsWith('.html')) continue;
            let html = readFileSync(file, 'utf8');
            const replacements = new Map();
            for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
              if (/\swidth="/.test(tag) || /\sheight="/.test(tag)) continue;
              const src = tag.match(/\ssrc="([^"]+)"/)?.[1];
              if (!src?.startsWith('/') || src.startsWith('//')) continue;
              if (!sizes.has(src)) {
                const metadata = await imageMetadata(readFileSync(new URL(`.${src}`, dir)), src);
                sizes.set(src, { width: metadata.width, height: metadata.height });
              }
              const { width, height } = sizes.get(src);
              replacements.set(tag, tag.replace('<img', `<img width="${width}" height="${height}"`));
              count++;
            }
            for (const [before, after] of replacements) html = html.replaceAll(before, after);
            if (replacements.size) writeFileSync(file, html);
          }
        }
        await visit(dir);
        logger.info(`Added intrinsic dimensions to ${count} local image occurrences.`);
      },
    },
  };
}
