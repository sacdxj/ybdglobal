import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import indexableSitemap from './scripts/indexable-sitemap.mjs';
import imageDimensions from './scripts/image-dimensions.mjs';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://ybdglobal.com',
  integrations: [tailwind(), imageDimensions(), indexableSitemap()],
  redirects: {
    '/products/hdmi-cables/usb-c-to-dp-8k-60hz-cable/': '/products/displayport-cables/usb-c-to-dp-8k-60hz-cable/',
    '/products/hdmi-cables/hdmi-2-1-cable/': '/products/hdmi-cables/',
    '/products/hubs-docking/multiport-usb-c-hub/': '/products/hubs-docking/',
    '/products/hdmi-cables/wii-to-hdmi-1080p-adapter/': '/products/hdmi-cables/',
    '/products/hdmi-cables/hdmi-to-vga-1080p-adapter/': '/products/hdmi-cables/',
    '/products/hdmi-cables/rj45-1080p-hdmi-extender-cat5e-cat6-30m/': '/products/hdmi-cables/',
    '/products/chargers/bt50-car-fm-transmitter-charger/': '/products/chargers/',
    '/products/chargers/dual-usb-31a-bt53-fm-transmitter-car-charger/': '/products/chargers/',
    '/products/chargers/star-smart-car-charger-15w-bt-wireless/': '/products/chargers/',
    '/products/usb-cables/1m-usb-to-l-2a-fast-charging-iphone-cable/': '/products/usb-cables/',
    '/products/usb-cables/usb4-140w-20gbps-full-function-cable/': '/products/usb-cables/',
  },
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    }
  },
  compressHTML: true,
  build: {
    format: 'directory',
    assets: '_assets',
    inlineStylesheets: 'always'
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          assetFileNames: 'assets/[hash][extname]'
        }
      },
      cssCodeSplit: true,
      minify: 'esbuild'
    }
  }
});
