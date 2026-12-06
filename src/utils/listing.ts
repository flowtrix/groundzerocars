/**
 * The used-car listing's filter vocabulary: the bands and labels behind every
 * filter on /cars and the SEO landing pages, the fields each car carries for
 * `FilterItem`, and the options each filter group offers. Keys and values here
 * ARE the /cars URL contract (docs/BUILD-BRIEF.md): change one and every link
 * into the listing changes with it.
 */
import { carFacts, getFeatures, type Car } from "@/utils/content.ts";
import {
  BUDGET_BANDS,
  EMI_BANDS,
  KM_BANDS,
  BODY_LABEL,
  FUEL_LABEL,
  TRANSMISSION_LABEL,
} from "@/utils/inr.ts";

export type Option = { value: string; label: string };

/** EMI chips, written the way PLAN.md §6.3 lists them. */
export const EMI_CHIP: Record<string, string> = {
  "emi-under-8k": "Under ₹8,000",
  "emi-8-12k": "₹8–12k",
  "emi-12-18k": "₹12–18k",
  "emi-18k-plus": "₹18k+",
};

export const ENGINE_BANDS = [
  { id: "under-1000", label: "Under 1,000 cc", max: 1000 },
  { id: "1000-1200", label: "1,000 – 1,200 cc", max: 1200 },
  { id: "1200-1500", label: "1,200 – 1,500 cc", max: 1500 },
  { id: "1500-2000", label: "1,500 – 2,000 cc", max: 2000 },
  { id: "2000-plus", label: "2,000 cc +", max: Infinity },
] as const;

export const POWER_BANDS = [
  { id: "under-80", label: "Under 80 PS", max: 80 },
  { id: "80-110", label: "80 – 110 PS", max: 110 },
  { id: "110-150", label: "110 – 150 PS", max: 150 },
  { id: "150-plus", label: "150 PS +", max: Infinity },
] as const;

/** "At least" thresholds: a car carries every one it meets. */
export const MILEAGE_STEPS = [15, 18, 20, 25] as const;
export const SCORE_STEPS = [
  { value: "9", label: "9+ · Excellent" },
  { value: "8", label: "8+ · Very good" },
  { value: "7", label: "7+ · Good" },
] as const;

export const OWNER_OPTIONS: Option[] = [
  { value: "1", label: "1st owner" },
  { value: "2", label: "2nd owner" },
  { value: "3", label: "3rd owner +" },
];
export const SEAT_OPTIONS: Option[] = [
  { value: "5", label: "5 seats" },
  { value: "6", label: "6 seats" },
  { value: "7", label: "7+ seats" },
];
export const AIRBAG_OPTIONS: Option[] = [
  { value: "2", label: "2 airbags" },
  { value: "4", label: "4 airbags" },
  { value: "6", label: "6+ airbags" },
];
export const EMISSION_LABEL: Record<string, string> = {
  bs3: "BS3",
  bs4: "BS4",
  bs6: "BS6",
  "bs6-2": "BS6 Phase 2",
};
export const DRIVETRAIN_LABEL: Record<string, string> = {
  fwd: "Front-wheel drive",
  rwd: "Rear-wheel drive",
  awd: "All-wheel drive",
  "4wd": "4×4 (4WD)",
};
export const REGISTRATION_LABEL: Record<string, string> = {
  assam: "Assam registered",
  "other-state": "Other state (NOC)",
};
export const INSURANCE_LABEL: Record<string, string> = {
  comprehensive: "Comprehensive",
  "third-party": "Third party",
  "valid-6m": "Valid 6+ months",
};
export const STATUS_LABEL: Record<string, string> = {
  available: "Available now",
  booked: "Booked",
};
export const WHEELS_LABEL: Record<string, string> = {
  alloy: "Alloy wheels",
  steel: "Steel wheels",
};
export const SERVICE_LABEL: Record<string, string> = {
  authorised: "Authorised service centre",
  mixed: "Mixed / local garage",
};

