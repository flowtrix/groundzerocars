/**
 * Queries and derived values for a car's own page (`/cars/[slug]`). Reads
 * content only through `@/utils/content.ts`.
 */
import type { ImageMetadata } from "astro";
import { getStock, type Car } from "@/utils/content.ts";

export type PhotoCategory =
  "Exterior" | "Interior" | "Engine" | "Flaws" | "Delivery";
export type CarPhoto = {
  src: ImageMetadata;
  alt: string;
  category: PhotoCategory;
  studio?: boolean;
};

// Until photos carry their own category field, the alt text decides. First
// rule that matches wins; anything else is an exterior shot.
const CATEGORY_RULES: [PhotoCategory, RegExp][] = [
  [
    "Delivery",
    /hand(ing|ed)?[ -]?over|handover|deliver|customer|garland|puja/i,
  ],
  ["Flaws", /scratch|dent|chip|flaw|rust|crack|worn|wear/i],
  ["Engine", /engine bay|under the bonnet|engine/i],
  [
    "Interior",
    /dashboard|seat|steering|interior|cabin|boot|touchscreen|gear|console|odometer|cluster/i,
  ],
];

export const photoCategory = (alt: string): PhotoCategory =>
  CATEGORY_RULES.find(([, rule]) => rule.test(alt))?.[0] ?? "Exterior";

/** Every photo of a car, cover first, without repeats, each with its category. */
export function carPhotos(car: Car): CarPhoto[] {
  const seen = new Set<string>();
  const list = [car.data.cover, ...car.data.photos].filter(
    (p): p is { src: ImageMetadata; alt: string } => Boolean(p?.src),
  );
  const photos: CarPhoto[] = list
    .filter((p) => (seen.has(p.src.src) ? false : (seen.add(p.src.src), true)))
    .map((p) => ({ ...p, category: photoCategory(p.alt) }));
  // The studio cut-out leads, on its own clean stage, as the big sites do.
  const cutout = (car.data as { cutout?: { src: ImageMetadata; alt: string } })
    .cutout;
  if (cutout?.src && car.data.status !== "sold")
    photos.unshift({ ...cutout, category: "Exterior", studio: true });
  // A sold car leads with its delivery moment: the proof it went home.
  if (car.data.status === "sold") {
    const delivery = photos.filter((p) => p.category === "Delivery");
    return [...delivery, ...photos.filter((p) => p.category !== "Delivery")];
  }
  return photos;
}

/** The handover photo of a sold car, when there is one. */
export const deliveryPhoto = (car: Car) =>
  carPhotos(car).find((p) => p.category === "Delivery");

/** Photos in the order categories are browsed, grouped. */
export function photoGroups(photos: CarPhoto[]) {
  const order: PhotoCategory[] = [
    "Delivery",
    "Exterior",
    "Interior",
    "Engine",
    "Flaws",
  ];
  return order
    .map((category) => ({
      category,
      photos: photos
        .map((photo, index) => ({ ...photo, index }))
        .filter((p) => p.category === category),
    }))
    .filter((group) => group.photos.length > 0);
}

/** Price window for "similar": the same body type, or within ±₹1.5 Lakh. */
export const SIMILAR_PRICE_WINDOW = 1_50_000;

/**
 * Cars to show beside this one: the same body type or a price within
 * ±₹1.5 Lakh, closest first (a matching body type counts as ₹1 Lakh closer),
 * available before booked. Topped up with the nearest prices so the strip is
 * never empty while there is stock.
 */
export async function getSimilarCars(car: Car, limit = 4): Promise<Car[]> {
  const price = car.data.price;
  const pool = (await getStock()).filter((c) => c.id !== car.id);
  const gap = (c: Car) => Math.abs(c.data.price - price);
  const score = (c: Car) =>
    gap(c) -
    (c.data.bodyType === car.data.bodyType ? 1_00_000 : 0) +
    (c.data.status === "booked" ? 5_00_000 : 0);
  const matches = pool
    .filter(
      (c) =>
        c.data.bodyType === car.data.bodyType || gap(c) <= SIMILAR_PRICE_WINDOW,
    )
    .sort((a, b) => score(a) - score(b));
  const rest = pool
    .filter((c) => !matches.includes(c))
    .sort((a, b) => score(a) - score(b));
  return [...matches, ...rest].slice(0, limit);
}

/** A WhatsApp share link with no recipient: the visitor picks the chat. */
export const whatsappShareHref = (text: string) =>
  `https://wa.me/?text=${encodeURIComponent(text)}`;

/* ---------------- specifications ---------------- */

const num = (n: number, digits = 2) =>
  new Intl.NumberFormat("en-IN", { maximumFractionDigits: digits }).format(n);

