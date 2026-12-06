# Ground Zero Cars — Marketplace Plan

_Golaghat, Assam · Planning document · 5 Dec 2026 · Nothing is built yet_

---

## 1. What we're building, in one paragraph

A fast, mobile-first website where Ground Zero lists every pre-owned car it has in stock. Each car gets a full page with photos, specs, condition notes and documents status, and the listing page has Spinny/Cars24-style filters. There is no online checkout. Every page pushes the buyer to one of three actions: **WhatsApp**, **Call**, or **Enquiry form**. A second, smaller part of the site promotes the **new-car partnership** (Maruti Suzuki in Golaghat first) with an exclusive "Ground Zero Member" discount, shown through a site-wide announcement banner.

**Business lines**

1. **Pre-owned cars (main):** buy, recondition, resell with a margin.
2. **New-car partner discounts (secondary):** referral/partnership with local dealers. Ground Zero members get an extra discount.
3. **Later:** sell-your-car / trade-in, finance help, insurance, RC transfer help.

---

## 2. Market & competitor research

### 2.1 Who's already selling used cars to people in Golaghat

| Player                                                     | Type               | Local presence                                                       | What they do well                 | Where Ground Zero can beat them                                                 |
| ---------------------------------------------------------- | ------------------ | -------------------------------------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------- |
| **CarDekho / CarWale / CarTrade**                          | Listing portals    | About 75–160 Golaghat listings, mostly individuals and small dealers | Huge traffic, SEO, filters        | No accountability. The buyer deals with strangers and nobody inspects the cars. |
| **OLX Autos** (OLX classifieds)                            | Classifieds        | About 4,900 cars across Assam                                        | The habit: everyone checks OLX    | Scams, no inspection, poor photos, slow replies                                 |
| **Spinny**                                                 | Full-stack dealer  | Guwahati, mostly buying cars from sellers                            | Inspection, warranty, brand trust | Weak upper-Assam stock. Buyers must travel to Guwahati, about 280 km.           |
| **Cars24**                                                 | Full-stack dealer  | Lists Guwahati stock, hub details unclear                            | Finance, paperwork                | Same distance and personal-trust gap                                            |
| **Maruti Suzuki True Value**                               | OEM-certified used | Guwahati outlets                                                     | 376-point check, brand trust      | Higher prices, Maruti cars only                                                 |
| **Toyota U-Trust**                                         | OEM-certified used | First NE company-owned outlet in Guwahati                            | Brand trust                       | Premium pricing, Toyota cars only                                               |
| **Audi Approved Plus**                                     | Luxury used        | Guwahati                                                             | Luxury                            | Different segment                                                               |
| **Local dealers and brokers** in Golaghat, Jorhat, Dergaon | Offline            | Everywhere                                                           | Relationships                     | No online presence, no transparency                                             |

**Key insight:** organised players (Spinny, Cars24, True Value, U-Trust) are **concentrated in Guwahati**. Upper Assam (Golaghat, Jorhat, Dergaon, Bokakhat, Sarupathar, Numaligarh, Titabor) is served by portals and local brokers who give no trust guarantees. **That's the gap: "Spinny-level trust, but local, personal, and 10 minutes away."**

### 2.2 Market tailwinds

- India's used-car market is about **1.4× the new-car market** and growing **11–13% a year**. The organised segment is growing **20%+** (Autocar India × Spinny Used Car Study 2026).
- **Tier-2/3 cities drive about 62% of used-car demand** (Cars24 Gears of Growth 2025).
- Golaghat's buyers are **government employees, tea-estate staff, Numaligarh Refinery (NRL) employees and contractors, small business owners, and first-time car buyers.** Their typical budget is **₹2–7 lakh**, mostly Maruti, Hyundai, Tata and Mahindra.

### 2.3 New-car side

- Golaghat has **Maruti Suzuki Arena** dealers (directories list Progressive Motors, Rangajan Tinali, and R D Motors, Dergaon). The nearest **Nexa** outlets are in **Jorhat (Pulibor)**. Confirm which dealer your friend has partnered with, and whether the deal covers Arena only or Nexa too.

### 2.4 Research we still need to do (before or while building)

1. **Customer interviews (5–10 past buyers):** Why did they buy from him? What nearly stopped them? Where did they look first (OLX? Facebook?)
2. **Price benchmarking:** For each car in stock, check the same model/year/km on CarDekho, CarWale and OLX so his prices look fair.
3. **Search demand:** Check Google Keyword Planner or Search Console later for terms like _"second hand car Golaghat"_, _"used car Jorhat"_, _"used car under 3 lakh Assam"_.
4. **Competitor mystery-shop:** WhatsApp 3 local dealers and Spinny. Time their response and note what they ask for. Then design to beat that.
5. **Partnership terms:** Get the exact discount, eligible models, validity, and what proof a "member" shows at the showroom, all **in writing** from the dealer.

---

## 3. Business-consultant advice (the important bit)

### Trust is the product

Online used-car buyers fear five things: **tampered odometer, accident history, flood damage, pending loans/challans, and paperwork hassle.** Every one of these should be answered on the car page.