/** Colour families, in the order buyers scan them, with a paint swatch each. */
export const COLOURS: { value: string; label: string; swatch: string }[] = [
  { value: "white", label: "White", swatch: "white" },
  { value: "silver", label: "Silver", swatch: "silver" },
  { value: "grey", label: "Grey", swatch: "dimgray" },
  { value: "black", label: "Black", swatch: "black" },
  { value: "red", label: "Red", swatch: "firebrick" },
  { value: "blue", label: "Blue", swatch: "royalblue" },
  { value: "brown", label: "Brown", swatch: "sienna" },
  { value: "yellow", label: "Yellow", swatch: "gold" },
  { value: "green", label: "Green", swatch: "seagreen" },
  { value: "orange", label: "Orange", swatch: "darkorange" },
  { value: "other", label: "Other", swatch: "transparent" },
];

/** The features worth filtering by, in this order. */
export const FILTER_FEATURES = [
  "sunroof",
  "rear-camera",
  "rear-parking-sensors",
  "touchscreen",
  "android-auto",
  "alloy-wheels",
  "climate-control",
  "cruise-control",
  "keyless-entry",
  "push-start",
  "six-airbags",
  "captain-seats",
  "leather-seats",
  "connected-car",
  "led-lamps",
  "isofix",
] as const;

/** Hand-picked shelves: a car carries every one it fits. */
export const COLLECTIONS: { value: string; label: string; icon: string }[] = [
  { value: "great-deal", label: "Big price drop", icon: "trend-down" },
  { value: "first-owner", label: "1st owner", icon: "user-check" },
  { value: "low-km", label: "Under 30,000 km", icon: "gauge" },
  { value: "family", label: "7-seaters", icon: "users-three" },
  { value: "fuel-saver", label: "Fuel savers", icon: "leaf" },
  { value: "automatic", label: "Automatic", icon: "steering-wheel" },
  { value: "first-car", label: "Under ₹4 Lakh", icon: "key" },
];

function collectionsOf(d: Car["data"], priceDrop: number) {
  const tags: string[] = [];
  if (priceDrop >= 40000) tags.push("great-deal");
  if (d.owners === 1) tags.push("first-owner");
  if (d.km < 30000) tags.push("low-km");
  if ((d.seats ?? 0) >= 7) tags.push("family");
  if ((d.mileageKmpl ?? 0) >= 20 || d.fuel === "cng" || d.fuel === "electric")
    tags.push("fuel-saver");
  if (d.transmission !== "manual") tags.push("automatic");
  if (d.price < 400000) tags.push("first-car");
  return tags;
}

/** Crash-test stars from a rating like "Global NCAP 4-star (2022)". */
const ncapStars = (rating?: string | null) => {
  const m = /(\d)\s*-?\s*star/i.exec(rating ?? "");
  return m ? m[1] : undefined;
};

/** "Year & above" steps, newest first. */
export const YEAR_STEPS = [
  2024, 2022, 2020, 2018, 2016, 2014, 2012, 2010,
] as const;
/** "Or less" kilometre steps. */
export const KM_STEPS = [
  10000, 30000, 50000, 75000, 100000, 125000, 150000,
] as const;

/** Sort orders: `field-direction`, the first the default. */
export const SORT_OPTIONS: Option[] = [
  { value: "listed-desc", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "km-asc", label: "Lowest km" },
  { value: "year-desc", label: "Newest model year" },
];

const bandOf = <T extends readonly { id: string; max: number }[]>(
  bands: T,
  n?: number,
) =>
  n === undefined || n <= 0
    ? undefined
    : (bands.find((b) => n < b.max) ?? bands[bands.length - 1]).id;

const HALF_YEAR = 182 * 24 * 60 * 60 * 1000;

