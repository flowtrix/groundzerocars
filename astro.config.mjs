// @ts-check
import { fileURLToPath } from "node:url";
import { defineConfig, fontProviders } from "astro/config";
import sitemap from "@astrojs/sitemap";
// Relative, with the extension: no alias exists yet while Astro loads this.
import { CSP, SITE_URL } from "./src/consts.ts";
import { isNoindexRoute } from "./src/utils/seo.ts";
import { generate } from "./scripts/tokens.ts";

// Code points each Inter file covers. The built @font-face rules list them in
// this order. Astro types unicodeRange as a non-empty tuple, which a plain
// array literal isn't, so each list says so.
/** @type {[string, ...string[]]} */
/** @type {[string, ...string[]]} */

// Keeps the files computed from tokens.css and themes.css current: once as
// any command starts, and again whenever either is saved under `astro dev`.
/** @type {import("astro").AstroIntegration} */
const tokens = {
  name: "trix-tokens",
  hooks: {
    "astro:config:setup": ({ config, updateConfig, logger }) => {
      const root = fileURLToPath(config.root);
      const regenerate = () => {
        const rewritten = generate(root);
        if (rewritten.length > 0)
          logger.info(`regenerated ${rewritten.join(", ")}`);
      };
      regenerate();
      updateConfig({
        vite: {
          plugins: [
            {
              name: "trix-tokens",
              // The path arrives with forward slashes on every platform.
              handleHotUpdate({ file }) {
                if (
                  file.endsWith("src/styles/tokens.css") ||
                  file.endsWith("src/styles/themes.css")
                )
                  regenerate();
              },
            },
          ],
        },
      });
    },
  },
};

export default defineConfig({
  // A preview build (GitHub Pages) passes its own origin and sub-path;
  // scripts/pages-base.mjs then points the hand-written links at it.
  site: process.env.SITE_URL ?? SITE_URL,
  base: process.env.BASE_PATH ?? "/",
  // Every internal link, on hover or focus. `prefetch: true` on its own only
  // covers links that carry data-astro-prefetch. In a browser that can, the
  // fetched page is prerendered too, so it opens at once; others only fetch
  // it.
  prefetch: { prefetchAll: true },
  experimental: { clientPrerender: true },
  // /about, served from about.html: the shape most site builders give their
  // URLs, so a migrated site's links keep working with no redirect. Moving a
  // site whose URLs end in a slash? Use trailingSlash: "always" together with
  // build: { format: "directory" }.
  trailingSlash: "never",
  build: { format: "file" },
  // Tokens first, so they're regenerated before anything else reads them.
  integrations: [
    tokens,
    sitemap({ filter: (page) => !isNoindexRoute(new URL(page).pathname) }),
  ],
  fonts: [
    {
      // General Sans (Indian Type Foundry, via Fontshare; ITF Free Font
      // License, commercial use allowed). One family for text and headings.
      name: "General Sans",
      cssVariable: "--font-general-sans",
      provider: fontProviders.fontshare(),
      weights: [400, 500, 600, 700],
      styles: ["normal", "italic"],
      fallbacks: ["Arial", "sans-serif"],
    },
  ],
  // Off until CSP in src/consts.ts is true. Then the policy admits the site's
  // own scripts and stylesheets, Astro's by their hash, and the inline style
  // attributes components set from their props.
  security: {
    csp: CSP && {
      styleDirective: {
        resources: [
          { resource: "'self'", kind: "element" },
          { resource: "'unsafe-inline'", kind: "attribute" },
        ],
      },
    },
  },
  // cssTarget lowers newer CSS, nesting included, for this browser. Keep its
  // line as it is: tests/scratch.ts finds it by its exact text. `exclude: 4`
  // is Lightning CSS's Features.DirSelector: lowered, `:dir(rtl)` becomes a
  // `:lang()` list that Chrome and Firefox reject, rule and all.
  vite: {
    build: { cssTarget: "safari15.4" },
    css: { lightningcss: { exclude: 4 } },
  },
});
