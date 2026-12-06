# Project record

Say three old blog URLs must keep answering, because a supplier's printed
catalogue links to them. The redirects are in the code; the reason, and the
rule that they stay, are not. Facts of that kind are kept in this record. It is
the project's shared memory: the work spans many sessions, and changes hands
among people and agents. Its reader is whoever takes the project on next (the
owner, a designer, a developer, or an agent with no history), and that reader
has only the code and this record.

So **look here first**, and **keep it up to date as the work moves**. Enter each
answer as soon as it arrives, with its date; a field nobody has settled yet
keeps its `—`. The project owns this record, and upgrading Trix leaves it alone.

## Project

- **Name** — What is the site called? Ground Zero Cars (pre-owned cars, Golaghat, Assam) — 2026-12-05
- **Owner / who decides** — Who owns it, and who has the final say? The founder of Ground Zero Cars; build run by Himanshu (Flowtrix) — 2026-12-05
- **Production domain** — Which domain does it go live on? (`SITE_URL` in
  `src/consts.ts` holds the same.) — not chosen yet (placeholder groundzerocars.example.com)
- **Hosting** — Where will it be hosted? Cloudflare (wrangler.jsonc) — 2026-12-05
- **Started from Trix** — Which Trix version and commit did it start from?
  (`package.json` → `trix` keeps the same stamp: `version`, `commit`,
  `created`.) — v1.1.1, 6d2c9e4, 2026-12-05

## Sources

- **Live URL** — Where does the old site still run? Pages are checked against
  it right up to cutover. —
- **Platform** — What does `scripts/measure/inventory.ts` report the source is
  built on: Webflow, Framer, WordPress or something else? —
- **Built with** — Which CSS framework and libraries did the source turn out to
  use? —
- **Code export** — Where on disk is the extracted export? —
- **Design file** — What is the Figma link? —
- **Content export** — Where are the CMS CSV files, the WordPress WXR export or
  the Framer CMS CSV files? —
- **301 redirects** — Where is the redirect list the platform exported? —
- **Platform IDs** — Which identifiers will an API ask for, such as a project
  ID or a form's ID? —

## Design system

`/trix-style-guide` fills this in. The source's names for things are recorded
here and nowhere else; the code uses Trix's names.

- **Fluid range** — Which `--viewport-min` and `--viewport-max` were chosen,
  and the reason? —
- **Fonts** — Which family, which files, which variable axes, and what is
  preloaded? General Sans (Indian Type Foundry, Fontshare provider, ITF Free Font License — commercial use allowed), 400/500/600/700 + italics, one family for text and headings (`--secondary-family: var(--primary-family)`). Trim measured 2026-12-06: 0.333em / 0.385em.
- **Text styles** — Which Trix slot did each source style go to? One line per
  style. —
- **Spacing** — What is the scale, with each step's name in the source? —
- **Section space** — Which source name became which Trix name? —
- **Radius** — Which source name became which Trix name? —
- **Palette** — What are the colour ramps, and what part did each play in the
  source? From the logo: brand greens #4DAA08 (logo), #81ED3D (lime highlight). Since 2026-12-06: cool slate neutrals (#f5f7f9 → #0c0f13) and a deep ink #0f1419 for primary actions; green = brand/positive, lime = small accents only, WhatsApp green = chat only, red = price drops/errors, amber = on hold. Make colours `--make-*` (logos in their own colours), fuel colours `--fuel-*`, `--star`. Buttons and tags are rounded rectangles (radius-small / radius-xsmall), cards radius-main.
- **Themes** — Which `.theme-*` class does each of the source's section
  variants map to? light (default, off-white page, white surfaces, ink buttons), dark (lime buttons), brand (deep forest green, lime buttons). Extra roles: surface, border-strong, accent, accent-soft, positive-text, whatsapp, notice, danger, info, sold, overlay, shadow-color.
- **Breakpoints** — How do the source's media queries land on
  `--breakpoint-*`? —
- **Component remaps** — Which library components had their spacing or radius
  references pointed at this project's scale? —
- **Quirks kept** — What did the source do that the rebuild keeps on purpose,
  and the reason for each? —
- **Verified** — When did `verify.ts` and `variables.ts` last run, and what did
  they report? —

## Migration

`/trix-migrate` fills this in.

- **CMS** — Which of the three: content collections in the repository, the old
  CMS kept as a headless source, or a new headless CMS? For a new one, which
  product, whose account, and which project and dataset? And the reason. Content collections in the repository for now, generated from a CMS-neutral seed (cms/seed/groundzero.ts → `npm run content`). Headless CMS (Sanity or BetterCMS) to be chosen later; same keys — see cms/README.md. 2026-12-05
- **Content freeze** — On what date does the old CMS stop taking edits? From
  then on the new CMS is the record, and nothing is imported again. —