1. **"Ground Zero Checked" badge.** Define a simple inspection checklist (60–100 points to start). Publish it per car as a PDF or table. You don't need 376 points like True Value. You need to be honest and consistent.
2. **Flood-free declaration.** Assam floods every year. Say it explicitly: "_Not flood-affected. Checked for water ingress._" This is a hyper-local trust signal no national player highlights.
3. **Documents status block:** RC (original/duplicate), insurance validity, hypothecation cleared (Y/N), challans cleared, number of owners, service records available.
4. **Real photos, consistent angles.** Shoot 20–30 photos per car in the same spot, the same angles and good light. Show scratches honestly. Honest flaw photos _increase_ conversions.
5. **"Sold" portfolio as social proof.** Show every car he's already sold with "Delivered to … in Jorhat" style captions and, with permission, a photo of the happy buyer with the keys. This is his biggest asset right now.
6. **Founder face.** Put his photo, name and a 30-second video on the home and about pages. In a small town, people buy from _people_.

### Make WhatsApp the checkout

- Every car page gets a **sticky bottom bar on mobile: [WhatsApp] [Call] [Enquire]**.
- The WhatsApp link **pre-fills the message**: _"Hi, I'm interested in the 2019 Maruti Swift VXI (GZ-0123) — ₹4.85L. Link: …"_. He instantly knows which car it is.
- Use the **WhatsApp Business app** now (free): catalog, quick replies, labels such as _New lead, Test drive booked, Negotiating, Sold_. Move to the WhatsApp Business API only when volume needs it.
- **Reply within 5 minutes.** Speed to lead is the single biggest conversion lever for a small dealer.

### Ground Zero Membership (how to make it real)

- **Membership is free.** The buyer joins with name, phone and city, then gets a **Member ID** (e.g. `GZ-M-1042`) by WhatsApp or SMS.
- Members get the **exclusive new-car discount**, early access to new stock, and service/insurance perks later.
- **Why this matters:** it turns an announcement banner into a **lead database** he owns. Every new-car buyer becomes a future used-car seller (trade-in) or referrer.

### Supply is the real bottleneck

Used-car businesses run out of _good cars to sell_, not buyers. Add a **"Sell your car to Ground Zero"** page in phase 1 or 2 with a short form (model, year, km, photos), so the website sources inventory too.

### Pricing & negotiation

- Show a **firm price** plus a "Fair price — compare with market" note where it's true. People in Assam will negotiate anyway, but the anchor matters.
- Show an **EMI estimate** ("from ₹8,400/month") and tie up with 1–2 local finance partners (SBI, HDFC, Bajaj, Mahindra Finance, or the local bank branch he already knows). Most buyers in this bracket finance the car.

### Local marketing (cheap, high-impact)

- **Google Business Profile** (Golaghat) with photos and reviews. Ask every past buyer for a review.
- **Facebook Marketplace and Instagram reels** for each car (walkaround video), linking back to the car page.
- **Assamese + English** on the site (toggle). The Assamese script is covered by Noto Sans Bengali.
- **Bihu, Durga Puja and Diwali** offer campaigns. Most car purchases cluster around them.
- QR code stickers on cars at the lot, linking to that car's page.

### Legal / brand cautions

