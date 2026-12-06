# Content model & connecting a CMS

The site is **CMS-agnostic**. Every editable thing is described once, in a
neutral shape, and every page reads content through one access layer. Choosing
a CMS (Sanity, BetterCMS, Contentful, Storyblok, Payload, Strapi, Webflow…)
later means swapping where the content is _loaded from_: no page or component
changes.

```
cms/seed/groundzero.ts      ← the content model (collections, fields, types) + seed content
        │  npm run content
        ▼
cms/seed/groundzero.json    ← Trix's common CMS shape (src/utils/cms/model.ts → CmsExport)
        │  scripts/cms/import.ts json → scripts/cms/write.ts
        ▼
src/content/<collection>/*.md + src/content/collections.ts (zod schemas, generated)
        │  Astro content layer (loader per collection)
        ▼
src/utils/content.ts        ← the ONLY place pages read content from
        ▼
pages & components (src/pages, src/components/content)
```

## Today: files in the repository

`npm run content` regenerates `src/content/**` and the typed schemas from the
seed. Images in `cms/media/` are copied to `src/assets/cms/<collection>/` and
optimised by Astro (AVIF/WebP, responsive sizes).

Replacing a photo under the same file name: `write.ts` keeps an image it has
already copied, so also delete the old copy in `src/assets/cms/<collection>/`
(or give the new photo a new name) before `npm run content`.

To change content now: edit `cms/seed/groundzero.ts` (or the generated
Markdown in `src/content/` directly — but the next `npm run content` overwrites
it), then `npm run content`.

## Collections

| Collection       | Key            | Kind                  | What it holds                                                                                                                                     |
| ---------------- | -------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Settings         | `settings`     | singleton (`site`)    | business name, phone, WhatsApp, address, hours, socials, announcement bar, EMI defaults, token amount, founder, rating                            |
| Navigation       | `navLinks`     | list                  | header and footer links (`location`: header, footer-buy, footer-company, footer-help), order, badge                                               |
| Car features     | `features`     | taxonomy              | feature name, group (safety/comfort/technology/exterior), icon                                                                                    |
| Cars             | `cars`         | routed `/cars/<slug>` | the inventory — see the field list below                                                                                                          |
| New-car partners | `partners`     | list                  | brand, channel, dealer, offer headline, member benefit, validity, terms (body)                                                                    |
| New car models   | `newCars`      | list → `partners`     | model, channel (Arena/Nexa), body type, ex-showroom from/to, fuels, member benefit                                                                |
| Testimonials     | `testimonials` | list → `cars`         | name, town, car, quote, rating, photo                                                                                                             |
| FAQs             | `faqs`         | list                  | question (title), answer (body), category, order                                                                                                  |
| Page sections    | `sections`     | page builder          | `page`, **`component`** (block id), **`variant`**, `theme`, `order`, `enabled`, eyebrow/heading/subheading, image, two buttons, `limit`, `filter` |
| Section items    | `sectionItems` | list → `sections`     | repeated items inside a section: steps, reasons, stats (title, text, icon, value, image, link)                                                    |

### Page sections: component ids and variants

A page is an ordered list of section entries. `component` names the block
that renders it (registry: `src/components/content/SectionRenderer.astro`);
`variant` picks its layout; `theme` its colours (`inherit`, `light`, `dark`,
`brand`). Editors can reorder (`order`), hide (`enabled`), rewrite and restyle
sections without a developer.

Component ids: `hero`, `trust-strip`, `budget-browser`, `brand-browser`, `body-type-browser`,
`featured-cars`, `why-us`, `partner-offer`, `how-it-works`, `sold-strip`,
`testimonials`, `founder`, `sell-cta`, `faq`, `stats`, `cta-banner`.
Variants: `default`, `split`, `centered`, `compact`, `dark`, `brand`,
`cards`, `steps`, `checklist` (each block documents which it supports).

