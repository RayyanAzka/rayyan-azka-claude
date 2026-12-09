import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://rayyanazka.github.io",
  base: "/rayyan-azka-claude",
  i18n: {
    locales: ["id", "en"],
    defaultLocale: "id",
    routing: { prefixDefaultLocale: false },
  },
});
