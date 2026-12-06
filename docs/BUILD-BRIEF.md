# Ground Zero Cars — build brief (read fully before writing code)

A pre-owned car marketplace for Golaghat, Assam, plus a new-car partner offer
(Maruti Suzuki, member-only discount). Built on **Trix** (Astro framework by
Flowtrix). The owner is not compromising on design: every screen must feel like
a top global marketplace (Carvana, Spinny, Cars24, carwow, cinch) while keeping
everything Indian buyers expect. Mobile is the primary device.

Read, in this order: `AGENTS.md`, `TRIX.md`, `.agents/skills/trix-build/SKILL.md`,
then `PLAN.md` §3, §5 and §6 (business rules, page specs, Indian UX rulebook).

## Design direction (locked)

- **Feel:** modern, calm, confident, honest. Lots of white space, big photos,
  crisp type, generous radius, soft hairline borders, quiet shadows. Never
  "AI slop" (no gradient blobs, no emoji, no generic stock icons in coloured
  circles everywhere, no centred-everything). Never "old Indian dealer site"
  (no clutter, no blinking, no red/yellow shouting).
- **Brand:** Ground Zero greens from the logo + ink. Lime (`--accent-background`)
  is a highlight, used sparingly (one accent per view). Ink (black) is the
  primary button. WhatsApp green only for WhatsApp.
- **Type:** Archivo (display, `--secondary-family`) for headings and prices —
  tight tracking, heavy weight. Inter for body. The brand's italic is available
  (`font-style: italic` on Archivo) for one-word accents in big headlines only.
- **Light mode is the default**; dark mode must look equally good (test it:
  `node scripts/shot.ts <path> 390 --dark`).