- **Don't use the Maruti Suzuki logo or brand assets without written permission** from the dealer/OEM. Use wording like _"Partner offer with [Dealer Name], Authorised Maruti Suzuki Arena dealer, Golaghat"_.
- Show discount amounts **only as confirmed in writing**, with a "T&C apply, valid till …" note.
- Add a privacy policy and get consent on forms (India's DPDP Act). Keep it simple, but have it.
- Don't publish full registration numbers or chassis numbers. Mask them (AS-05 •• ••23).

---

## 4. Site structure (sitemap)

```
/                              Home
/cars                          All pre-owned cars (listing + filters)
/cars/[slug]                   Car detail page  e.g. /cars/2019-maruti-swift-vxi-gz0123
/sold                          Sold portfolio / happy customers
/new-cars                      Partner hub (all partner dealers)
/new-cars/maruti-suzuki        Maruti Suzuki partner page (models + member discount)
/membership                    Join Ground Zero (get Member ID)
/sell-your-car                 Sell / trade-in form           (phase 2)
/finance                       EMI calculator + finance help  (phase 2)
/about                         Founder story, inspection process, why trust us
/contact                       WhatsApp / Call / Form / Map / hours
/used-cars-in-golaghat         Local SEO landing pages (also Jorhat, Dergaon,
/used-cars-in-jorhat             Bokakhat, Numaligarh …)
/used-cars-under-3-lakh        Budget SEO pages (3L / 5L / 8L)
/privacy  /terms
```

**Announcement banner** (all pages, dismissible): _"🎉 Ground Zero × Maruti Suzuki, Golaghat: Extra member-only discount on new cars → See offers"_. Clicking it opens **/new-cars/maruti-suzuki**, a real page and not a modal, because pages can be shared on WhatsApp and indexed by Google. Use a modal only for a quick "Join as member" form.

---

## 5. Key pages in detail

### 5.1 Home

1. Announcement banner (partnership)
2. Hero: _"Trusted pre-owned cars in Golaghat"_, a search bar (model or brand), and quick budget chips **Under 3L · 3–5L · 5–8L · 8L+**
3. Browse by body type (Hatchback, Sedan, SUV, MUV) and by brand logos
4. Latest arrivals (6–8 cards)
5. Why Ground Zero: Checked, Flood-free, Paperwork handled, Finance help
6. New-car partner offer block
7. Sold portfolio strip plus Google reviews
8. Founder note
9. Sell your car CTA
10. Footer: WhatsApp, phone, address, map, hours, social links

### 5.2 Listing page (/cars) — filters

**Primary filters (always visible, or one tap away on mobile):**

- Budget (range slider + Lakh chips + **Total price ↔ EMI toggle**; see section 6.3)
- Brand → Model (dependent)
- Body type
- Fuel (Petrol / Diesel / CNG / EV)
- Transmission (Manual / AMT / AT)
- Year (min–max)
- Kilometres driven (ranges)

**Secondary filters:**

- Owners (1st / 2nd / 3rd+)
- Seats (5 / 7+)
- Colour
- Registration (AS-05 Golaghat, AS-03 Jorhat, other Assam, other state)
- Insurance valid (Y/N)
- Features (sunroof, touchscreen, rear camera, airbags 6+, alloys, cruise)
- Status (Available / Booked)

**Sort:** Newest, Price ↑↓, KM ↑, Year ↓

**UX rules:**

- Mobile has a **sticky "Filters (3)" + "Sort"** bar. Filters open in a bottom sheet with a live result count ("Show 14 cars").
- Filter state lives in the **URL** (`/cars?budget=0-500000&fuel=petrol`), so it's shareable on WhatsApp and the back button works.
- Removable active-filter chips above the results.
- Card: photo, title (Year Make Model Variant), price, EMI, 4 key specs (km · fuel · transmission · owner), "Checked" badge, and a quick WhatsApp icon.
- Empty state: "No cars match. WhatsApp us what you want and we'll find it." This turns a dead end into a lead.

### 5.3 Car detail page (/cars/[slug]), the most important page

1. Gallery: swipeable, full-screen, with photo categories (Exterior / Interior / Engine / Flaws)
2. Title, price in Lakh (see section 6.2), EMI estimate + calculator (section 6.4), a "Booked" status if applicable, and the car ID
3. Key specs grid: Year, KM, Fuel, Transmission, Owners, Registration (RTO), Insurance till, Colour
4. **Ground Zero Checked report**: summary score plus expandable sections (Engine, Body, Electricals, Tyres, Interior), and the **flood-free declaration**
5. Documents status block
6. Features list (grouped)
7. Seller note from the founder: "Why I like this car"
8. Optional walkaround video (YouTube embed, loaded only when tapped)
9. Similar cars
10. **Sticky bottom bar: WhatsApp (pre-filled) · Call · Enquire**
11. Structured data (`schema.org/Car` + `Offer`) for Google rich results

### 5.4 Contact page

- Three big buttons: **WhatsApp us**, **Call now** (`tel:` link), **Send a request**
- Form fields: name, phone, _interested car_ (auto-filled if they came from a car page, or picked from a dropdown of available cars), message, preferred time to call, consent checkbox. Protected by Cloudflare Turnstile (invisible anti-spam).
- Google Map embed (loads only when tapped), address, opening hours

### 5.5 New cars / partnership page

- Partner dealer card (name, address, "Authorised Maruti Suzuki Arena dealer")
- Model grid (Alto K10, S-Presso, Wagon R, Celerio, Swift, Dzire, Baleno*, Brezza, Ertiga, Fronx*…). *Nexa models apply only if the deal includes Nexa.
- Each model shows the ex-showroom range plus a **"Ground Zero member benefit: up to ₹X extra"** line
- CTA: **"Get my member discount"**. The form collects name, phone and model, issues a Member ID, and sends a WhatsApp to the friend and the buyer
- How it works: 1) Join free → 2) Get Member ID → 3) Visit the showroom with the ID → 4) Discount applied
- T&C and validity

---

## 6. India-specific UX: currency, budget filters & local buyer habits

Indian buyers think about car prices differently from Western shoppers. Spinny, Cars24 and CarDekho have trained them to expect certain conventions, and breaking those conventions makes a site feel "foreign" and less trustworthy. This section is the rulebook for every price, number and filter on the site.

### 6.1 What the research says