/** Everything `FilterItem` filters and sorts one car by. */
export async function listingFields(car: Car) {
  const d = car.data;
  const facts = await carFacts(car);
  const airbags = d.airbags ?? 0;
  const insurance: string[] = [];
  if (d.insuranceType === "comprehensive" || d.insuranceType === "third-party")
    insurance.push(d.insuranceType);
  if (
    d.insuranceType !== "expired" &&
    d.insuranceValidTill &&
    +d.insuranceValidTill - Date.now() >= HALF_YEAR
  )
    insurance.push("valid-6m");

  return {
    budget: facts.budgetBand,
    emi: facts.emiBand,
    make: d.make,
    model: d.model,
    // Brand and model in one key, so ticking a brand and a model of another
    // brand widens the list (either one) instead of emptying it.
    brand: [d.make, `${d.make} ${d.model}`],
    kmNum: d.km,
    tag: collectionsOf(d, facts.priceDrop),
    body: d.bodyType,
    fuel: d.fuel,
    transmission: d.transmission,
    owners: String(Math.min(Math.max(d.owners, 1), 3)),
    // The number first, so `km-asc` sorts by it; the band for the filter.
    km: [d.km, facts.kmBand],
    seats: d.seats ? String(Math.min(Math.max(d.seats, 5), 7)) : undefined,
    year: d.mfgYear,
    price: d.price,
    listed: d.listedOn,
    colour: d.colourFamily,
    feature: d.features.map((f) => f.id),
    airbags:
      airbags >= 6 ? "6" : airbags >= 4 ? "4" : airbags >= 1 ? "2" : undefined,
    engine: bandOf(ENGINE_BANDS, d.engineCc),
    mileage: MILEAGE_STEPS.filter((s) => (d.mileageKmpl ?? 0) >= s).map(String),
    power: bandOf(POWER_BANDS, d.powerPs),
    emission: d.emissionNorm,
    drivetrain: d.drivetrain,
    registration: d.registrationState,
    rto: d.rto,
    insurance,
    score: SCORE_STEPS.filter(
      (s) => (d.inspectionScore ?? 0) >= Number(s.value),
    ).map((s) => s.value),
    status: d.status === "sold" ? undefined : d.status,
    deal: facts.priceDrop >= 40000 ? "price-drop" : undefined,
    ncap: ncapStars(d.safetyRating),
    wheels: d.wheelType,
    service: d.serviceHistory === "none" ? undefined : d.serviceHistory,
    text: [d.make, d.model, d.variant, d.colour, d.title, d.stockId]
      .filter(Boolean)
      .join(" "),
  };
}

export type ListingFields = Awaited<ReturnType<typeof listingFields>>;

/** One filter group's options; `present` lists the values any car carries. */
const pick = (all: Option[], present: Set<string>, keepAll = false) =>
  keepAll ? all : all.filter((o) => present.has(o.value));

const fromLabels = (labels: Record<string, string>, present: Set<string>) =>
  Object.entries(labels)
    .filter(([value]) => present.has(value))
    .map(([value, label]) => ({ value, label }));

/**
 * The options of every filter group for this set of cars. A group whose
 * field no car carries comes back empty, and the panel leaves it out.
 * Bands keep every step (an empty one shows disabled, so the scale reads
 * whole); lists such as makes and colours keep only what is in stock.
 */