- **Mobile-first, thumb-first:** primary actions within reach, tap targets
  ≥ 44px, sticky bottom action bar exists already (`MobileActionBar`, via
  `BaseLayout`'s `actionBar` prop). Test 390px and 1440px.
- **Indian conventions (non-negotiable):** prices via `formatLakh` /
  `formatINR` (₹4.85 Lakh, ₹4,85,000 — never Western grouping), EMI shown
  next to every price, km with Indian grouping, "1st owner" language, RTO
  code, Mfg vs Reg year, Indian document names (RC, Form 29/30/35, NOC, PUC),
  +91 phone fields with `inputmode="tel"`, discounts in ₹ never %.

## The system you build with (don't reinvent)

- **Tokens/themes:** `src/styles/tokens.css`, `src/styles/themes.css`. Theme
  roles available in every theme: `--background`, `--background-2` (white
  cards in light), `--background-3`, `--surface`, `--surface-2`, `--text`,
  `--text-2`, `--border`, `--border-strong`, `--heading-accent`,
  `--accent-background/-text` (lime), `--accent-soft-background/-text`,
  `--positive-text`, `--whatsapp-background/-text/-background-hover`,
  `--notice-*`, `--danger-*`, `--info-*`, `--sold-*`, `--overlay-background`,
  `--shadow-color`, plus Trix's `--button-*`, `--link-*`. Themes: `light`
  (default), `dark`, `brand` (deep forest green, lime buttons). Radius:
  `--radius-xsmall/small/main/large/xlarge/round`, `--card-radius`.
- **Trix components** (`docs/components.md`): Section, Row/Col, Grid,
  ContentWrapper, ButtonWrapper, Spacer, Heading, Paragraph, Eyebrow,
  RichText, Button, Card, Img, Video, Icon (Phosphor names), Accordion,
  Tabs, Slider, Modal, Dropdown, Marquee, **Filter/FilterField/FilterItem**,
  Form, Fieldset, Input, Textarea, Select, Choice, Range, Breadcrumbs, JsonLd.
- **Button** has `emphasis`: `primary` (ink), `secondary`, `accent` (lime),
  `whatsapp`; `size`: small/main/large; `block` for full width; put
  `<Icon name="whatsapp-logo" weight="fill" />` inside the label for icons.
- **Project components (shared, owned by the lead — do not edit; ask in your
  report if you need a change):**
  - `src/components/content/CarCard.astro` — `<CarCard car={entry} />`
    (variants `default`, `sold`; `fetchPriority`, `sizes`, `headingTag`).
  - `src/components/content/CarVisual.astro` — car photo or drawn placeholder.
  - `src/components/content/MobileActionBar.astro`, `global/Nav.astro`,
    `global/Footer.astro`, `global/NavBanner.astro`, `layouts/BaseLayout.astro`.
- **Data layer — read content ONLY through `src/utils/content.ts`**
  (`getSettings`, `getCars`, `getStock`, `getSold`, `getFeaturedCars`,
  `carFacts`, `carName`, `carUrl`, `carEnquiry`, `getFeatures`, `getPartner`,
  `getNewCars`, `getSections`, `getSection`, `getSectionItems`, `getFaqs`,
  `getTestimonials`, `whatsappHref`, `telHref`, `displayPhone`, `emiFor`).
  Money/number helpers: `src/utils/inr.ts`. Never call `getCollection` in a
  page. If you need a new query, add it in a new file `src/utils/<area>.ts`.
- **Content is CMS-driven** (`src/content/**`, schema in
  `src/content/collections.ts`, seed in `cms/seed/groundzero.ts`). Every
  user-visible string that an owner would want to change belongs in content
  (settings, sections, section items, faqs…), not hard-coded — except UI
  microcopy (labels, button verbs). Don't edit the generated `src/content/**`
  files; if you need a new content field, describe it in your report.
- **Sections:** a section entry has `component` + `variant` + `theme`; the
  home page renders `getSections("home")` through a registry
  (`src/components/content/SectionRenderer.astro`, built by the home agent).

## Rules (Trix — `npm run check` enforces several)

- No px (use rem/em/ch), no hex in components, no hand-written clamp(), only
  the three breakpoints `@media (width >= 30rem | 48rem | 62rem)`, nested in
  the rule they change. Tokens/roles only — never a palette swatch in a
  component (`--brand-300` etc. are for themes.css only; exceptions already in
  shared components are the lead's call).
- Component CSS in the component's own `<style is:global>` inside
  `@layer components`; root class ends `_wrap`, children `family_purpose`,
  variants are one extra class. **No `<style>` in `src/pages`.**
- Pages compose from Section → layout → content components. A bespoke
  component only for CSS/script tied to one block (name: role then variant,
  in `src/components/content/`).
- Behaviour is our own code (no libraries). Scripts use `mount` from
  `@/utils/mount.ts`. State in the URL. Works without JS where possible.
- `.sr-only` inside a flex/grid row with `gap` shifts the row in Chrome —
  keep screen-reader-only text outside gapped rows.
- Images: `Img`/`CarVisual`, always alt (or omit for decoration).
- Accessibility: WCAG 2.2 AA, real `<table>` for tabular specs, labelled
  forms, focus visible, reduced motion respected.

## Working in parallel

- The dev server is ALREADY running at http://localhost:4321 (do not stop or
  restart it, do not run `npm run build` or `npm run dev`). It hot-reloads.
- Check your pages: `curl -s -o /dev/null -w "%{http_code}" localhost:4321/<path>`;
  errors: `npx astro dev logs | tail -40`.
- **Look at your work**: `node scripts/shot.ts <path> 390 --full` and
  `node scripts/shot.ts <path> 1440 --full` (and `--dark`), then Read the PNG
  under `.trix/shots/`. Large full-page PNGs: crop with
  `sips -c <h> <w> --cropOffset <y> <x> in.png --out out.png`. Iterate until
  it looks like a top global marketplace. Check every page at 390 and 1440.
- Lint: `node scripts/conventions.ts` (fast). Don't run `npm run check`
  (the lead runs it at the end).
- Edit only the files you own (listed in your task). Name your new components
  with your area's prefix to avoid collisions.
- Use Indian-English copy, warm and plain. Assamese/Hindi not needed yet.

## Real business facts

Ground Zero Cars, Golaghat, Assam · Call/WhatsApp 86387 73037 · Instagram
@ground0cars · Tagline "The car you wish, the car you get." · Real stock:
2019 Swift LXI, 2013 Swift Dzire VXi, 2023 MG Hector Plus (6-seater diesel),
2021 Creta (sold/delivered). Other cars are `demo: true` placeholders (keep
them visible; they show the filters). Prices are placeholders until the owner
confirms (`priceConfirmed: false`). Partner: an authorised Maruti Suzuki Arena
dealer in Golaghat; never use the Maruti Suzuki logo; say "Ground Zero Cars is
an independent referral partner".

## /cars URL contract (shared by the listing, home page, SEO pages and links)

Updated 2026-12-06: no EMI; `brand` replaces `make`/`model`; price, year and km are ranges. Also `tag` (popular filters), `ncap` (crash-test stars).

The listing page's `Filter` has **no `id`**, so each field's URL key is its
field name. Every link into the listing uses exactly these keys and values:

| Key                      | Values                                                                                                                                                                                                                                                                                                    | Example                                            |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `search`                 | free text (make, model, variant)                                                                                                                                                                                                                                                                          | `/cars?search=swift`                               |
| `price-from`, `price-to` | price in rupees (either end optional)                                                                                                                                                                                                                                                                     | `/cars?price-from=300000&price-to=500000`          |
| `brand`                  | a make (`Hyundai`) or make + model (`Maruti Suzuki Swift`), repeatable, any of them                                                                                                                                                                                                                       | `/cars?brand=Hyundai&brand=Maruti+Suzuki+Swift`    |
| `body`                   | `hatchback`, `sedan`, `compact-suv`, `suv`, `muv`                                                                                                                                                                                                                                                         | `/cars?body=suv`                                   |
| `fuel`                   | `petrol`, `diesel`, `cng`, `electric`                                                                                                                                                                                                                                                                     | `/cars?fuel=diesel`                                |
| `transmission`           | `manual`, `amt`, `automatic`                                                                                                                                                                                                                                                                              |                                                    |
| `owners`                 | `1`, `2`, `3` (3 = 3rd or more)                                                                                                                                                                                                                                                                           | `/cars?owners=1`                                   |
| `km-to`                  | most km driven (number)                                                                                                                                                                                                                                                                                   | `/cars?km-to=50000`                                |
| `seats`                  | `5`, `6`, `7`                                                                                                                                                                                                                                                                                             | `/cars?seats=7`                                    |
| `year-from`, `year-to`   | manufacturing year                                                                                                                                                                                                                                                                                        | `/cars?year-from=2019`                             |
| `sort`                   | `listed-desc` (default), `price-asc`, `price-desc`, `km-asc`, `year-desc`                                                                                                                                                                                                                                 |                                                    |
| `colour`                 | `colourFamily`: `white`, `silver`, `grey`, `black`, `red`, `blue`, `brown`, `yellow`, `green`, `orange`, `other`                                                                                                                                                                                          | `/cars?colour=white`                               |
| `feature`                | feature ids, a car must have **all** chosen: `sunroof`, `rear-camera`, `rear-parking-sensors`, `touchscreen`, `android-auto`, `alloy-wheels`, `climate-control`, `cruise-control`, `keyless-entry`, `push-start`, `six-airbags`, `captain-seats`, `leather-seats`, `connected-car`, `led-lamps`, `isofix` | `/cars?feature=sunroof&feature=rear-camera`        |
| `airbags`                | `2`, `4`, `6` (6 = 6 or more)                                                                                                                                                                                                                                                                             | `/cars?airbags=6`                                  |
| `engine`                 | `ENGINE_BANDS[].id` (`src/utils/listing.ts`): `under-1000`, `1000-1200`, `1200-1500`, `1500-2000`, `2000-plus` (cc)                                                                                                                                                                                       | `/cars?engine=1200-1500`                           |
| `mileage`                | at least, km/l: `15`, `18`, `20`, `25` (one value)                                                                                                                                                                                                                                                        | `/cars?mileage=20`                                 |
| `power`                  | `POWER_BANDS[].id`: `under-80`, `80-110`, `110-150`, `150-plus` (PS)                                                                                                                                                                                                                                      | `/cars?power=110-150`                              |
| `emission`               | `bs3`, `bs4`, `bs6`, `bs6-2` (BS6 Phase 2)                                                                                                                                                                                                                                                                | `/cars?emission=bs6`                               |
| `drivetrain`             | `fwd`, `rwd`, `awd`, `4wd`                                                                                                                                                                                                                                                                                | `/cars?drivetrain=4wd`                             |
| `registration`           | `assam`, `other-state`                                                                                                                                                                                                                                                                                    | `/cars?registration=assam`                         |
| `rto`                    | RTO code as written: `AS-05`, `AS-03`, `WB-02` …                                                                                                                                                                                                                                                          | `/cars?rto=AS-05`                                  |
| `insurance`              | `comprehensive`, `third-party`, `valid-6m` (valid 6+ months); a car must match **all** chosen                                                                                                                                                                                                             | `/cars?insurance=comprehensive&insurance=valid-6m` |
| `score`                  | Ground Zero Checked score, at least: `9`, `8`, `7` (one value)                                                                                                                                                                                                                                            | `/cars?score=8`                                    |
| `status`                 | `available`, `booked`                                                                                                                                                                                                                                                                                     | `/cars?status=available`                           |
| `deal`                   | `price-drop` (original price above today's)                                                                                                                                                                                                                                                               | `/cars?deal=price-drop`                            |
| `wheels`                 | `alloy`, `steel`                                                                                                                                                                                                                                                                                          | `/cars?wheels=alloy`                               |
| `service`                | `authorised`, `mixed`                                                                                                                                                                                                                                                                                     | `/cars?service=authorised`                         |

Keys listed as repeatable (and every checkbox key) take several values, an
item matching any one, except `feature` and `insurance`, which need all.
The bands and labels live in `src/utils/listing.ts`; SEO landing pages
`/used-cars-under-{2,3,5,8}-lakh` and `/used-cars-in-golaghat` list a preset
subset with the same filters.