- `hero` — search-led: `heading`, `subheading` (one line after the stock
  count), `buttonLabel`/`buttonHref` (the member-offer banner),
  `button2Label`/`button2Href` (the sell-your-car banner).
- `brand-browser` — a tile per make in stock with its logo and count, linking
  to `/cars?brand=<Make>`; `limit` caps the makes (default 12). Variants
  `default` (grid) and `compact` (one swipeable row on phones). Logos are
  `src/assets/brands/<make-slug>.svg`.
- `why-us` variant `checklist` — a real car's inspection report beside the
  section's items as a list.

In a CMS this maps to a **page document with an array of section blocks**
(Sanity: `array` of object types; BetterCMS/Storyblok: blocks/components;
Contentful: references to section entries). Our flat `sections` +
`sectionItems` collections are the normalised form of the same thing.

### Car fields

`stockId`, `status` (available/booked/sold), `make` (enum), `model`,
`variant`, `mfgYear`, `regYear`, `regMonth`, `price`, `originalPrice`
(price-drop badge), `priceConfirmed`, `km`, `fuel`, `transmission`, `owners`,
`bodyType`, `seats`, `colour`, `engineCc`, `powerPs`, `mileageKmpl`, `rto`,
`rtoCity`, `registrationState` (assam/other-state → NOC), `insuranceType`,
`insuranceValidTill`, `ncbTransferable`, `hypothecationCleared`, `floodFree`,
`accidentFree`, `odometerVerified`, `serviceRecords`, `spareKey`,
`inspectionScore` + five category scores + `inspectionNotes`, `features`
(→ features), `highlights`, `founderNote`, `cover`, `photos`, `videoUrl`,
`featured`, `listedOn`, `soldOn`, `soldToCity`, `demo`, `summary`, body =
description, `seo` {title, description, image}.

Field types follow `src/utils/cms/model.ts` (`text`, `richtext`, `image`,
`images`, `link`, `email`, `phone`, `number`, `boolean`, `date`, `option`,
`reference`, `references`, `video`) — every headless CMS has an equivalent.

## Connecting a headless CMS later

Pick one of two routes (Trix's `/trix-cms` skill has the full procedure):

1. **Headless, live at build** — each collection in
   `src/content/collections.ts` gets `loader: cmsLoader({ source: … })`
   (`src/utils/cms/loader.ts`). Sanity is built in
   (`source: "sanity", projectId, dataset`); any other CMS is one small
   fetcher that returns the common shape (`CmsExport`) — the same keys as the
   seed. Publishing in the CMS triggers a Cloudflare deploy hook.
2. **Import once, keep files** — export from the CMS to the common JSON shape
   and run `scripts/cms/import.ts json` + `write.ts`, exactly as
   `npm run content` does today.

Either way, keep **the same collection keys and field keys** as the seed; the
schemas, `src/utils/content.ts` and every page then work unchanged.

### Sanity

After `npm run content` (which writes `.trix/cms/json.json`),
`node scripts/cms/convert.ts sanity --input .trix/cms/json.json --schema studio/schemaTypes/groundzero.ts`
writes the Sanity Studio schema for this model and `.trix/cms/sanity.ndjson`
(the documents, for `sanity datasets import`); then switch the collections to
`cmsLoader({ source: "sanity", … })` (details:
`.agents/skills/trix-cms/references/headless-cms.md`).

### BetterCMS (or any other)

Model each collection above as a content type/template with the same field
keys and types, the `sections` page builder as a block/component list with
`component` and `variant` fields, then add a fetcher returning `CmsExport`
(or use its export + `import.ts json`).

## Placeholders to replace before launch

- Cars with `demo: true` (no photos) and every `priceConfirmed: false` price.
- Partner terms (`termsConfirmed: false`) and member benefit amounts.
- Settings: founder name, email, exact address and map pin, ratings, deliveries count.
- Testimonials marked `demo: true`.