const DRIVETRAIN: Record<string, string> = {
  fwd: "Front-wheel drive (FWD)",
  rwd: "Rear-wheel drive (RWD)",
  awd: "All-wheel drive (AWD)",
  "4wd": "Four-wheel drive (4WD)",
};
const EMISSION: Record<string, string> = {
  bs3: "BS III",
  bs4: "BS IV",
  bs6: "BS VI",
  "bs6-2": "BS VI Phase 2",
};
const SERVICE: Record<string, string> = {
  authorised: "Authorised workshop",
  mixed: "Authorised and local workshops",
  none: "No records",
};
const FUEL: Record<string, string> = {
  petrol: "Petrol",
  diesel: "Diesel",
  cng: "CNG",
  electric: "Electric",
  hybrid: "Hybrid",
};
const GEARBOX: Record<string, string> = {
  manual: "Manual",
  amt: "AMT (automated manual)",
  automatic: "Automatic",
};
const BODY: Record<string, string> = {
  hatchback: "Hatchback",
  sedan: "Sedan",
  "compact-suv": "Compact SUV",
  suv: "SUV",
  muv: "MUV",
};

export const emissionLabel = (norm?: string) =>
  norm ? EMISSION[norm] : undefined;
export const drivetrainShort = (d?: string) =>
  d ? d.toUpperCase() : undefined;

export type SpecRow = { label: string; value: string };
export type SpecGroup = { title: string; rows: SpecRow[] };

/**
 * The specification table, grouped the way CarDekho and CarWale group it,
 * with Indian units. Rows without a value are left out, and so is a group
 * left empty.
 */
export function specGroups(car: Car): SpecGroup[] {
  const d = car.data;
  const row = (
    label: string,
    value: string | false | undefined | null,
  ): SpecRow | undefined => (value ? { label, value } : undefined);
  const has = (n?: number) => typeof n === "number" && n > 0;
  const groups: { title: string; rows: (SpecRow | undefined)[] }[] = [
    {
      title: "Engine & transmission",
      rows: [
        row("Fuel type", FUEL[d.fuel]),
        row("Engine", has(d.engineCc) && `${num(d.engineCc!)} cc`),
        row("Cylinders", has(d.cylinders) && String(d.cylinders)),
        row("Max power", has(d.powerPs) && `${num(d.powerPs!)} PS`),
        row("Max torque", has(d.torqueNm) && `${num(d.torqueNm!)} Nm`),
        row(
          "Transmission",
          `${GEARBOX[d.transmission]}${has(d.gears) ? `, ${d.gears}-speed` : ""}`,
        ),
        row("Drivetrain", d.drivetrain && DRIVETRAIN[d.drivetrain]),
        row(
          "Mileage (ARAI)",
          has(d.mileageKmpl) &&
            `${num(d.mileageKmpl!)} ${d.fuel === "cng" ? "km/kg" : "km/l"}`,
        ),
        row("Emission norm", emissionLabel(d.emissionNorm)),
        row("Fuel tank", has(d.fuelTankL) && `${num(d.fuelTankL!)} L`),
      ],
    },
    {
      title: "Dimensions & capacity",
      rows: [
        row("Body type", BODY[d.bodyType]),
        row("Seating", has(d.seats) && `${d.seats} seats`),
        row("Length", has(d.lengthMm) && `${num(d.lengthMm!)} mm`),
        row("Width", has(d.widthMm) && `${num(d.widthMm!)} mm`),
        row("Height", has(d.heightMm) && `${num(d.heightMm!)} mm`),
        row("Wheelbase", has(d.wheelbaseMm) && `${num(d.wheelbaseMm!)} mm`),
        row(
          "Ground clearance",
          has(d.groundClearanceMm) && `${num(d.groundClearanceMm!)} mm`,
        ),
        row("Boot space", has(d.bootLitres) && `${num(d.bootLitres!)} L`),
        row("Kerb weight", has(d.kerbWeightKg) && `${num(d.kerbWeightKg!)} kg`),
        row("Tyre size", d.tyreSize),
        row(
          "Wheels",
          d.wheelType && (d.wheelType === "alloy" ? "Alloy" : "Steel"),
        ),
      ],
    },
    {
      title: "Safety",
      rows: [
        row("Airbags", has(d.airbags) && String(d.airbags)),
        row(
          "ABS with EBD",
          d.abs === undefined ? undefined : d.abs ? "Yes" : "No",
        ),
        row("Crash-test rating", d.safetyRating),
      ],
    },
    {
      title: "Registration & ownership",
      rows: [
        row("Manufactured", String(d.mfgYear)),
        row(
          "Registered",
          d.regYear
            ? [d.regMonth, d.regYear].filter(Boolean).join(" ")
            : undefined,
        ),
        row("RTO", [d.rto, d.rtoCity].filter(Boolean).join(" · ")),
        row(
          "Registration state",
          d.registrationState === "assam"
            ? "Assam"
            : "Other state (NOC needed)",
        ),
        row(
          "Owners",
          d.owners === 1 ? "1st owner" : `${d.owners} owners before you`,
        ),
        row("Kilometres", `${num(d.km, 0)} km`),
        row("Colour", d.colour),
        row("Service history", d.serviceHistory && SERVICE[d.serviceHistory]),
        row("Warranty", d.warranty),
      ],
    },
  ];
  return groups
    .map((g) => ({
      title: g.title,
      rows: g.rows.filter((r): r is SpecRow => Boolean(r)),
    }))
    .filter((g) => g.rows.length > 0);
}
