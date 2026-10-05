// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: 'https://dialoguecentre.eu',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  redirects: {
    // The English course moved under the /en/ section
    '/courses/course1_eng': '/en/courses/course1_eng',
  },
  i18n: {
    locales: ["sk", "en"],
    defaultLocale: "sk",
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