| Insight                                        | Data                                                                                                                                                                                                                                                            | What it means for us                                                                                                   |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| **Most buyers shop under ₹5 Lakh**             | About 80% of pre-owned buyers had a budget under ₹5 lakh (CarAndBike survey via Statista, 2021). The average used-car selling price in 2025 was about ₹5.47 lakh (Cars24 _Gears of Growth_).                                                                    | Budget chips must be fine-grained **below ₹5 Lakh** and coarser above it                                               |
| **EMI is the real budget**                     | **52% of used-car deliveries were financed in 2025**, up from 23% in 2024. Non-metro markets are **about 58%**, and the average EMI is **₹11,400/month** (Cars24 _Gears of Growth_ 2025). "The monthly instalment has become the primary affordability metric." | Show the EMI on every card and add a **"budget by EMI" filter**. It matters even more in Golaghat, a non-metro market. |
| **Trust signals now drive search**             | Pre-delivery inspection was researched by 1.7 lakh+ Indians in 2025, and buyers have moved "beyond features & price to inspections and trust signals" (Cars24).                                                                                                 | Inspection, owner count and documents belong in the filters and on the cards, not buried                               |
| **Buyers are need-driven**                     | 2025 buyers are "intentional and need-driven rather than waiting for discount windows" (Cars24)                                                                                                                                                                 | Clear specs and honest prices beat gimmicky "sale" banners                                                             |
| **Indian languages dominate**                  | **98% of Indian internet users (870 mn) use Indic languages.** 57% of urban users prefer vernacular content, and 1 in 5 use voice commands (IAMAI–Kantar _Internet in India 2024_).                                                                             | An Assamese toggle is a real advantage. Keep labels short and simple so they translate well.                           |
| **Rural/small-town = mobile + data-conscious** | Rural India is about 55% of internet users (488 mn) per IAMAI–Kantar                                                                                                                                                                                            | Light pages, no autoplay video, fast on cheap Android phones on prepaid data                                           |

### 6.2 Price display rules (the "₹ rulebook")

**1. Always use Indian digit grouping (lakh/crore), never Western grouping.**

| Value   | ✅ Correct | ❌ Wrong                           |
| ------- | ---------- | ---------------------------------- |
| 485000  | ₹4,85,000  | ₹485,000 · Rs 485000 · INR 485,000 |
| 1250000 | ₹12,50,000 | ₹1,250,000 · ₹1.25M                |
| 85000   | ₹85,000    | ₹85K                               |

**2. Use the short "Lakh" format on cards and headlines** (Spinny/CarDekho convention). Use the full grouped figure on the car detail page.

| Context                                | Format                             | Example                                     |
| -------------------------------------- | ---------------------------------- | ------------------------------------------- |
| Car card, hero price, WhatsApp message | `₹X.XX Lakh` (trim trailing zeros) | **₹4.85 Lakh**, **₹5 Lakh**, **₹12.5 Lakh** |
| Under ₹1 lakh                          | Full figure                        | **₹85,000**                                 |
| ₹1 crore and above (rare)              | `₹X.XX Cr`                         | ₹1.2 Cr                                     |
| Detail page, under the big price       | Full figure in grey                | ₹4,85,000                                   |
| Filter chips (tight space)             | `₹3–5 L`                           | ₹3–5 L                                      |
| EMI                                    | Full figure + "/month"             | ₹9,850/month                                |
| Discounts / savings                    | **₹ amount, never %**              | "Save ₹15,000", not "Save 3%"               |

**3. Spelling and symbols**

- Write **"Lakh"**, never "Lac", "lacs" or "lakhs" in the UI.
- Always use the **₹ symbol** (U+20B9), never "Rs." or "INR". Make sure the web-font subset **includes the ₹ glyph**. A missing glyph shows a box on some Android phones.
- Use Western digits (0–9) in Assamese mode too. People read prices in Western digits, and that's what dealers and banks use. Only the words translate: লাখ for Lakh, মাহে for "per month".

**4. Implementation note for developers.** `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })` gives correct grouping (₹4,85,000). **Don't rely on built-in "compact" notation** for Lakh/Cr, because it varies by browser. Write one tiny shared `formatPrice()` helper for the "₹4.85 Lakh" format and use it everywhere: cards, filters, OG images, WhatsApp messages and structured data.

```ts
// one source of truth for every price on the site
export function formatLakh(rupees: number): string {
  if (rupees >= 1_00_00_000) return `₹${trim(rupees / 1_00_00_000)} Cr`;
  if (rupees >= 1_00_000) return `₹${trim(rupees / 1_00_000)} Lakh`;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(rupees);
}
const trim = (n: number) => parseFloat(n.toFixed(2)).toString(); // 4.80 → "4.8", 5.00 → "5"
```

**5. Price honesty patterns that work in India**

- **Fixed "Best price" tag** instead of the word "Negotiable". "Negotiable" invites lowball offers. Buyers who want to haggle will anyway, on WhatsApp.
- **"Price dropped ₹20,000"** badge with the old price struck through, **only when it's true**. Indian buyers screenshot prices and compare.
- **"What's included" line under the price:** _RC transfer included · 1 free service · Insurance valid till Mar 2027_. Buyers mentally convert everything into a final "on-road" figure, so tell them up front.
- **Never hide the price** ("Call for price"). Nothing kills trust faster.

### 6.3 Budget filter design

**Budget chips (tuned for the ₹2–8 Lakh core).** Finer steps where most buyers are:

`Under ₹2 L` · `₹2–3 L` · `₹3–4 L` · `₹4–5 L` · `₹5–7 L` · `₹7–10 L` · `₹10 L+`

- Show a **live count on each chip**: "₹3–4 L (9)". Hide or disable chips with 0 cars.
- Re-tune the bands after 2–3 months of stock data. The chip boundaries should split inventory roughly evenly.

