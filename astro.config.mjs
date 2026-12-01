// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import node from "@astrojs/node";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://leonhebeisen.com",
  adapter: node({ mode: "standalone" }),
  vite: { plugins: [tailwindcss()] },
  integrations: [mdx(), react()],
  fonts: [
    // Redaction 50 and Tiny5 Duo: local woff2, subset to Latin (OFL, licences next to the files).
    {
      provider: fontProviders.local(),
      name: "Redaction 50",
      cssVariable: "--font-redaction",
      fallbacks: ["serif"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/redaction-50-regular.woff2"],
            weight: 400,
            style: "normal",
          },
          {
            src: ["./src/assets/fonts/redaction-50-bold.woff2"],
            weight: 700,
            style: "normal",
          },
        ],
      },
    },
    {
      provider: fontProviders.google(),
      name: "Inter",
      cssVariable: "--font-inter",
      styles: ["normal"],
    },
    // Pixel font for highlights only, not for small UI text.
    {
      provider: fontProviders.local(),
      name: "Tiny5 Duo",
      cssVariable: "--font-tiny5",
      fallbacks: ["monospace"],
      options: {
        variants: [
          {
            src: ["./src/assets/fonts/tiny5-duo-regular.woff2"],
            weight: 400,
            style: "normal",
          },
        ],
      },
    },
  ],
});