- **Collections** — Where did each collection go, a route or a component? One
  entry each. —
- **List filters and sorts** — What can each list be filtered and sorted by? —
- **Forms** — Who receives each form when a visitor sends it, and where does the
  entry end up? —
- **Search** — What takes over from the platform's search, if anything? —
- **Animations** — What moved on the source, by what means, and what does Trix
  do in its place? —
- **Out of scope** — What was dropped, and what replaces it by agreement? —
- **Class map** — Which renamed classes are worth knowing about? (The full map
  is `.trix/class-map.md`.) —
- **Pages** — Where does each page stand: not started, pass 1, pass 2, done or
  signed off? —

## Decisions

Each decision on a line of its own, dated.

- 2026-12-05 — Site opens in light mode; dark via ThemeToggle (nav + footer). Added `DEFAULT_MODE` to src/consts.ts and taught BaseHead's colour-mode script and ThemeToggle to use it (framework change, keep on upgrade).
- 2026-12-05 — WhatsApp is the checkout: every car has a prefilled WhatsApp enquiry; sticky Call/WhatsApp bar on phones (MobileActionBar via BaseLayout `actionBar`).
- 2026-12-05 — Button gained `emphasis` "accent" and "whatsapp" and a `block` prop (library extension, keep on upgrade). NavBanner gained long/short wording.
- 2026-12-05 — Indian formatting rules in src/utils/inr.ts (₹ Lakh/Cr, en-IN grouping, EMI, budget/EMI/km bands). All pages read content via src/utils/content.ts only.
- 2026-12-05 — Pages are built from CMS section entries (component id + variant + theme) through SectionRenderer.
- 2026-12-05 — Forms have no backend yet: they open WhatsApp with the details. TODO: Cloudflare Worker /api/lead + Turnstile + D1.
- 2026-12-05 — No OEM logos (Maruti Suzuki) without written permission; text-only partner mentions with an independent-referral-partner disclaimer. (2026-12-06: maker logos are used only to identify makes in the brand filter and brand browser — nominative use, src/assets/brands.)
- 2026-12-06 — No EMI, loans or finance anywhere: Ground Zero doesn't offer them. /finance removed (301 → /cars).
- 2026-12-06 — Every car shows its earlier asking price struck through beside today's price (`originalPrice`). Demo cars get a stand-in 3–8 % above; for real cars it must be the owner's genuine earlier price.
- 2026-12-06 — Delivery only in the Northeast: PincodeCheck accepts pincodes starting 781–788 (Assam), 790–799 (Arunachal, Meghalaya, Manipur, Mizoram, Nagaland, Tripura), 737 (Sikkim); others get "only the Northeast for now" + register interest on WhatsApp.
- 2026-12-06 — Listing filters follow Spinny/Cars24/TrueCar: sidebar on desktop, tabbed full-screen sheet on phones; brand + model in one key (`brand`), price as a range (`price-from/-to`), year and km as ranges. URL contract in docs/BUILD-BRIEF.md.
- 2026-12-06 — No shortlist/wishlist for now.
- 2026-12-06 — Car photos are never copied from Cars24/Spinny or other dealers. Demo listings use freely licensed Wikimedia Commons photos, credited on the car page and labelled representative; cards show studio cut-outs (macOS Vision subject lift).
- 2026-12-06 — Filter sidebar: no pincode box (delivery check stays on car pages); one "Search filters" box finds any option across every group, with Expand/Collapse all beside it on desktop. Brand list shows every make (no Popular/All tabs). Body types and seats carry plain outline drawings at the row's right, like brand logos; no tinted icon tiles.
- 2026-12-06 — Sticky nav is solid (page colour), never translucent. Theme toggle sets light explicitly, so a dark-mode computer can still switch back to light.
- 2026-12-06 — Preview deploys to GitHub Pages (flowtrix/groundzerocars, noindex) via .github/workflows/pages.yml; scripts/pages-base.mjs prefixes links for the /groundzerocars/ sub-path. Production stays Cloudflare.

## Still open

Anything the owner has yet to answer, and every guess a skill made while
working unattended (a font, a derived mobile minimum, an accepted contrast
exception) until someone confirms it.

- Real prices for every car (all `priceConfirmed: false`), km for the Dzire, years/registration details.
- The original 14 demo listings (`demo: true`) to be replaced with real stock and photos.
- Partner dealer name, written member-benefit amounts and validity (`termsConfirmed: false`).
- Founder's name, email, exact address and Google Maps pin, opening hours, Google rating/review count, deliveries count.
- Testimonials are placeholders (`demo: true`) — collect real ones with permission.
- Production domain.
- The earlier (struck-through) price for each real car.
- 39 more demo listings (GZ-0116–0154) added 2026-12-06 with researched specs; prices are market estimates.
