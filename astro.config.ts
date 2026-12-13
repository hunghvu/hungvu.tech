import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { transformerLineNumbers } from "./src/utils/line-numbers";

// https://astro.build/config
export default defineConfig({
  site: "https://hungvu.tech",
  integrations: [mdx(), sitemap()],
  prefetch: {
    prefetchAll: true,
  },
  compressHTML: true,
  markdown: {
    shikiConfig: {
      theme: "github-dark-dimmed",
      transformers: [transformerLineNumbers],
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Geist Sans",
      cssVariable: "--font-geist-sans",
      options: {
        variants: [
          {
            weight: 400,
            style: "normal",
            src: ["@fontsource/geist-sans/files/geist-sans-latin-400-normal.woff2"],
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
