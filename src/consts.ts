// The settings each project makes its own. Skills and tests edit these lines
// as text, so keep one `export const` per name and plain literal values.

/**
 * What the site is called. Tabs and search results show it after each page's
 * own title (`About | Trix Framework`), and link previews as `og:site_name`.
 */
export const SITE_NAME = "Ground Zero Cars";

/** What a page says about itself when it gives no description of its own. */
export const SITE_DESCRIPTION =
  "Checked, honestly priced pre-owned cars in Golaghat, Assam. Flood-free checks, RC transfer handled, fixed fair prices and exclusive new-car offers for Ground Zero members.";

/**
 * Replace before launch: every absolute URL the build writes starts from this
 * origin, from canonical links and `og:image` to the sitemap and JSON-LD.
 * While its host still contains `example.`, `npm run seo -- --production`
 * fails.
 */
export const SITE_URL = "https://groundzerocars.example.com"; // TODO: final domain

/**
 * The site's language as a BCP 47 tag: `<html lang>`, `og:locale`, and how
 * dates and numbers are written unless a component is told otherwise.
 */
export const SITE_LOCALE = "en-IN";

/** Where the organization is found elsewhere, listed as `sameAs` in JSON-LD. */
export const SITE_SOCIALS: string[] = [
  "https://www.instagram.com/ground0cars/",
];

/**
 * BaseHead marks these routes `noindex, nofollow`, and the sitemap filter in
 * `astro.config.mjs` leaves them out; `seo.ts` evens out the slashes at both
 * ends of each entry before comparing.
 */
export const NOINDEX_ROUTES: string[] = ["/404", "/style-guide", "/components"];

/**
 * `light` or `dark` holds the whole site in that mode. `auto` follows the
 * visitor's system, remembers what they pick with `ThemeToggle`, and sets it
 * from a small inline script before the page first paints.
 */
export const COLOR_MODE: "light" | "dark" | "auto" = "auto";

/**
 * With `COLOR_MODE` `auto`: the mode a first-time visitor sees. `system`
 * follows their device (Trix's default); `light` or `dark` opens the site in
 * that mode until they pick another with `ThemeToggle`, which is remembered.
 * Ground Zero Cars opens light (owner's decision, 5 Dec 2026).
 */
export const DEFAULT_MODE: "system" | "light" | "dark" = "light";

/**
 * Puts a Content Security Policy on every page. Before turning it on, give
 * `security.csp` in `astro.config.mjs` a `scriptDirective` whose `resources`
 * hold `'self'` and each third-party script's origin. Astro's
 * `<ClientRouter />` stops working under it.
 */
export const CSP: boolean = false;
