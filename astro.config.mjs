// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  site: 'https://miku.website',
  base: '/',
  adapter: cloudflare(),
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "/src/styles/variables" as *;\n`,
        },
      },
    },
  },
  fonts: [
    {
      name: "PixelCode",
      cssVariable: "--font-pixelcode",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/pixelcode.ttf"]
          }
        ]
      }
    },
    {
      name: "Unifont",
      cssVariable: "--font-unifont",
      provider: fontProviders.local(),
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/unifont.otf"]
          }
        ]
      }
    }
  ]
});