export async function listingFacets(
  rows: ListingFields[],
  rtoNames: Record<string, string> = {},
) {
  const seen = (key: keyof ListingFields) => {
    const set = new Set<string>();
    for (const row of rows) {
      const v = row[key];
      for (const x of Array.isArray(v) ? v : [v])
        if (x !== undefined && x !== null && x !== "") set.add(String(x));
    }
    return set;
  };
  const any = (key: keyof ListingFields) => seen(key).size > 0;

  const makes = [...seen("make")].sort((a, b) => a.localeCompare(b));
  // Models in make order, then by name; each remembers its make.
  const modelMake = new Map(rows.map((r) => [r.model, r.make] as const));
  const models = [...modelMake.keys()].sort(
    (a, b) =>
      makes.indexOf(modelMake.get(a)!) - makes.indexOf(modelMake.get(b)!) ||
      a.localeCompare(b),
  );

  const featureEntries = (await getFeatures([...seen("feature")])).sort(
    (a, b) => (a.data.order ?? 0) - (b.data.order ?? 0),
  );

  const years = [...seen("year")].map(Number).sort((a, b) => b - a);

  // Brands by stock, each with its models by stock.
  const brandCount = new Map<string, number>();
  const modelCount = new Map<string, number>();
  for (const r of rows) {
    brandCount.set(r.make, (brandCount.get(r.make) ?? 0) + 1);
    const key = `${r.make}\n${r.model}`;
    modelCount.set(key, (modelCount.get(key) ?? 0) + 1);
  }
  const brands = [...brandCount.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([make, total]) => ({
      make,
      total,
      models: [...modelCount.entries()]
        .filter(([k]) => k.startsWith(`${make}\n`))
        .map(([k, n]) => ({ model: k.split("\n")[1], total: n }))
        .sort((a, b) => b.total - a.total || a.model.localeCompare(b.model)),
    }));
  const popularModels = [...modelCount.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([k]) => {
      const [make, model] = k.split("\n");
      return { make, model };
    });
  const prices = rows.map((r) => r.price);
  const minYear = Math.min(...rows.map((r) => r.year));
  const maxKm = Math.max(...rows.map((r) => r.kmNum));
  const tagsSeen = seen("tag");

  return {
    brands,
    popularModels,
    priceMin: Math.floor(Math.min(...prices) / 100000) * 100000,
    priceMax: Math.ceil(Math.max(...prices) / 100000) * 100000,
    yearSteps: YEAR_STEPS.filter((y) => y >= minYear - 1),
    kmSteps: KM_STEPS.filter((k, i) => i === 0 || KM_STEPS[i - 1] < maxKm),
    collections: COLLECTIONS.filter((c) => tagsSeen.has(c.value)),
    budget: BUDGET_BANDS.map((b) => ({ value: b.id, label: b.short })),
    emi: EMI_BANDS.map((b) => ({ value: b.id, label: EMI_CHIP[b.id] })),
    make: makes.map((m) => ({ value: m, label: m })),
    model: models.map((m) => ({ value: m, label: m })),
    modelMake: Object.fromEntries(modelMake),
    body: Object.keys(BODY_LABEL)
      .filter((b) => b !== "van")
      .map((b) => ({ value: b, label: BODY_LABEL[b] })),
    fuel: Object.entries(FUEL_LABEL)
      .filter(([v]) => v !== "hybrid" || seen("fuel").has(v))
      .map(([value, label]) => ({ value, label })),
    transmission: Object.entries(TRANSMISSION_LABEL).map(([value, label]) => ({
      value,
      label,
    })),
    owners: OWNER_OPTIONS,
    km: KM_BANDS.map((b) => ({ value: b.id, label: b.label })),
    seats: any("seats") ? SEAT_OPTIONS : [],
    years,
    colour: COLOURS.filter((c) => seen("colour").has(c.value)),
    feature: featureEntries.map((f) => ({
      value: f.id,
      label: f.data.title,
      icon: f.data.icon,
      group: f.data.group,
    })),
    ncap: ["5", "4", "3", "2", "1"].filter((n) => seen("ncap").has(n)),
    airbags: any("airbags") ? AIRBAG_OPTIONS : [],
    engine: any("engine")
      ? ENGINE_BANDS.map((b) => ({ value: b.id, label: b.label }))
      : [],
    mileage: any("mileage")
      ? MILEAGE_STEPS.map((s) => ({ value: String(s), label: `${s}+ km/l` }))
      : [],
    power: any("power")
      ? POWER_BANDS.map((b) => ({ value: b.id, label: b.label }))
      : [],
    emission: fromLabels(EMISSION_LABEL, seen("emission")),
    drivetrain: fromLabels(DRIVETRAIN_LABEL, seen("drivetrain")),
    registration: fromLabels(REGISTRATION_LABEL, seen("registration")),
    rto: [...seen("rto")]
      .sort()
      .map((value) => ({ value, label: rtoNames[value] ?? value })),
    insurance: pick(
      Object.entries(INSURANCE_LABEL).map(([value, label]) => ({
        value,
        label,
      })),
      seen("insurance"),
    ),
    score: any("score") ? SCORE_STEPS.map((s) => ({ ...s })) : [],
    status: fromLabels(STATUS_LABEL, seen("status")),
    deal: any("deal") ? [{ value: "price-drop", label: "Price dropped" }] : [],
    wheels: fromLabels(WHEELS_LABEL, seen("wheels")),
    service: fromLabels(SERVICE_LABEL, seen("service")),
  };
}

/** "AS-05 Golaghat" for the RTO options, from the cars themselves. */
export const rtoLabels = (cars: Car[]) =>
  Object.fromEntries(
    cars
      .filter((c) => c.data.rto)
      .map((c) => [
        c.data.rto!,
        `${c.data.rto} ${c.data.rtoCity ?? ""}`.trim(),
      ]),
  );
