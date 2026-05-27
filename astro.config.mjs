import { defineConfig, fontProviders } from "astro/config";
import icon from "astro-icon";

export default defineConfig({
  site: "https://fireproof.website",
  integrations: [icon()],
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: "Rubik",
        cssVariable: "--font-brand",
        weights: [400, 500, 700],
      },
      {
        provider: fontProviders.google(),
        name: "Inter",
        cssVariable: "--font-body",
        weights: [400, 700],
      },
    ],
  },
});
