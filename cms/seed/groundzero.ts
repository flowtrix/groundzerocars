/**
 * Ground Zero Cars — the content model and seed content, in Trix's common CMS
 * shape (`src/utils/cms/model.ts` → `CmsExport`).
 *
 * This file is the single, CMS-neutral description of everything an editor
 * can change on the site: every collection, every field and its type, every
 * page section with its component id and variant. Run `npm run content` to
 * turn it into typed Astro content collections (`src/content/…`,
 * `src/content/collections.ts`). Any headless CMS (Sanity, BetterCMS,
 * Contentful, Storyblok, Payload, Strapi…) is connected by mapping its
 * documents to these same collections and keys — see `cms/README.md`.
 *
 * Values marked `demo: true` (or `priceConfirmed: false`) are placeholders
 * for the design review and must be replaced with the owner's real data.
 */
import { writeFileSync, mkdirSync, existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type {
  CmsExport,
  Collection,
  Field,
  FieldType,
  Item,
} from "../../src/utils/cms/model.ts";

const here = dirname(fileURLToPath(import.meta.url));
/** Media is served from cms/media by scripts/content.ts while it writes. */
const MEDIA = process.env.CMS_MEDIA_URL ?? "http://127.0.0.1:8787";
const img = (file: string, alt: string) => ({ url: `${MEDIA}/${file}`, alt });
const TODAY = "2026-12-05T00:00:00.000Z";

/* ---------------- field helpers ---------------- */

const f = (
  key: string,
  label: string,
  type: FieldType,
  extra: Partial<Field> = {},
): Field => ({ key, label, source: key, type, ...extra });
const opt = (key: string, label: string, options: string[], required = false) =>
  f(key, label, "option", { options, required });

function collection(
  key: string,
  label: string,
  fields: Field[],
  items: Item[],
  extra: Partial<Collection> = {},
): Collection {
  return {
    key,
    folder: key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`),
    label,
    source: `groundzero:${key}`,
    fields,
    items,
    ...extra,
  };
}

const item = (
  slug: string,
  title: string,
  data: Record<string, unknown>,
  extra: Partial<Item> = {},
): Item => ({
  id: slug,
  slug,
  title,
  draft: false,
  published: TODAY,
  updated: TODAY,
  data,
  ...extra,
});

/* ======================================================================
   1. SETTINGS — one item ("site"): business details used across the site
   ====================================================================== */

const settingsFields: Field[] = [
  f("businessName", "Business name", "text", { required: true }),
  f("tagline", "Tagline", "text"),
  f("phone", "Phone (10 digits)", "phone", { required: true }),
  f("whatsapp", "WhatsApp number (with 91)", "phone", { required: true }),
  f("email", "Email", "email"),
  f("addressLine", "Address line", "text"),
  f("city", "City", "text"),
  f(
    "serviceAreas",
    "Places we serve (comma-separated; the home headline cycles through them)",
    "text",
  ),
  f("district", "District", "text"),
  f("state", "State", "text"),
  f("pincode", "PIN code", "text"),
  f("mapUrl", "Google Maps link", "link"),
  f("hoursWeekdays", "Opening hours", "text"),
  f("responseTime", "Typical reply time", "text"),
  f("instagram", "Instagram URL", "link"),
  f("facebook", "Facebook URL", "link"),
  f("youtube", "YouTube URL", "link"),
  f("announcementActive", "Show announcement bar", "boolean"),
  f("announcementText", "Announcement text", "text"),
  f("announcementShort", "Announcement text (mobile)", "text"),
  f("announcementHref", "Announcement link", "link"),
  f("tokenAmount", "Refundable booking token (₹)", "number"),
  f("homeTestDriveArea", "Home test drive area", "text"),
  f("founderName", "Founder name", "text"),
  f("founderRole", "Founder title", "text"),
  f("founderPhoto", "Founder photo", "image"),
  f("deliveriesCount", "Cars delivered (number)", "number"),
  f("ratingValue", "Google rating", "number"),
  f("ratingCount", "Google review count", "number"),
];

const settingsItems = [
  item(
    "site",
    "Site settings",
    {
      businessName: "Ground Zero Cars",
      tagline: "The car you wish, the car you get.",
      phone: "8638773037",
      whatsapp: "918638773037",
      email: "hello@groundzerocars.in",
      addressLine: "Golaghat town",
      city: "Golaghat",
      serviceAreas:
        "Golaghat, Guwahati, Jorhat, Shillong, Dibrugarh, Itanagar, Tezpur, Kohima, Silchar, Imphal, Aizawl, Agartala, Gangtok, Northeast India",
      district: "Golaghat",
      state: "Assam",
      pincode: "785621",
      mapUrl: "https://maps.google.com/?q=Golaghat,Assam",
      hoursWeekdays: "Open all days, 9 AM – 8 PM",
      responseTime: "Usually replies within 10 minutes",
      instagram: "https://www.instagram.com/ground0cars/",
      facebook: "",
      youtube: "",
      announcementActive: true,
      announcementText:
        "Ground Zero × Maruti Suzuki, Golaghat — extra member-only discount on new cars",
      announcementShort: "Extra member discount on new Maruti Suzuki cars",
      announcementHref: "/new-cars/maruti-suzuki",
      tokenAmount: 5000,
      homeTestDriveArea: "Golaghat, Dergaon, Bokakhat and Numaligarh",
      founderName: "", // TODO: owner to supply
      founderRole: "Founder, Ground Zero Cars",
      founderPhoto: img(
        "founder-greeting-beside-car.jpg",
        "The founder of Ground Zero Cars greeting with folded hands beside a white SUV",
      ),
      deliveriesCount: 120,
      ratingValue: 4.9,
      ratingCount: 86,
    },
    {
      seo: {
        title: "Checked Used Cars in Golaghat, Assam",
        description:
          "Buy checked, flood-free second-hand cars in Golaghat with RC transfer handled and fixed, fair prices. Swift, Dzire, Creta, Hector Plus and more — WhatsApp 86387 73037.",
      },
    },
  ),
];

/* ======================================================================
   2. NAVIGATION — header and footer links, editable order and grouping
   ====================================================================== */

const navFields: Field[] = [
  f("href", "Link", "link", { required: true }),
  opt(
    "location",
    "Where it shows",
    ["header", "footer-buy", "footer-company", "footer-help"],
    true,
  ),
  f("order", "Order", "number"),
  f("highlight", "Highlight (badge)", "text"),
];
const nav = (
  slug: string,
  title: string,
  href: string,
  location: string,
  order: number,
  highlight = "",
) => item(slug, title, { href, location, order, highlight });
const navItems = [
  nav("buy-used-cars", "Buy a car", "/cars", "header", 1),
  nav("new-cars", "New cars", "/new-cars/maruti-suzuki", "header", 2, "Offer"),
  nav("sell", "Sell your car", "/sell-your-car", "header", 3),
  nav("about", "About", "/about", "header", 5),
  nav("f-all", "All cars", "/cars", "footer-buy", 1),
  nav(
    "f-under-3",
    "Cars under ₹3 Lakh",
    "/used-cars-under-3-lakh",
    "footer-buy",
    2,
  ),
  nav(
    "f-under-5",
    "Cars under ₹5 Lakh",
    "/used-cars-under-5-lakh",
    "footer-buy",
    3,
  ),
  nav(
    "f-golaghat",
    "Used cars in Golaghat",
    "/used-cars-in-golaghat",
    "footer-buy",
    4,
  ),
  nav("f-sold", "Recently delivered", "/sold", "footer-buy", 5),
  nav("f-about", "About us", "/about", "footer-company", 1),
  nav(
    "f-new",
    "Maruti Suzuki offers",
    "/new-cars/maruti-suzuki",
    "footer-company",
    2,
  ),
  nav("f-member", "Become a member", "/membership", "footer-company", 3),
  nav("f-sell", "Sell your car", "/sell-your-car", "footer-company", 4),
  nav("f-contact", "Contact", "/contact", "footer-help", 1),
  nav("f-privacy", "Privacy policy", "/privacy", "footer-help", 3),
  nav("f-terms", "Terms", "/terms", "footer-help", 4),
];

/* ======================================================================
   3. FEATURES — a taxonomy cars reference (one place to rename an item)
   ====================================================================== */

const featureFields: Field[] = [
  opt("group", "Group", ["safety", "comfort", "technology", "exterior"], true),
  f("icon", "Icon (Phosphor name)", "text"),
  f("order", "Order", "number"),
];
const feat = (
  slug: string,
  title: string,
  group: string,
  icon: string,
  order: number,
) => item(slug, title, { group, icon, order });
const featureItems = [
  feat("dual-airbags", "Dual front airbags", "safety", "shield-check", 1),
  feat("six-airbags", "6 airbags", "safety", "shield-check", 2),
  feat("abs-ebd", "ABS with EBD", "safety", "disc", 3),
  feat(
    "rear-parking-sensors",
    "Rear parking sensors",
    "safety",
    "broadcast",
    4,
  ),
  feat("rear-camera", "Rear parking camera", "safety", "camera", 5),
  feat("isofix", "ISOFIX child-seat mounts", "safety", "baby", 6),
  feat("central-locking", "Central locking", "safety", "lock-key", 7),
  feat("manual-ac", "Air conditioning", "comfort", "snowflake", 10),
  feat(
    "climate-control",
    "Automatic climate control",
    "comfort",
    "thermometer",
    11,
  ),
  feat("rear-ac-vents", "Rear AC vents", "comfort", "wind", 12),
  feat("power-windows", "Power windows", "comfort", "arrows-down-up", 13),
  feat("electric-orvm", "Electric ORVMs", "comfort", "arrows-out-cardinal", 14),
  feat("captain-seats", "Captain seats (2nd row)", "comfort", "armchair", 15),
  feat("leather-seats", "Leatherette seats", "comfort", "armchair", 16),
  feat("sunroof", "Sunroof", "comfort", "sun", 17),
  feat("keyless-entry", "Keyless entry", "comfort", "key", 18),
  feat("push-start", "Push-button start", "comfort", "power", 19),
  feat("cruise-control", "Cruise control", "comfort", "gauge", 20),
  feat(
    "touchscreen",
    "Touchscreen infotainment",
    "technology",
    "device-tablet",
    30,
  ),
  feat(
    "android-auto",
    "Android Auto & Apple CarPlay",
    "technology",
    "device-mobile",
    31,
  ),
  feat(
    "music-system",
    "Music system (AUX/USB/Bluetooth)",
    "technology",
    "music-notes",
    32,
  ),
  feat(
    "steering-controls",
    "Steering-mounted controls",
    "technology",
    "steering-wheel",
    33,
  ),
  feat("connected-car", "Connected-car tech", "technology", "wifi-high", 34),
  feat("alloy-wheels", "Alloy wheels", "exterior", "circle-dashed", 40),
  feat("led-lamps", "LED headlamps / DRLs", "exterior", "lightbulb", 41),
  feat("fog-lamps", "Fog lamps", "exterior", "cloud-fog", 42),
  feat("roof-rails", "Roof rails", "exterior", "car-profile", 43),
];

/* ======================================================================
   4. CARS — the inventory (pre-owned). Route /cars/<slug>
   ====================================================================== */

const MAKES = [
  "Maruti Suzuki",
  "Hyundai",
  "Tata",
  "Mahindra",
  "Honda",
  "Toyota",
  "MG",
  "Kia",
  "Renault",
  "Nissan",
  "Skoda",
  "Volkswagen",
  "Ford",
  "Jeep",
];
const carFields: Field[] = [
  f("stockId", "Stock ID", "text", { required: true }),
  opt("status", "Status", ["available", "booked", "sold"], true),
  opt("make", "Make", MAKES, true),
  f("model", "Model", "text", { required: true }),
  f("variant", "Variant / trim", "text"),
  f("mfgYear", "Manufacturing year", "number", { required: true }),
  f("regYear", "Registration year", "number"),
  f("regMonth", "Registration month", "text"),
  f("price", "Price (₹)", "number", { required: true }),
  f("originalPrice", "Previous price (₹), for a price-drop badge", "number"),
  f("priceConfirmed", "Price confirmed by owner", "boolean"),
  f("km", "Kilometres driven", "number", { required: true }),
  opt("fuel", "Fuel", ["petrol", "diesel", "cng", "electric", "hybrid"], true),
  opt("transmission", "Transmission", ["manual", "amt", "automatic"], true),
  f("owners", "Number of owners", "number", { required: true }),
  opt(
    "bodyType",
    "Body type",
    ["hatchback", "sedan", "suv", "muv", "compact-suv"],
    true,
  ),
  f("seats", "Seats", "number"),
  f("colour", "Colour", "text"),
  opt("colourFamily", "Colour family (for the filter)", [
    "white",
    "silver",
    "grey",
    "black",
    "red",
    "blue",
    "brown",
    "yellow",
    "green",
    "orange",
    "other",
  ]),
  f("engineCc", "Engine (cc)", "number"),
  f("powerPs", "Power (PS)", "number"),
  f("mileageKmpl", "ARAI mileage (km/l, km/kg for CNG)", "number"),
  f("cylinders", "Cylinders", "number"),
  f("torqueNm", "Torque (Nm)", "number"),
  f("gears", "Gears", "number"),
  opt("drivetrain", "Drivetrain", ["fwd", "rwd", "awd", "4wd"]),
  opt("emissionNorm", "Emission norm", ["bs3", "bs4", "bs6", "bs6-2"]),
  f("fuelTankL", "Fuel tank (litres)", "number"),
  f("bootLitres", "Boot space (litres)", "number"),
  f("groundClearanceMm", "Ground clearance (mm)", "number"),
  f("lengthMm", "Length (mm)", "number"),
  f("widthMm", "Width (mm)", "number"),
  f("heightMm", "Height (mm)", "number"),
  f("wheelbaseMm", "Wheelbase (mm)", "number"),
  f("kerbWeightKg", "Kerb weight (kg)", "number"),
  f("tyreSize", "Tyre size", "text"),
  opt("wheelType", "Wheels", ["alloy", "steel"]),
  f("airbags", "Airbags", "number"),
  f("abs", "ABS", "boolean"),
  f("safetyRating", "Crash-test rating", "text"),
  opt("serviceHistory", "Service history", ["authorised", "mixed", "none"]),
  f("homeTestDrive", "Home test drive available", "boolean"),
  f("warranty", "Ground Zero warranty (if any)", "text"),
  f("specSources", "Spec sources (internal)", "text"),
  f("rto", "RTO code", "text"),
  f("rtoCity", "RTO city", "text"),
  opt("registrationState", "Registered in", ["assam", "other-state"], true),
  opt("insuranceType", "Insurance", [
    "comprehensive",
    "third-party",
    "expired",
  ]),
  f("insuranceValidTill", "Insurance valid till", "date"),
  f("ncbTransferable", "No-claim bonus transferable", "boolean"),
  f("hypothecationCleared", "Loan / hypothecation cleared", "boolean"),
  f("floodFree", "Not flood-affected", "boolean"),
  f("accidentFree", "No major accident", "boolean"),
  f("odometerVerified", "Odometer verified", "boolean"),
  f("serviceRecords", "Service records available", "boolean"),
  f("spareKey", "Spare key available", "boolean"),
  f("inspectionScore", "Inspection score (out of 10)", "number"),
  f("inspectionEngine", "Engine & transmission (out of 10)", "number"),
  f("inspectionBody", "Body & paint (out of 10)", "number"),
  f("inspectionElectricals", "Electricals & AC (out of 10)", "number"),
  f("inspectionTyres", "Tyres & brakes (out of 10)", "number"),
  f("inspectionInterior", "Interior (out of 10)", "number"),
  f("inspectionNotes", "Inspection notes (honest flaws)", "text"),
  f("features", "Features", "references", { collection: "features" }),
  f("highlights", "Highlights (one per line)", "text"),
  f("founderNote", "Founder's note", "text"),
  f("cover", "Cover photo", "image"),
  f(
    "cutout",
    "Studio cut-out (transparent PNG of the car alone, front three-quarter)",
    "image",
  ),
  f(
    "photoCredit",
    "Photo credit (author and licence, for photos not taken by us)",
    "text",
  ),
  f("photos", "Gallery photos", "images"),
  f("videoUrl", "Walkaround video URL", "video"),
  f("featured", "Feature on home page", "boolean"),
  f("listedOn", "Listed on", "date"),
  f("soldOn", "Sold on", "date"),
  f("soldToCity", "Delivered to (town)", "text"),
  f("demo", "Demo listing (placeholder)", "boolean"),
  f("summary", "Short description", "text"),
];

type Car = Record<string, unknown> & {
  slug: string;
  title: string;
  body?: string;
};
const baseFlags = {
  priceConfirmed: false,
  ncbTransferable: true,
  hypothecationCleared: true,
  floodFree: true,
  accidentFree: true,
  odometerVerified: true,
  serviceRecords: true,
  spareKey: true,
  registrationState: "assam",
  rto: "AS-05",
  rtoCity: "Golaghat",
  insuranceType: "comprehensive",
  featured: false,
  demo: true,
  videoUrl: "",
  originalPrice: 0,
  soldOn: undefined,
  soldToCity: "",
};
const cars: Car[] = [
  {
    ...baseFlags,
    slug: "2019-maruti-suzuki-swift-lxi-gz0101",
    title: "2019 Maruti Suzuki Swift LXI",
    stockId: "GZ-0101",
    status: "available",
    make: "Maruti Suzuki",
    model: "Swift",
    variant: "LXI",
    mfgYear: 2019,
    regYear: 2019,
    regMonth: "August",
    price: 425000,
    km: 109000,
    fuel: "petrol",
    transmission: "manual",
    owners: 2,
    bodyType: "hatchback",
    seats: 5,
    colour: "Pearl Arctic White",
    engineCc: 1197,
    powerPs: 83,
    mileageKmpl: 21.21,
    insuranceValidTill: "2027-08-14",
    inspectionScore: 8.4,
    inspectionEngine: 9,
    inspectionBody: 8,
    inspectionElectricals: 9,
    inspectionTyres: 8,
    inspectionInterior: 8,
    inspectionNotes:
      "Minor stone chips on the bonnet edge. Driver seat fabric shows light wear. Engine, clutch and gearbox are smooth; AC cools fast.",
    features: [
      "dual-airbags",
      "abs-ebd",
      "manual-ac",
      "power-windows",
      "music-system",
      "central-locking",
    ],
    highlights:
      "Ice-cold AC\nGood tyres and brakes\nMusic system (AUX/USB)\nPower windows and mirrors",
    founderNote:
      "Honest, easy-to-run Swift. The 1.2 K-series petrol is one of the most reliable small engines in India, and spares are available in every town.",
    cover: img(
      "swift-2019-lxi-white-front-three-quarter.jpg",
      "White 2019 Maruti Suzuki Swift LXI, front three-quarter view on a tree-lined road",
    ),
    photos: [
      img(
        "swift-2019-lxi-white-front.jpg",
        "Front view of the white Swift with the Ground Zero Cars number plate frame",
      ),
      img(
        "swift-2019-lxi-white-rear-three-quarter.jpg",
        "Rear three-quarter view of the white Swift",
      ),
      img("swift-2019-lxi-white-rear.jpg", "Rear view of the white Swift"),
      img(
        "swift-2019-lxi-dashboard.jpg",
        "Dashboard and steering wheel of the Swift LXI, manual gearbox",
      ),
    ],
    featured: true,
    demo: false,
    listedOn: "2026-11-28",
    summary:
      "Second-owner Swift LXI, 1.2 petrol manual, well maintained and ready to drive.",
  },
  {
    ...baseFlags,
    slug: "2013-maruti-suzuki-swift-dzire-vxi-gz0102",
    title: "2013 Maruti Suzuki Swift Dzire VXi",
    stockId: "GZ-0102",
    status: "available",
    make: "Maruti Suzuki",
    model: "Swift Dzire",
    variant: "VXi",
    mfgYear: 2013,
    regYear: 2013,
    regMonth: "March",
    price: 315000,
    km: 78000,
    fuel: "petrol",
    transmission: "manual",
    owners: 2,
    bodyType: "sedan",
    seats: 5,
    colour: "Breeze Blue",
    engineCc: 1197,
    powerPs: 87,
    mileageKmpl: 19.1,
    insuranceValidTill: "2027-03-02",
    inspectionScore: 7.6,
    inspectionEngine: 8,
    inspectionBody: 7,
    inspectionElectricals: 8,
    inspectionTyres: 7,
    inspectionInterior: 8,
    inspectionNotes:
      "Small scuff on the rear bumper. Beige seats cleaned and in good shape. Two tyres are due within 8,000 km — priced in.",
    features: [
      "manual-ac",
      "power-windows",
      "music-system",
      "central-locking",
      "electric-orvm",
    ],
    highlights:
      "Reliable sedan\nBig 316-litre boot\nAfter-market touchscreen stereo",
    founderNote:
      "A family sedan that has been looked after. Comfortable on the highway to Jorhat and cheap to maintain.",
    cover: img(
      "swift-dzire-2013-vxi-blue-front.jpg",
      "Blue 2013 Maruti Suzuki Swift Dzire VXi, front view in a lane",
    ),
    photos: [
      img(
        "swift-dzire-2013-vxi-blue-rear.jpg",
        "Rear view of the blue Swift Dzire with VXi badge",
      ),
      img(
        "swift-dzire-2013-vxi-dashboard.jpg",
        "Beige interior and dashboard of the Swift Dzire",
      ),
    ],
    featured: true,
    demo: false,
    listedOn: "2026-11-20",
    summary: "Second-owner Dzire VXi, petrol manual. A reliable family sedan.",
  },
  {
    ...baseFlags,
    slug: "2023-mg-hector-plus-sharp-pro-diesel-gz0103",
    title: "2023 MG Hector Plus Sharp Pro Diesel",
    stockId: "GZ-0103",
    status: "available",
    make: "MG",
    model: "Hector Plus",
    variant: "Sharp Pro 2.0 Diesel 6-Seater",
    mfgYear: 2023,
    regYear: 2023,
    regMonth: "February",
    price: 1575000,
    originalPrice: 1625000,
    km: 65000,
    fuel: "diesel",
    transmission: "manual",
    owners: 1,
    bodyType: "suv",
    seats: 6,
    colour: "Starry Black",
    engineCc: 1956,
    powerPs: 170,
    mileageKmpl: 15.6,
    insuranceValidTill: "2027-02-10",
    inspectionScore: 9.1,
    inspectionEngine: 9,
    inspectionBody: 9,
    inspectionElectricals: 10,
    inspectionTyres: 9,
    inspectionInterior: 9,
    inspectionNotes:
      "Light swirl marks on the black paint (polishable). Tan leatherette seats clean, no tears. Serviced at the authorised MG workshop.",
    features: [
      "six-airbags",
      "abs-ebd",
      "rear-camera",
      "rear-parking-sensors",
      "isofix",
      "climate-control",
      "rear-ac-vents",
      "captain-seats",
      "leather-seats",
      "sunroof",
      "keyless-entry",
      "push-start",
      "cruise-control",
      "touchscreen",
      "android-auto",
      "connected-car",
      "steering-controls",
      "alloy-wheels",
      "led-lamps",
      "roof-rails",
    ],
    highlights:
      "First owner\n6-seater with captain seats\n14-inch portrait touchscreen\nPanoramic sunroof",
    founderNote:
      "One of the best-kept Hector Pluses I have seen. First owner, full service history, and the captain seats make long family trips easy.",
    cover: img(
      "hector-plus-black-front-three-quarter.jpg",
      "Black 2023 MG Hector Plus, front three-quarter view on a forest road",
    ),
    photos: [
      img(
        "hector-plus-dashboard-touchscreen.jpg",
        "Hector Plus dashboard with the 14-inch portrait touchscreen and tan trim",
      ),
      img(
        "hector-plus-tan-captain-seats.jpg",
        "Tan leatherette captain seats in the second row of the Hector Plus",
      ),
    ],
    featured: true,
    demo: false,
    listedOn: "2026-12-01",
    summary:
      "First-owner 6-seater diesel SUV with captain seats and a panoramic sunroof.",
  },
  {
    ...baseFlags,
    slug: "2021-hyundai-creta-ex-petrol-gz0090",
    title: "2021 Hyundai Creta EX 1.5 Petrol",
    stockId: "GZ-0090",
    status: "sold",
    make: "Hyundai",
    model: "Creta",
    variant: "EX 1.5 Petrol",
    mfgYear: 2021,
    regYear: 2021,
    regMonth: "January",
    price: 1085000,
    km: 38000,
    fuel: "petrol",
    transmission: "manual",
    owners: 1,
    bodyType: "suv",
    seats: 5,
    colour: "Polar White",
    engineCc: 1497,
    powerPs: 115,
    mileageKmpl: 16.8,
    insuranceValidTill: "2027-01-18",
    inspectionScore: 8.9,
    inspectionEngine: 9,
    inspectionBody: 9,
    inspectionElectricals: 9,
    inspectionTyres: 8,
    inspectionInterior: 9,
    inspectionNotes: "Delivered.",
    features: [
      "dual-airbags",
      "abs-ebd",
      "rear-parking-sensors",
      "manual-ac",
      "rear-ac-vents",
      "power-windows",
      "steering-controls",
      "music-system",
      "led-lamps",
    ],
    highlights: "First owner\nAS-05 Golaghat registration",
    founderNote: "Delivered to a happy family in Golaghat.",
    cover: img(
      "creta-2021-white-front-three-quarter.jpg",
      "White 2021 Hyundai Creta, front three-quarter view beside paddy fields",
    ),
    photos: [
      img(
        "creta-2021-white-side.jpg",
        "Side view of the white Creta on a village road",
      ),
      img(
        "creta-2021-white-rear-three-quarter.jpg",
        "Rear three-quarter view of the white Creta",
      ),
      img(
        "creta-2021-steering-wheel.jpg",
        "Hyundai Creta steering wheel with mounted controls",
      ),
      img(
        "creta-handover-to-customer-golaghat.jpg",
        "The founder handing over the white Creta to a customer wearing a gamosa",
      ),
    ],
    demo: false,
    listedOn: "2026-10-02",
    soldOn: "2026-11-15",
    soldToCity: "Golaghat",
    summary: "Delivered to a family in Golaghat.",
  },
  // ---- Demo listings (no photos yet) — to show filters and layout ----
  demoCar(
    "2018-maruti-suzuki-alto-800-lxi-gz0104",
    "GZ-0104",
    "Maruti Suzuki",
    "Alto 800",
    "LXi",
    2018,
    235000,
    42000,
    "petrol",
    "manual",
    1,
    "hatchback",
    5,
    "Uptown Red",
    796,
    48,
    22.05,
    ["manual-ac", "central-locking"],
  ),
  demoCar(
    "2017-maruti-suzuki-wagon-r-vxi-gz0105",
    "GZ-0105",
    "Maruti Suzuki",
    "Wagon R",
    "VXi",
    2017,
    295000,
    58000,
    "petrol",
    "manual",
    1,
    "hatchback",
    5,
    "Silky Silver",
    998,
    68,
    20.51,
    ["manual-ac", "power-windows", "music-system", "central-locking"],
    { rto: "AS-03", rtoCity: "Jorhat" },
  ),
  demoCar(
    "2020-hyundai-grand-i10-nios-sportz-gz0106",
    "GZ-0106",
    "Hyundai",
    "Grand i10 Nios",
    "Sportz 1.2",
    2020,
    545000,
    36000,
    "petrol",
    "manual",
    1,
    "hatchback",
    5,
    "Aqua Teal",
    1197,
    83,
    20.7,
    [
      "dual-airbags",
      "abs-ebd",
      "touchscreen",
      "android-auto",
      "rear-ac-vents",
      "steering-controls",
    ],
    { status: "booked" },
  ),
  demoCar(
    "2019-tata-tiago-xz-plus-gz0107",
    "GZ-0107",
    "Tata",
    "Tiago",
    "XZ+",
    2019,
    435000,
    47000,
    "petrol",
    "manual",
    1,
    "hatchback",
    5,
    "Victory Yellow",
    1199,
    86,
    23.84,
    [
      "dual-airbags",
      "abs-ebd",
      "touchscreen",
      "android-auto",
      "alloy-wheels",
      "rear-parking-sensors",
    ],
  ),
  demoCar(
    "2021-tata-nexon-xm-diesel-gz0108",
    "GZ-0108",
    "Tata",
    "Nexon",
    "XM Diesel",
    2021,
    765000,
    52000,
    "diesel",
    "manual",
    1,
    "compact-suv",
    5,
    "Flame Red",
    1497,
    110,
    21.5,
    [
      "dual-airbags",
      "abs-ebd",
      "touchscreen",
      "steering-controls",
      "rear-parking-sensors",
    ],
    { originalPrice: 795000 },
  ),
  demoCar(
    "2019-maruti-suzuki-ertiga-vxi-gz0109",
    "GZ-0109",
    "Maruti Suzuki",
    "Ertiga",
    "VXi",
    2019,
    725000,
    61000,
    "petrol",
    "manual",
    1,
    "muv",
    7,
    "Magma Grey",
    1462,
    105,
    19.34,
    [
      "dual-airbags",
      "abs-ebd",
      "rear-ac-vents",
      "music-system",
      "steering-controls",
    ],
  ),
  demoCar(
    "2016-mahindra-bolero-zlx-gz0110",
    "GZ-0110",
    "Mahindra",
    "Bolero",
    "ZLX",
    2016,
    525000,
    98000,
    "diesel",
    "manual",
    2,
    "suv",
    7,
    "Diamond White",
    1493,
    71,
    15.96,
    ["manual-ac", "power-windows", "central-locking"],
  ),
  demoCar(
    "2020-maruti-suzuki-baleno-delta-cvt-gz0111",
    "GZ-0111",
    "Maruti Suzuki",
    "Baleno",
    "Delta CVT",
    2020,
    645000,
    31000,
    "petrol",
    "automatic",
    1,
    "hatchback",
    5,
    "Magma Grey",
    1197,
    83,
    21.4,
    [
      "dual-airbags",
      "abs-ebd",
      "touchscreen",
      "android-auto",
      "steering-controls",
      "keyless-entry",
    ],
  ),
  demoCar(
    "2015-honda-city-vx-diesel-gz0112",
    "GZ-0112",
    "Honda",
    "City",
    "VX i-DTEC",
    2015,
    495000,
    112000,
    "diesel",
    "manual",
    2,
    "sedan",
    5,
    "White Orchid Pearl",
    1498,
    100,
    25.6,
    [
      "dual-airbags",
      "abs-ebd",
      "sunroof",
      "climate-control",
      "push-start",
      "alloy-wheels",
      "rear-camera",
    ],
    { registrationState: "other-state", rto: "WB-02", rtoCity: "Kolkata" },
  ),
  demoCar(
    "2021-hyundai-venue-sx-plus-turbo-dct-gz0113",
    "GZ-0113",
    "Hyundai",
    "Venue",
    "SX+ 1.0 Turbo DCT",
    2021,
    845000,
    34000,
    "petrol",
    "automatic",
    1,
    "compact-suv",
    5,
    "Denim Blue",
    998,
    120,
    18.15,
    [
      "six-airbags",
      "abs-ebd",
      "sunroof",
      "touchscreen",
      "android-auto",
      "connected-car",
      "rear-camera",
      "climate-control",
      "cruise-control",
      "alloy-wheels",
      "led-lamps",
    ],
  ),
  demoCar(
    "2019-toyota-innova-crysta-gx-diesel-gz0114",
    "GZ-0114",
    "Toyota",
    "Innova Crysta",
    "2.4 GX 7-Seater",
    2019,
    1590000,
    105000,
    "diesel",
    "manual",
    1,
    "muv",
    7,
    "Silver Metallic",
    2393,
    150,
    13.68,
    [
      "six-airbags",
      "abs-ebd",
      "rear-ac-vents",
      "climate-control",
      "touchscreen",
      "steering-controls",
      "rear-camera",
    ],
  ),
  demoCar(
    "2022-maruti-suzuki-celerio-vxi-cng-gz0115",
    "GZ-0115",
    "Maruti Suzuki",
    "Celerio",
    "VXi CNG",
    2022,
    560000,
    28000,
    "cng",
    "manual",
    1,
    "hatchback",
    5,
    "Speedy Blue",
    998,
    57,
    35.6,
    ["dual-airbags", "abs-ebd", "manual-ac", "power-windows", "music-system"],
  ),
  demoCar(
    "2018-maruti-suzuki-vitara-brezza-zdi-gz0086",
    "GZ-0086",
    "Maruti Suzuki",
    "Vitara Brezza",
    "ZDi",
    2018,
    740000,
    67000,
    "diesel",
    "manual",
    1,
    "compact-suv",
    5,
    "Granite Grey",
    1248,
    90,
    24.3,
    ["dual-airbags", "abs-ebd", "touchscreen"],
    { status: "sold", soldOn: "2026-10-28", soldToCity: "Jorhat" },
  ),
  demoCar(
    "2017-hyundai-elite-i20-asta-gz0081",
    "GZ-0081",
    "Hyundai",
    "Elite i20",
    "Asta 1.2",
    2017,
    515000,
    54000,
    "petrol",
    "manual",
    1,
    "hatchback",
    5,
    "Fiery Red",
    1197,
    83,
    18.6,
    ["six-airbags", "abs-ebd", "rear-camera", "touchscreen"],
    { status: "sold", soldOn: "2026-09-30", soldToCity: "Dergaon" },
  ),
];

/* More demo stock across makes (cms/seed/demo-inventory.json, researched
   market prices and real variants), so every filter has something to show. */
type DemoRow = {
  slug: string;
  stockId: string;
  make: string;
  model: string;
  variant: string;
  year: number;
  price: number;
  km: number;
  fuel: string;
  transmission: string;
  owners: number;
  bodyType: string;
  seats: number;
  colour: string;
  engineCc: number;
  powerPs: number;
  mileageKmpl: number;
  features: string[];
  extra?: Record<string, unknown>;
};
const demoFile = join(here, "demo-inventory.json");
if (existsSync(demoFile)) {
  const known = new Set(cars.map((c) => c.slug));
  for (const r of JSON.parse(readFileSync(demoFile, "utf8")) as DemoRow[]) {
    if (known.has(r.slug)) continue;
    cars.push(
      demoCar(
        r.slug,
        r.stockId,
        r.make,
        r.model,
        r.variant,
        r.year,
        r.price,
        r.km,
        r.fuel,
        r.transmission,
        r.owners,
        r.bodyType,
        r.seats,
        r.colour,
        r.engineCc ?? undefined!,
        r.powerPs ?? undefined!,
        r.mileageKmpl ?? undefined!,
        r.features ?? [],
        r.extra ?? {},
      ),
    );
  }
}

function demoCar(
  slug: string,
  stockId: string,
  make: string,
  model: string,
  variant: string,
  year: number,
  price: number,
  km: number,
  fuel: string,
  transmission: string,
  owners: number,
  bodyType: string,
  seats: number,
  colour: string,
  engineCc: number,
  powerPs: number,
  mileageKmpl: number,
  features: string[],
  extra: Record<string, unknown> = {},
): Car {
  const score = Math.round((7.4 + ((price / 10000) % 17) / 10) * 10) / 10;
  return {
    ...baseFlags,
    slug,
    title: `${year} ${make} ${model} ${variant}`,
    stockId,
    status: "available",
    make,
    model,
    variant,
    mfgYear: year,
    regYear: year,
    regMonth: "",
    price,
    km,
    fuel,
    transmission,
    owners,
    bodyType,
    seats,
    colour,
    engineCc,
    powerPs,
    mileageKmpl,
    insuranceValidTill: "2027-06-30",
    inspectionScore: Math.min(score, 9.3),
    inspectionEngine: 8,
    inspectionBody: 8,
    inspectionElectricals: 9,
    inspectionTyres: 8,
    inspectionInterior: 8,
    inspectionNotes: "Demo listing — inspection notes to be added.",
    features,
    highlights: "",
    founderNote: "",
    photos: [],
    listedOn: "2026-11-10",
    summary: `${owners === 1 ? "First" : "Second"}-owner ${model} ${variant}, ${fuel} ${transmission === "manual" ? "manual" : transmission.toUpperCase()}.`,
    ...extra,
  };
}

/* Manufacturer specs researched per model (cms/seed/model-specs.json, from
   CarDekho/CarWale/brochures) fill the technical fields and the variant's
   standard features. The owner's own values above win where both exist. */
type Spec = Record<string, unknown> & {
  variantFeatures?: string[];
  sources?: string[];
  notes?: string;
};
const specsFile = join(here, "model-specs.json");
const specs: Record<string, Spec> = existsSync(specsFile)
  ? JSON.parse(readFileSync(specsFile, "utf8"))
  : {};
const demoSpecsFile = join(here, "demo-specs.json");
if (existsSync(demoSpecsFile))
  Object.assign(specs, JSON.parse(readFileSync(demoSpecsFile, "utf8")));

/* Licensed photos (Wikimedia Commons, see cms/media/commons/credits.json)
   for demo listings, matched by make and model; studio cut-outs for all. */
type Credit = {
  model: string;
  year?: number;
  file: string;
  original?: string;
  angle?: string;
  author?: string;
  license?: string;
  source?: string;
};
const creditsFile = join(here, "../media/commons/credits.json");
const credits: Credit[] = existsSync(creditsFile)
  ? (JSON.parse(readFileSync(creditsFile, "utf8")).photos ?? [])
  : [];
const norm = (x: string) => x.toLowerCase().replace(/[^a-z0-9]+/g, "");
const cutoutsDir = join(here, "../media/cutouts");
const SPEC_KEYS = [
  "engineCc",
  "cylinders",
  "powerPs",
  "torqueNm",
  "gears",
  "mileageKmpl",
  "fuelTankL",
  "seats",
  "bootLitres",
  "groundClearanceMm",
  "lengthMm",
  "widthMm",
  "heightMm",
  "wheelbaseMm",
  "kerbWeightKg",
  "tyreSize",
  "wheelType",
  "airbags",
  "abs",
  "emissionNorm",
  "drivetrain",
  "safetyRating",
] as const;
const OWNER_WINS = new Set(["seats"]);
function colourFamily(colour = ""): string {
  const c = colour.toLowerCase();
  const pairs: [RegExp, string][] = [
    [/white|pearl|polar|orchid/, "white"],
    [/silver|silky/, "silver"],
    [/grey|gray|granite|magma/, "grey"],
    [/black|starry|onyx/, "black"],
    [/red|fiery|flame|maroon/, "red"],
    [/blue|denim|breeze|teal|aqua|speedy/, "blue"],
    [/brown|bronze|copper/, "brown"],
    [/yellow|gold/, "yellow"],
    [/green/, "green"],
    [/orange/, "orange"],
  ];
  return pairs.find(([re]) => re.test(c))?.[1] ?? "other";
}
for (const car of cars) {
  // Every car shows the price it was listed at, struck, beside today's.
  // Demo cars get a stand-in 3–8 % above; a real car's must be the owner's
  // genuine earlier asking price (TODO(owner) in PROJECT.md).
  if (!car.originalPrice && car.status !== "sold") {
    const seed = Number(String(car.stockId ?? "").replace(/\D/g, "")) || 1;
    const lift = 1.03 + (seed % 6) / 100;
    car.originalPrice = Math.ceil((Number(car.price) * lift) / 5000) * 5000;
  }
  // Our own cars: the cut-out made from the cover photo, when there is one.
  const cover = car.cover as { url: string; alt: string } | undefined;
  if (cover && !car.cutout) {
    const base = cover.url
      .split("/")
      .pop()!
      .replace(/\.[a-z]+$/i, "");
    if (existsSync(join(cutoutsDir, `${base}.png`)))
      car.cutout = img(`cutouts/${base}.png`, cover.alt);
  }
  // Demo cars: licensed photos of the same make and model.
  if (car.demo && !cover) {
    const want = norm(`${car.make} ${car.model}`);
    const mine = credits.filter((c) => norm(c.model) === want);
    if (mine.length) {
      const front =
        mine.find((c) => c.angle === "front-three-quarter") ?? mine[0];
      const alt =
        `${car.colour ?? ""} ${car.make} ${car.model}, ${String(front.angle ?? "front three-quarter").replace(/-/g, " ")} view (representative photo)`.trim();
      car.cutout = img(front.file, alt);
      if (front.original) car.cover = img(front.original, alt);
      car.photos = mine
        .filter((c) => c.original)
        .map((c) =>
          img(
            c.original!,
            `${car.make} ${car.model}, ${String(c.angle ?? "").replace(/-/g, " ")} view (representative photo)`,
          ),
        );
      car.photoCredit = [
        ...new Set(
          mine.map(
            (c) =>
              `${c.author ?? "Unknown"}, ${c.license ?? ""} — ${c.source ?? ""}`,
          ),
        ),
      ].join("\n");
    }
  }
  const spec = specs[car.slug];
  car.colourFamily ??= colourFamily(String(car.colour ?? ""));
  car.serviceHistory ??= car.demo ? "mixed" : "authorised";
  car.homeTestDrive ??= true;
  if (!spec) continue;
  for (const k of SPEC_KEYS) {
    const v = spec[k];
    if (v === null || v === undefined) continue;
    if (OWNER_WINS.has(k) && car[k] !== undefined) continue;
    car[k] = v;
  }
  if (Array.isArray(spec.variantFeatures)) {
    const own = Array.isArray(car.features) ? (car.features as string[]) : [];
    const known = new Set(featureItems.map((x) => x.slug));
    const researched = spec.variantFeatures.filter((x) => known.has(x));
    // Demo listings take the variant's researched equipment only; a real
    // listing keeps what the owner entered and gains the variant standard kit.
    car.features = car.demo
      ? researched
      : [...new Set([...own, ...researched])];
  }
  if (spec.sources?.length) car.specSources = spec.sources.join("\n");
}

const carItems = cars.map(({ slug, title, body, ...data }) =>
  item(slug, title, data, {
    body,
    seo: { description: String(data.summary ?? "") },
  }),
);

/* ======================================================================
   5. PARTNERS + NEW CARS — the new-car dealership partnerships
   ====================================================================== */

const partnerFields: Field[] = [
  f("brand", "Brand", "text", { required: true }),
  opt("channel", "Channel", ["arena", "nexa", "other"], true),
  f("dealerName", "Dealer name", "text"),
  f("dealerAddress", "Dealer address", "text"),
  f("offerHeadline", "Offer headline", "text"),
  f("offerSummary", "Offer summary", "text"),
  f("benefitUpTo", "Member benefit up to (₹)", "number"),
  f("validTill", "Offer valid till", "date"),
  f("termsConfirmed", "Terms confirmed in writing", "boolean"),
  f("active", "Active", "boolean"),
  f("heroImage", "Hero image", "image"),
];
const partnerItems = [
  item(
    "maruti-suzuki",
    "Maruti Suzuki",
    {
      brand: "Maruti Suzuki",
      channel: "arena",
      dealerName: "Authorised Maruti Suzuki Arena dealer, Golaghat",
      dealerAddress: "Golaghat, Assam",
      offerHeadline: "New Maruti Suzuki, with an extra member-only discount",
      offerSummary:
        "Buy any new Maruti Suzuki through Ground Zero and get an exclusive Ground Zero member benefit on top of the showroom's own offers.",
      benefitUpTo: 15000,
      validTill: "2027-01-31",
      termsConfirmed: false,
      active: true,
    },
    {
      body: "<p>The member benefit is in addition to the dealer's current consumer offers and is applied on the final invoice. Valid for Ground Zero members with a valid Member ID, on new cars booked through Ground Zero at our partner showroom. One benefit per car. Benefit amounts vary by model and variant and are confirmed in writing before booking. Ground Zero Cars is an independent referral partner and is not owned by Maruti Suzuki India Limited.</p>",
    },
  ),
];

const newCarFields: Field[] = [
  f("partner", "Partner", "reference", {
    collection: "partners",
    required: true,
  }),
  f("model", "Model", "text", { required: true }),
  opt("channel", "Showroom", ["arena", "nexa"], true),
  opt(
    "bodyType",
    "Body type",
    ["hatchback", "sedan", "suv", "muv", "compact-suv", "van"],
    true,
  ),
  f("priceFrom", "Ex-showroom from (₹)", "number", { required: true }),
  f("priceTo", "Ex-showroom to (₹)", "number"),
  f("fuels", "Fuel options", "text"),
  f("transmissions", "Transmissions", "text"),
  f("seats", "Seats", "text"),
  f("memberBenefit", "Member benefit (₹)", "number"),
  f("tagline", "One-line pitch", "text"),
  f("image", "Image", "image"),
  f("popular", "Popular", "boolean"),
  f("order", "Order", "number"),
];
const nc = (
  slug: string,
  model: string,
  channel: string,
  bodyType: string,
  priceFrom: number,
  priceTo: number,
  fuels: string,
  transmissions: string,
  seats: string,
  memberBenefit: number,
  tagline: string,
  order: number,
  popular = false,
) =>
  item(slug, model, {
    partner: "maruti-suzuki",
    model,
    channel,
    bodyType,
    priceFrom,
    priceTo,
    fuels,
    transmissions,
    seats,
    memberBenefit,
    tagline,
    order,
    popular,
  });
const newCarItems = [
  nc(
    "alto-k10",
    "Alto K10",
    "arena",
    "hatchback",
    370000,
    545000,
    "Petrol, CNG",
    "Manual, AMT",
    "4–5",
    5000,
    "India's easiest first car.",
    1,
  ),
  nc(
    "s-presso",
    "S-Presso",
    "arena",
    "hatchback",
    350000,
    525000,
    "Petrol, CNG",
    "Manual, AMT",
    "4–5",
    5000,
    "High seating, small footprint.",
    2,
  ),
  nc(
    "celerio",
    "Celerio",
    "arena",
    "hatchback",
    470000,
    673000,
    "Petrol, CNG",
    "Manual, AMT",
    "5",
    5000,
    "Best-in-class mileage for the daily run.",
    3,
  ),
  nc(
    "wagon-r",
    "Wagon R",
    "arena",
    "hatchback",
    499000,
    695000,
    "Petrol, CNG",
    "Manual, AMT",
    "5",
    7500,
    "Tall-boy space for the whole family.",
    4,
    true,
  ),
  nc(
    "swift",
    "Swift",
    "arena",
    "hatchback",
    579000,
    880000,
    "Petrol, CNG",
    "Manual, AMT",
    "5",
    10000,
    "The new Z-series Swift. Sporty and frugal.",
    5,
    true,
  ),
  nc(
    "dzire",
    "Dzire",
    "arena",
    "sedan",
    626000,
    931000,
    "Petrol, CNG",
    "Manual, AMT",
    "5",
    10000,
    "5-star safety rated compact sedan.",
    6,
    true,
  ),
  nc(
    "brezza",
    "Brezza",
    "arena",
    "compact-suv",
    826000,
    1301000,
    "Petrol, CNG",
    "Manual, Automatic",
    "5",
    15000,
    "The compact SUV Assam loves.",
    7,
    true,
  ),
  nc(
    "ertiga",
    "Ertiga",
    "arena",
    "muv",
    880000,
    1294000,
    "Petrol, CNG",
    "Manual, Automatic",
    "7",
    15000,
    "Seven seats, family-car comfort.",
    8,
    true,
  ),
  nc(
    "eeco",
    "Eeco",
    "arena",
    "van",
    521000,
    669000,
    "Petrol, CNG",
    "Manual",
    "5–7",
    5000,
    "Work van and family mover in one.",
    9,
  ),
  nc(
    "baleno",
    "Baleno",
    "nexa",
    "hatchback",
    599000,
    910000,
    "Petrol, CNG",
    "Manual, AMT",
    "5",
    10000,
    "Premium hatchback with a head-up display.",
    10,
  ),
  nc(
    "fronx",
    "Fronx",
    "nexa",
    "compact-suv",
    685000,
    1198000,
    "Petrol, CNG",
    "Manual, AMT, Automatic",
    "5",
    12500,
    "Coupé-style SUV with a turbo option.",
    11,
  ),
  nc(
    "grand-vitara",
    "Grand Vitara",
    "nexa",
    "suv",
    1077000,
    1972000,
    "Petrol, Strong hybrid, CNG",
    "Manual, Automatic",
    "5",
    15000,
    "Strong-hybrid SUV, up to 27.97 km/l.",
    12,
  ),
];

/* ======================================================================
   6. TESTIMONIALS
   ====================================================================== */

const testimonialFields: Field[] = [
  f("name", "Customer name", "text", { required: true }),
  f("city", "Town", "text"),
  f("car", "Car bought", "reference", { collection: "cars" }),
  f("carLabel", "Car (text, if not in stock list)", "text"),
  f("quote", "Quote", "text", { required: true }),
  f("rating", "Rating (1–5)", "number"),
  f("photo", "Photo", "image"),
  f("featured", "Featured", "boolean"),
  f("demo", "Demo (placeholder)", "boolean"),
];
const testimonialItems = [
  item("creta-golaghat", "Creta owner, Golaghat", {
    name: "Creta owner",
    city: "Golaghat",
    car: "2021-hyundai-creta-ex-petrol-gz0090",
    carLabel: "2021 Hyundai Creta EX",
    quote:
      "He showed us every scratch before we asked. Papers were ready, the RC transfer was done for us, and the car drives like new.",
    rating: 5,
    photo: img(
      "creta-handover-to-customer-golaghat.jpg",
      "Customer in a gamosa standing with the founder beside the white Creta",
    ),
    featured: true,
    demo: true,
  }),
  item("brezza-jorhat", "Brezza owner, Jorhat", {
    name: "Pranjal D.",
    city: "Jorhat",
    car: "2018-maruti-suzuki-vitara-brezza-zdi-gz0086",
    carLabel: "2018 Maruti Vitara Brezza ZDi",
    quote:
      "I compared prices on three websites. Ground Zero's was fair and there was no pressure. The papers were ready in two days.",
    rating: 5,
    featured: true,
    demo: true,
  }),
  item("i20-dergaon", "i20 owner, Dergaon", {
    name: "Ankita S.",
    city: "Dergaon",
    car: "2017-hyundai-elite-i20-asta-gz0081",
    carLabel: "2017 Hyundai Elite i20 Asta",
    quote:
      "My first car. They brought it home for a test drive and explained every document in Assamese. Very trustworthy.",
    rating: 5,
    featured: true,
    demo: true,
  }),
];

/* ======================================================================
   7. FAQS
   ====================================================================== */

const faqFields: Field[] = [
  opt(
    "category",
    "Category",
    ["buying", "paperwork", "selling", "membership"],
    true,
  ),
  f("order", "Order", "number"),
];
const faq = (
  slug: string,
  q: string,
  category: string,
  order: number,
  a: string,
) => item(slug, q, { category, order }, { body: `<p>${a}</p>` });
const faqItems = [
  faq(
    "is-the-price-negotiable",
    "Are your prices fixed?",
    "buying",
    1,
    "We price every car at a fair market value after checking CarDekho, CarWale and OLX for the same model, year and kilometres — so the price you see is already our best price. Talk to us on WhatsApp if something doesn't feel right.",
  ),
  faq(
    "can-i-test-drive",
    "Can I take a test drive at home?",
    "buying",
    2,
    "Yes. Within Golaghat, Dergaon, Bokakhat and Numaligarh we can bring the car to your home or office. Book a slot on WhatsApp or call us.",
  ),
  faq(
    "what-is-checked",
    "What does “Ground Zero Checked” mean?",
    "buying",
    3,
    "Every car goes through our inspection of the engine and gearbox, body and paint, electricals and AC, tyres and brakes, and interior. We publish the scores and the honest flaws on each car's page, and we check every car for flood damage.",
  ),
  faq(
    "flood-damage",
    "How do you know a car is not flood-affected?",
    "buying",
    4,
    "We check for water lines, silt and rust under the carpets and seat rails, corrosion on wiring and connectors, and the service history. A flood-affected car is never listed.",
  ),
  faq(
    "how-to-book",
    "How do I reserve a car?",
    "buying",
    5,
    "Pay a refundable token of ₹5,000 by UPI and we hold the car for you for 3 days. If the car or paperwork is not as described, the token is refunded in full.",
  ),
  faq(
    "rc-transfer",
    "Who handles the RC transfer?",
    "paperwork",
    1,
    "We do. We prepare Form 29 and Form 30, collect the NOC where needed and file the transfer at the RTO. You receive the new RC at home, usually within 30–45 days.",
  ),
  faq(
    "documents-needed",
    "Which documents do I need to buy a car?",
    "paperwork",
    2,
    "Aadhaar, PAN and two passport-size photos. We fill in the transfer forms for you.",
  ),
  faq(
    "other-state-car",
    "Can I buy a car registered outside Assam?",
    "paperwork",
    3,
    "Yes. Such cars carry a NOC (Form 28) from the original RTO and need re-registration in Assam. We tell you the cost up front and handle the process.",
  ),
  faq(
    "car-loan",
    "Do you offer EMI or car loans?",
    "buying",
    6,
    "No. We don't offer EMI or arrange car loans; you pay the price to us directly. If you want a loan, you can take one from your own bank, and we complete the sale once the full amount reaches us.",
  ),
  faq(
    "sell-my-car",
    "Do you buy cars?",
    "selling",
    1,
    "Yes. Send the details and a few photos on WhatsApp or through the Sell your car form, and we'll call you with an offer, usually the same day.",
  ),
  faq(
    "how-is-price-decided",
    "How do you decide the price you offer for my car?",
    "selling",
    2,
    "We look at the model, year, kilometres, ownership, service history and condition, and compare live prices for the same car on CarDekho, CarWale and OLX. You get one clear, fair offer — no hidden deductions later.",
  ),
  faq(
    "when-do-i-get-paid",
    "When do I get paid?",
    "selling",
    3,
    "On the day we take the car, by bank transfer (NEFT/IMPS/UPI). If your car has a loan, we pay the bank directly to close it, collect the NOC and pay you the balance.",
  ),
  faq(
    "documents-to-sell",
    "Which documents do I need to sell?",
    "selling",
    4,
    "The RC, insurance, PUC, your Aadhaar and PAN, both keys and the service book if you have it. If the car had a loan, the bank NOC and Form 35. We fill Form 29 and Form 30 for you.",
  ),
  faq(
    "what-is-membership",
    "What is a Ground Zero membership?",
    "membership",
    1,
    "It's free. You get a Member ID by WhatsApp, which unlocks our exclusive extra discount on new cars at our partner showrooms, plus early access to new stock.",
  ),
  faq(
    "how-to-use-member-id",
    "How do I use my Member ID at the showroom?",
    "membership",
    2,
    "Book your new car through us. We register your Member ID with our partner showroom, and the member benefit is applied on your final invoice.",
  ),
];

/* ======================================================================
   8. SECTIONS — page building blocks. `component` names the block that
   renders it (the registry in src/components/content/SectionRenderer.astro),
   `variant` its look. Editors reorder, hide and rewrite sections freely.
   ====================================================================== */

export const SECTION_COMPONENTS = [
  "hero",
  "budget-browser",
  "brand-browser",
  "body-type-browser",
  "featured-cars",
  "trust-strip",
  "why-us",
  "partner-offer",
  "how-it-works",
  "sold-strip",
  "testimonials",
  "founder",
  "sell-cta",
  "faq",
  "stats",
  "cta-banner",
] as const;
export const SECTION_VARIANTS = [
  "default",
  "split",
  "centered",
  "compact",
  "dark",
  "brand",
  "cards",
  "steps",
  "checklist",
] as const;

const sectionFields: Field[] = [
  opt(
    "page",
    "Page",
    ["home", "new-cars", "about", "sell", "finance", "membership", "contact"],
    true,
  ),
  opt("component", "Component", [...SECTION_COMPONENTS], true),
  opt("variant", "Variant", [...SECTION_VARIANTS]),
  opt("theme", "Colour theme", ["inherit", "light", "dark", "brand"]),
  f("order", "Order on the page", "number", { required: true }),
  f("enabled", "Show this section", "boolean"),
  f("anchor", "Anchor id", "text"),
  f("eyebrow", "Eyebrow", "text"),
  f("heading", "Heading", "text"),
  f("subheading", "Subheading", "text"),
  f("image", "Image", "image"),
  f("buttonLabel", "Button label", "text"),
  f("buttonHref", "Button link", "link"),
  f("button2Label", "Second button label", "text"),
  f("button2Href", "Second button link", "link"),
  f("limit", "How many items to show", "number"),
  f("filter", "Which items (e.g. a FAQ category)", "text"),
];
const sec = (slug: string, title: string, data: Record<string, unknown>) =>
  item(slug, title, {
    enabled: true,
    theme: "inherit",
    variant: "default",
    ...data,
  });
const sectionItems = [
  sec("home-hero", "Home — hero", {
    page: "home",
    component: "hero",
    variant: "split",
    order: 10,
    heading: "Checked used cars in {place}",
    subheading:
      "delivered across the Northeast · fixed, fair prices · RC transfer done for you",
    buttonLabel: "See member prices",
    buttonHref: "/new-cars/maruti-suzuki",
    button2Label: "Selling your car? Get a price today",
    button2Href: "/sell-your-car",
    image: img(
      "hector-plus-black-front-three-quarter.jpg",
      "Black MG Hector Plus on a forest road",
    ),
  }),
  sec("home-trust", "Home — trust strip", {
    page: "home",
    component: "trust-strip",
    variant: "compact",
    order: 15,
    enabled: false,
  }),
  sec("home-brands", "Home — browse by brand", {
    page: "home",
    component: "brand-browser",
    order: 18,
    heading: "Browse by brand",
    buttonLabel: "All cars",
    buttonHref: "/cars",
    limit: 12,
  }),
  sec("home-budget", "Home — browse by budget", {
    page: "home",
    component: "budget-browser",
    order: 20,
    heading: "Cars by budget",
    subheading: "Pick the price range you have in mind.",
  }),
  sec("home-featured", "Home — fresh arrivals", {
    page: "home",
    component: "featured-cars",
    variant: "cards",
    order: 30,
    heading: "Fresh arrivals",
    buttonLabel: "View all cars",
    buttonHref: "/cars",
    limit: 6,
  }),
  sec("home-body", "Home — browse by type", {
    page: "home",
    component: "body-type-browser",
    order: 40,
    heading: "Browse by body type",
  }),
  sec("home-why", "Home — why Ground Zero", {
    page: "home",
    component: "why-us",
    variant: "checklist",
    order: 50,
    heading: "Ground Zero Checked",
    subheading:
      "Every car is inspected and scored before it is listed. The report, flaws included, is on the car's page.",
  }),
  sec("home-partner", "Home — Maruti Suzuki offer", {
    page: "home",
    component: "partner-offer",
    variant: "brand",
    theme: "brand",
    order: 60,
    heading: "New Maruti Suzuki at the member price",
    subheading:
      "An extra discount at our partner Arena showroom in Golaghat, on top of the showroom's own offers.",
    buttonLabel: "See member prices",
    buttonHref: "/new-cars/maruti-suzuki",
    button2Label: "Get my free Member ID",
    button2Href: "/membership",
    filter: "maruti-suzuki",
  }),
  sec("home-how", "Home — how it works", {
    page: "home",
    component: "how-it-works",
    variant: "steps",
    order: 70,
    heading: "How buying works",
  }),
  sec("home-sold", "Home — recently delivered", {
    page: "home",
    component: "sold-strip",
    order: 80,
    heading: "Recently delivered",
    buttonLabel: "See all deliveries",
    buttonHref: "/sold",
    limit: 8,
  }),
  sec("home-testimonials", "Home — testimonials", {
    page: "home",
    component: "testimonials",
    order: 90,
    heading: "Buyer reviews",
    limit: 3,
  }),
  sec("home-founder", "Home — founder", {
    page: "home",
    component: "founder",
    variant: "split",
    order: 100,
    eyebrow: "From the founder",
    heading: "“I sell every car as if my own family is buying it.”",
    subheading:
      "Ground Zero started with friends and family asking me to find them a good car. Today every car still goes through my own hands — I inspect it, photograph the flaws, and stay on WhatsApp long after you drive home.",
    buttonLabel: "Our story",
    buttonHref: "/about",
    image: img(
      "founder-in-front-of-white-creta.jpg",
      "The founder standing in front of a white Hyundai Creta",
    ),
  }),
  sec("home-sell", "Home — sell your car", {
    page: "home",
    component: "sell-cta",
    variant: "dark",
    theme: "dark",
    order: 110,
    heading: "Selling your car? Get a price today.",
    subheading:
      "Send a few photos on WhatsApp. We pay instantly and handle the RC transfer.",
    buttonLabel: "Get my offer",
    buttonHref: "/sell-your-car",
  }),
  sec("home-faq", "Home — FAQ", {
    page: "home",
    component: "faq",
    variant: "split",
    order: 120,
    heading: "Questions about buying",
    filter: "buying,paperwork",
    limit: 6,
    buttonLabel: "Ask us on WhatsApp",
    buttonHref: "/contact",
  }),
  // New cars page
  sec("new-how", "New cars — how membership works", {
    page: "new-cars",
    component: "how-it-works",
    variant: "steps",
    order: 20,
    eyebrow: "How it works",
    heading: "Your member discount in four steps",
  }),
  sec("new-faq", "New cars — FAQ", {
    page: "new-cars",
    component: "faq",
    variant: "split",
    order: 40,
    eyebrow: "Questions",
    heading: "About the member offer",
    filter: "membership",
  }),
];

/* Repeated items inside a section: steps, reasons, stats. */
const sectionItemFields: Field[] = [
  f("section", "Section", "reference", {
    collection: "sections",
    required: true,
  }),
  f("order", "Order", "number"),
  f("icon", "Icon (Phosphor name)", "text"),
  f("text", "Text", "text"),
  f("value", "Value (for stats)", "text"),
  f("image", "Image", "image"),
  f("href", "Link", "link"),
];
const si = (
  slug: string,
  section: string,
  order: number,
  title: string,
  text: string,
  icon = "",
  value = "",
) => item(slug, title, { section, order, title, text, icon, value });
const sectionItemItems = [
  si(
    "why-checked",
    "home-why",
    1,
    "Ground Zero Checked",
    "Engine, body, electricals, tyres and interior — scored and published for every car, flaws included.",
    "seal-check",
  ),
  si(
    "why-flood",
    "home-why",
    2,
    "Flood-free promise",
    "Assam floods every year. We check every car for water damage and never list a flood-affected one.",
    "drop-slash",
  ),
  si(
    "why-rc",
    "home-why",
    3,
    "Paperwork handled",
    "Form 29/30, NOC, insurance transfer and RC — we do it all. You get the new RC at home.",
    "files",
  ),
  si(
    "why-price",
    "home-why",
    4,
    "Fair, fixed prices",
    "Each price is checked against CarDekho, CarWale and OLX listings for the same model, year and kilometres.",
    "tag",
  ),
  si(
    "trust-checked",
    "home-trust",
    1,
    "Checked cars",
    "Scored inspection on every car",
    "seal-check",
  ),
  si(
    "trust-flood",
    "home-trust",
    2,
    "Flood-free",
    "Checked for water damage",
    "drop-slash",
  ),
  si("trust-rc", "home-trust", 3, "RC transfer done for you", "", "files"),
  si(
    "trust-drive",
    "home-trust",
    4,
    "Home test drive",
    "Golaghat & nearby",
    "steering-wheel",
  ),
  si(
    "how-1",
    "home-how",
    1,
    "Pick a car",
    "Browse photos, inspection scores and prices. Shortlist or share with family.",
    "magnifying-glass",
  ),
  si(
    "how-2",
    "home-how",
    2,
    "WhatsApp or call",
    "Ask anything. We reply in minutes, in Assamese, Hindi or English.",
    "whatsapp-logo",
  ),
  si(
    "how-3",
    "home-how",
    3,
    "Test drive & reserve",
    "Drive it at home. Hold it with a refundable ₹5,000 token.",
    "key",
  ),
  si(
    "how-4",
    "home-how",
    4,
    "Drive home",
    "Pay, sign and take the keys. We file the RC transfer for you.",
    "car-simple",
  ),
  si(
    "new-1",
    "new-how",
    1,
    "Join free",
    "Get your Ground Zero Member ID on WhatsApp in a minute.",
    "identification-card",
  ),
  si(
    "new-2",
    "new-how",
    2,
    "Choose your car",
    "Pick the model and variant. We confirm your member benefit in writing.",
    "car-simple",
  ),
  si(
    "new-3",
    "new-how",
    3,
    "Book through us",
    "We book it at our partner showroom with your Member ID.",
    "handshake",
  ),
  si(
    "new-4",
    "new-how",
    4,
    "Save on the invoice",
    "The member benefit comes off your final invoice. Drive home.",
    "receipt",
  ),
];

/* ---------------- the export ---------------- */

const exportData: CmsExport = {
  source: "groundzero:seed",
  warnings: [],
  collections: [
    collection("settings", "Settings", settingsFields, settingsItems),
    collection("navLinks", "Navigation", navFields, navItems),
    collection("features", "Car features", featureFields, featureItems),
    collection("cars", "Cars", carFields, carItems, {
      route: "/cars",
      bodyField: "description",
    }),
    collection("partners", "New-car partners", partnerFields, partnerItems, {
      route: "/new-cars",
      bodyField: "terms",
    }),
    collection("newCars", "New car models", newCarFields, newCarItems),
    collection(
      "testimonials",
      "Testimonials",
      testimonialFields,
      testimonialItems,
    ),
    collection("faqs", "FAQs", faqFields, faqItems, { bodyField: "answer" }),
    collection("sections", "Page sections", sectionFields, sectionItems),
    collection(
      "sectionItems",
      "Section items",
      sectionItemFields,
      sectionItemItems,
    ),
  ],
};

const out = join(here, "groundzero.json");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, JSON.stringify(exportData, null, 2) + "\n");
console.log(
  `wrote ${out}: ${exportData.collections.map((c) => `${c.key} ${c.items.length}`).join(", ")}`,
);