**Range slider + min/max dropdowns** (on desktop, and in the mobile filter sheet)

- **Steps:** ₹25,000 below ₹5 Lakh, ₹50,000 from ₹5–10 Lakh, ₹1 Lakh above ₹10 Lakh.
- **Labels in Lakh** ("₹3.5 Lakh"), never raw rupees.
- **Use dropdowns, not free-text inputs**, for min/max. Typing "500000" on a phone is error-prone, since counting zeros is hard. If typing is ever allowed, accept "5", "5L", "5 lakh" and "500000" as the same value.

**"Budget by: Total price | Monthly EMI" toggle.** This is the India-specific feature most local dealers don't have.

- EMI bands: `Under ₹8,000` · `₹8–12k` · `₹12–18k` · `₹18k+`. The national average is ₹11,400, which sits in the middle band.
- EMIs are calculated with the site's default assumptions (see 6.4) and labelled _"Indicative EMI"_.

**URL and SEO**

- Keep **raw rupees in the URL** (`/cars?price=300000-500000`) and **human Lakh labels in the UI**.
- Add static landing pages for the most common search phrases: **/used-cars-under-2-lakh, /under-3-lakh, /under-5-lakh**, plus "used cars in Golaghat under 5 lakh"-style headings.

### 6.4 EMI display & calculator

- **Every card:** "EMI from ₹9,850/month" under the price.
- **Detail page calculator** with three sliders:
  - **Down payment:** default 20%, shown in ₹ _and_ %.
  - **Tenure:** 12–60 months, default 48 or 60. Used-car loans in India commonly run up to 5 years; confirm with his finance partner.
  - **Interest rate:** set by Ground Zero from his finance partner's actual rate. Don't guess a number on the site.
- **Outputs:** EMI (rounded to the nearest ₹10), loan amount, total interest. Add a footnote: _"Indicative only. Final EMI depends on the lender's approval."_
- CTA under the calculator: **"Check my loan eligibility on WhatsApp"**, with the message pre-filled with the car and chosen EMI.

### 6.5 Other numbers & specs, the Indian way

