import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";
import reveal from "astro-reveal";

export default defineConfig({
  site: "https://astro-reveal.dev",
  integrations: [tailwind(), reveal(), sitemap()],
});
