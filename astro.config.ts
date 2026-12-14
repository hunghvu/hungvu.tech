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
      fallbacks: ["sans-serif"],
      options: {
        variants: [{ weight: "100 900", style: "normal", src: ["./node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2"] }],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Geist Mono",
      cssVariable: "--font-geist-mono",
      fallbacks: ["monospace"],
      options: {
        variants: [{ weight: "100 900", style: "normal", src: ["./node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2"] }],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Geist Serif",
      cssVariable: "--font-geist-serif",
      fallbacks: ["serif"],
      options: {
        variants: [{ weight: "400", style: "normal", src: ["./node_modules/geist/dist/fonts/geist-serif/GeistSerif-Regular.woff2"] }],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