| Element         | Indian convention                                                                                | Example                                   |
| --------------- | ------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| Kilometres      | Indian grouping + "km"                                                                           | 42,000 km (not 42K km)                    |
| KM filter bands | Buyers look for "under 50,000 km"                                                                | Under 30,000 · 30–60k · 60–90k · 90k+     |
| Year            | Show **both** manufacturing and registration year when they differ                               | Mfg 2018 · Reg 2019                       |
| Ownership       | "1st Owner" is a major selling point, so badge it                                                | 🏷 1st Owner                               |
| Variant         | Buyers search by trim name, so Model → Variant drill-down is needed                              | Swift **VXI** / **ZXI+**, Creta **SX(O)** |
| Fuel            | Petrol, Diesel, **CNG** (factory-fitted vs aftermarket, and whether it's endorsed on the RC), EV | "CNG (company-fitted, RC endorsed)"       |
| Registration    | State + RTO code; **Assam-registered** cars are easier to buy (no NOC/re-registration)           | AS-05 · Golaghat ✅ Assam registered      |
| Insurance       | Type + validity + whether the No-Claim Bonus (NCB) transfers                                     | Comprehensive · valid till Mar 2027       |
| Dates           | DD/MM/YYYY or "Mar 2027", never MM/DD                                                            | 14/03/2027                                |
| Phone           | Fixed **+91** prefix, 10-digit validation, numeric keypad (`inputmode="tel"`)                    | +91 98xxx xxxxx                           |

### 6.6 India-specific trust & paperwork elements (put these on the car page)

- **Documents checklist** using the real Indian form names buyers and banks recognise:
  - RC (original / duplicate)
  - **Form 29/30** (transfer of ownership), ready to sign
  - **Form 35 / bank NOC** (loan/hypothecation cleared)
  - **Form 28 NOC** (only for other-state cars)
  - Valid **PUC** (pollution certificate)
  - Insurance
  - Service book / records
  - Spare key
- **"RC transfer handled by us"** promise, with a typical timeline. Paperwork fear is one of the biggest blockers for first-time buyers.
- **"No accident · Not flood-affected · Odometer verified"** declarations.
- **Proper sale invoice / delivery note** given. Small-town buyers often get only handwritten receipts from brokers.
- **Home test drive** within Golaghat, Dergaon, Bokakhat and nearby, if he can offer it. Spinny and Cars24 advertise this heavily.

### 6.7 Cultural & behavioural touches

- **Auspicious-day delivery:** let buyers "**Book now, take delivery on Dhanteras / Bihu / Akshaya Tritiya**". Many Indian families time vehicle purchases to these dates.
- **Delivery-moment photos** (garland, puja, family with keys) for the Sold portfolio. These are hugely shareable on WhatsApp and Facebook.
- **Festive offer banners** around Bohag Bihu (April), Durga Puja and Diwali (Oct–Nov), and year-end. Reuse the same banner slot as the partnership announcement.
- **Token booking (phase 2):** "Reserve this car with ₹5,000 refundable token via UPI". Indians are very comfortable with UPI, and a token converts a WhatsApp chat into a commitment. Start with a **UPI QR shown after a WhatsApp conversation**, not online checkout.
- **Call-time expectations:** show "Call/WhatsApp 9 AM – 8 PM, all days". Indian buyers call in the evening after work.
- **Family decision:** add a **"Share with family"** button (WhatsApp share of the car page). Car purchases in India are rarely solo decisions, and the shared link brings in more visitors.
- **Language:** English + **Assamese** (phase 4). Hindi is optional later, for buyers from outside Assam working at NRL and in tea estates. Keep UI words short (e.g. "Owner", "Fuel", "EMI"), since most people use these English words even when speaking Assamese.
- **Data-light by default:** no autoplay video, images sized for 360–412 px wide screens, and a "Load more photos" button instead of loading all 30 at once.

### 6.8 Checklist for designers & developers

- [ ] Every price goes through the one `formatLakh()` / `formatINR()` helper
- [ ] ₹ glyph present in the font subset, tested on a cheap Android phone
- [ ] Cards show: price in Lakh + EMI/month + km + fuel + transmission + owner
- [ ] Budget chips with counts, fine-grained under ₹5 Lakh
- [ ] Total price ↔ EMI budget toggle
- [ ] Slider steps ₹25k / ₹50k / ₹1L, with dropdowns for min/max
- [ ] Raw rupees in URL, Lakh in UI
- [ ] Discounts in ₹, never %
- [ ] Mfg vs Reg year, variant names, RTO code, insurance type + validity
- [ ] Indian document names (RC, Form 29/30/35, PUC, NOC)
- [ ] +91 phone field with numeric keypad
- [ ] "Share with family" WhatsApp button
- [ ] Festive/auspicious-date delivery option

---

## 7. Tech stack — my recommendation

**Verdict: keep Astro + Cloudflare. It's the right call.** For a content-heavy, SEO-critical, mobile-first catalogue of fewer than a few hundred cars, Astro's zero-JS-by-default output is about as fast as the web gets, and Cloudflare's free tier covers hosting, CDN, forms (Workers), anti-spam (Turnstile) and analytics.

| Layer            | Choice                                                                                                          | Why                                                             |
| ---------------- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Framework        | **Astro** (static output, with a few interactive islands)                                                       | Fast, SEO-friendly, tiny JS                                     |
| Interactive bits | **Preact** islands (filters, gallery, EMI calculator)                                                           | React-like code at about 4 KB                                   |
| Styling          | **Tailwind CSS v4** with design tokens                                                                          | Fast to build, consistent design system                         |
| Hosting          | **Cloudflare Workers / Pages**                                                                                  | Free, global CDN with edge locations in India                   |
| Car data / admin | **Sanity** (recommended) _or_ Keystatic                                                                         | See below                                                       |
| Images           | **Sanity image CDN** or **Cloudflare Images**                                                                   | Auto AVIF/WebP, responsive sizes                                |
| Forms            | **Cloudflare Worker + Turnstile** → saves to **D1** (database) + emails via **Resend** + optional WhatsApp ping | No 3rd-party form fees, leads stay his                          |
| Search & filters | **Client-side** over a pre-built JSON index                                                                     | Instant filtering with no server; fine up to roughly 1,000 cars |
| Analytics        | **Cloudflare Web Analytics** + **GA4** events (whatsapp_click, call_click, form_submit)                         | Know which cars generate leads                                  |
| SEO              | `@astrojs/sitemap`, schema.org JSON-LD, OG images per car                                                       | Rich previews on WhatsApp shares                                |

### The one decision that matters most: how will he add and edit cars?

He will update listings **from his phone, at the lot**. So the admin must be mobile-friendly and quick: add photos, set price, mark as **Booked / Sold** in two taps.

- **Option A — Sanity (recommended):** A hosted admin that works on mobile, a generous free tier, a built-in image CDN with cropping, and a "Publish" action that triggers a Cloudflare rebuild (the site updates in about 1 minute). Custom fields fit car data well.
- **Option B — Keystatic / Decap:** Git-based, free, simpler, but clunkier on mobile with many photos.
- **Option C — Google Sheet + Drive photos:** The cheapest and most familiar, but fragile, with poor image handling. OK only as a 2-week stopgap.

**Should you change stack?** Only if you later need logged-in users, live bidding, or thousands of cars with server-side search. Even then, Astro handles it with SSR on Cloudflare. **No change needed.** Avoid WordPress or Next.js plus heavy plugins for this: slower on cheap Android phones, and more to maintain.

### Performance budget (non-negotiable)

- **LCP < 2.0 s on a mid-range Android over 4G** (test with Lighthouse, mobile, throttled)
- JS < 40 KB on the listing page, < 25 KB on the car page (gzipped)
- First car photo ≤ 80 KB (AVIF), lazy-load the rest
- CLS ≈ 0 (fixed image aspect ratios)
- Fonts: 1 family, self-hosted, `font-display: swap`, subsetted (Latin + Assamese)
- Lighthouse 95+ on Performance, Accessibility, Best Practices, SEO

---

## 8. Data model (one car)

```
id               GZ-0123
slug             2019-maruti-swift-vxi-gz0123
status           available | booked | sold
make / model / variant / year
price            485000
emi_from         (calculated)
km               42000
fuel             petrol | diesel | cng | ev
transmission     manual | amt | automatic
owners           1
body_type        hatchback | sedan | suv | muv
seats            5
colour
rto              AS-05 (Golaghat)
insurance_valid_till   2027-03-14
insurance_type   comprehensive | third-party
hypothecation_cleared  true
flood_free       true
features[]       rear camera, touchscreen, ...
inspection       { score, engine, body, electricals, tyres, interior, notes }
photos[]         { image, category: exterior|interior|engine|flaw, alt }
video_url        (optional)
founder_note
sold_to_city     (for sold portfolio)  Jorhat
sold_date
```

Partner offers get their own type: `dealer`, `brand`, `models[]`, `member_benefit`, `valid_till`, `terms`.
Leads (D1): `name, phone, car_id, source (whatsapp|call|form|membership), page, created_at, status`.

---

## 9. Design direction (for the senior visual designer phase)

**Brand feel:** _Modern, warm, trustworthy, local._ It should feel more like a friendly neighbourhood expert than a corporate portal. Clean like Spinny and calm like Carvana, with a subtle Assamese touch (not kitschy).

**Design principles**

1. **Mobile-first, thumb-first.** The primary actions sit in the bottom 40% of the screen, with tap targets ≥ 48 px.
2. **Photos do the selling.** Big imagery and lots of white space, with no clutter around the car.
3. **Trust is visible.** Badges, documents status and the founder's face appear on every key screen.
4. **One clear action per screen.** WhatsApp is always the hero button (green, unmistakable).
5. **Readable for everyone.** Base text 16–17 px, high contrast (WCAG AA), works on cheap screens in sunlight.

**Starting palette idea (to be refined by the designer):** a deep green or ink base for trust, a warm accent (tea-gold or amber) for CTAs and badges, neutral greys, and WhatsApp green reserved only for the WhatsApp button.

**Typography:** one modern sans (e.g. _Inter_, _Geist_ or _Plus Jakarta Sans_) plus **Noto Sans Bengali** for the Assamese toggle.

**Design deliverables before code:**

1. Moodboard + 2 brand directions → pick one
2. Design tokens (colour, type scale, spacing, radius, shadows)
3. Components: car card, filter sheet, gallery, spec grid, inspection report, sticky CTA bar, banner, forms, badges
4. High-fidelity mobile screens: Home, Listing, Filters, Car detail, Contact, New-cars partner page. Then tablet and desktop.
5. Clickable prototype → test with 3–5 real local users on their own phones

### Design inspiration URLs

**Car marketplaces (study the flows)**

- https://www.spinny.com — trust badges, car detail layout, "assured" language
- https://www.cars24.com — filter bottom sheet, EMI on cards
- https://www.carvana.com — the gold standard for car detail pages and 360° photos
- https://www.carwow.co.uk — clean, friendly, great new-car offers presentation
- https://www.cinch.co.uk — bold, simple, mobile-first listing UX
- https://www.autotrader.co.uk — filter depth and price indicators ("Good price")
- https://www.carmax.com — clear spec grids and "what's included" messaging
- https://www.kavak.com — strong inspection-report presentation
- https://www.marutisuzukitruevalue.com — what local buyers already recognise as "certified"

**Visual and UI inspiration**

- https://dribbble.com/search/car-marketplace
- https://dribbble.com/search/car-dealer-app
- https://mobbin.com (search "Carvana", "Cars24" for real mobile app flows)
- https://www.awwwards.com/websites/automotive/

---

## 10. Build phases & rough timeline

| Phase                       | Scope                                                                                                                                                              | Est. time          |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------ |
| **0. Prep**                 | Collect content (see checklist), confirm partnership terms, buy domain, set up WhatsApp Business, set up Google Business Profile                                   | 1 week (parallel)  |
| **1. Design**               | Brand direction, tokens, component library, mobile hi-fi screens, prototype test                                                                                   | 1.5–2 weeks        |
| **2. MVP build**            | Astro setup, Sanity schema, Home, Listing + filters, Car detail, Contact + form Worker, banner + Maruti partner page, Sold portfolio, About, SEO basics, analytics | 2–3 weeks          |
| **3. Launch**               | Load all cars, QA on real Android phones, Lighthouse pass, deploy, announce on WhatsApp/FB/Instagram                                                               | 3–5 days           |
| **4. Growth (post-launch)** | Membership IDs, Sell-your-car, EMI/finance page, Assamese toggle, local SEO pages, review collection, reels workflow                                               | ongoing, 2–4 weeks |
| **5. Later**                | 360° photos, WhatsApp Business API automations, lead dashboard, more partner brands (Tata, Hyundai, Mahindra), test-drive booking slots                            | —                  |

**MVP success metrics (first 90 days):** leads per week (WhatsApp + call + form), lead → test drive rate, days-to-sell per car, Google reviews count, and the share of buyers who found him through the website.

---

## 11. What we need from your friend (content checklist)

- [ ] Business name confirmation: "Ground Zero Cars"? Logo, if any
- [ ] Phone number(s) and WhatsApp number, address, Google Maps pin, opening hours
- [ ] **Current stock:** for each car, the details in section 8 plus 20–30 photos
- [ ] **Sold history:** model, year, buyer city, date, buyer photo (with permission), testimonial quotes
- [ ] Partnership: dealer name, written discount terms, eligible models, validity, permission to use the dealer name and logo
- [ ] Founder photo, a short story ("why I started"), and optionally a 30-sec video
- [ ] His inspection checklist (or we draft one with him)
- [ ] Finance partners, if any
- [ ] Domain name preference (e.g. groundzerocars.in)
- [ ] Social handles

---

## 12. Open questions to decide

1. **Admin:** Sanity (recommended) or a Google Sheet to start?
2. **Membership:** a simple free Member ID at launch, or after launch?
3. **Languages:** English only at launch, with Assamese in phase 4? Or both from day 1?
4. **Partnership scope:** Maruti Arena only, or Nexa too? Any other brands lined up?
5. **Does he offer any warranty** (even a 3-month or 1,000-km engine/gearbox guarantee)? It's a huge trust differentiator if yes.

---

## Sources

- [Spinny — Used cars in Guwahati](https://www.spinny.com/used-cars-in-guwahati/s/) · [Spinny — Sell car in Guwahati](https://www.spinny.com/sell-used-car-in-guwahati/)
- [CarWale — Used cars Guwahati](https://carwale.com/used/guwahati) · [CarWale — Used cars Golaghat](https://carwale.com/used/golaghat)
- [CarTrade — Second hand cars Golaghat](https://www.cartrade.com/second-hand/golaghat/)
- [CarDekho — Used cars in Golaghat](https://hindi.cardekho.com/used-cars+in+golaghat)
- [OLX — Used cars in Assam](https://www.olx.in/assam_g2001147/_c5)
- [Maruti Suzuki True Value — Guwahati](https://www.marutisuzukitruevalue.com/used-cars-in-guwahati)
- [Cars24 — Guwahati listings](https://www.cars24.com/buy-used-volkswagen-taigun-cars-guwahati/)
- [Toyota opens first TUCO facility in Guwahati (Autocar Pro)](https://autocarpro.in/news/toyota-kirloskar-motor-opens-first-tuco-facility-in-guwahati-123939)
- [Autocar India × Spinny Used Car Study 2026](https://www.autocarindia.com/industry/autocar-india-and-spinny-reveal-used-car-study-2026-440057)
- [Team-BHP — Tier-2 cities drive 62% of demand](https://www.team-bhp.com/news/indias-used-car-market-shifts-gears-tier-2-cities-drive-62-demand)
- [Audi Approved Plus Guwahati (91wheels)](https://www.91wheels.com/news/new-audi-approved-plus-location-inaugurated-in-guwahati-26th-in-the-line)
- [Maruti dealers in Golaghat — CarWale](https://www.carwale.com/dealer-showrooms/maruti-suzuki/golaghat/) · [CarDekho](https://www.cardekho.com/Maruti/Golaghat/cardealers) · [CarHP](https://carhp.in/car-dealers/maruti-suzuki/golaghat)
- [Maruti dealers in Jorhat — CarWale](https://www.carwale.com/dealer-showrooms/marutisuzuki/jorhat/)

**India UX / currency research (section 6)**

- [Cars24 — Gears of Growth 2025/26 report](https://www.cars24.com/article/cars24-used-car-report-gears-of-growth-2026/) · [Full PDF](https://static-cdn.cars24.com/prod/auto-news24-cms/root/2026/02/25/2b7d5141-a889-432d-b8dd-c83cc2fb8eda-gears-of-growth.pdf)
- [Tribune — Used cars have gone from budget pick to best choice](https://www.tribuneindia.com/news/business/used-cars-have-gone-from-budget-pick-to-best-choice/)
- [Tribune — Tier-2 cities drive 62% of demand](https://www.tribuneindia.com/news/business/indias-used-car-market-shifts-gears-as-tier-2-cities-drive-62-percent-demand-cars24-report-2-2/)
- [Autocar Pro — First-time buyers moving to higher segments](https://www.autocarpro.in/news/indias-first-time-car-buyers-are-spending-more-and-moving-into-higher-segments-135230)
- [Statista — Likely budget for a pre-owned car in India (2021)](https://statista.com/statistics/1258716/india-likely-budget-for-buying-pre-owned-car)
- [Business Standard — IAMAI–Kantar: 900 mn internet users, driven by Indic languages](https://business-standard.com/india-news/india-s-internet-users-to-exceed-900-mn-in-2025-driven-by-indic-languages-125011600835_1.html)
- [Wikipedia — Indian numbering system](https://en.wikipedia.org/wiki/Indian_numbering_system) · [MDN — Intl.NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat) · [W3C — Number formatting](https://www.w3.org/International/questions/qa-number-format)

_Listing counts and dealer details come from directory snapshots and may be out of date. Verify locally._
