/**
 * The content access layer. Pages and components read content only through
 * these functions, never with getCollection directly, so swapping the CMS
 * (files today; Sanity, BetterCMS or another headless CMS tomorrow, through a
 * different loader in src/content/collections.ts) changes nothing here or
 * above. See cms/README.md.
 */
import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import { budgetBandOf, emi, emiBandOf, kmBandOf } from "@/utils/inr.ts";

export type Car = CollectionEntry<"cars">;
export type Settings = CollectionEntry<"settings">["data"];
export type Section = CollectionEntry<"sections">;
export type SectionItem = CollectionEntry<"sectionItems">;
export type NewCar = CollectionEntry<"newCars">;
export type Partner = CollectionEntry<"partners">;
export type Faq = CollectionEntry<"faqs">;
export type Testimonial = CollectionEntry<"testimonials">;
export type Feature = CollectionEntry<"features">;

const byOrder = <T extends { data: { order?: number } }>(a: T, b: T) =>
  (a.data.order ?? 0) - (b.data.order ?? 0);

/* ---------------- settings ---------------- */

export async function getSettings(): Promise<Settings> {
  const entry = await getEntry("settings", "site");
  if (!entry) throw new Error("content: settings/site.md is missing");
  return entry.data;
}

/** Indicative EMI at the default plan. Kept only while carFacts' consumers still read it. */
export async function emiFor(price: number) {
  return emi({ price });
}

/* ---------------- contact links ---------------- */

/** `https://wa.me/91…?text=…` with a prefilled, URL-encoded message. */
export const whatsappHref = (number: string, message = "") =>
  `https://wa.me/${number.replace(/\D/g, "")}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

/** `tel:+91…` from a 10-digit Indian number. */
export const telHref = (phone: string) =>
  `tel:+91${phone.replace(/\D/g, "").slice(-10)}`;

/** "+91 86387 73037". */
export const displayPhone = (phone: string) => {
  const d = phone.replace(/\D/g, "").slice(-10);
  return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
};

/* ---------------- navigation ---------------- */

export async function getNav(
  location: "header" | "footer-buy" | "footer-company" | "footer-help",
) {
  return (
    await getCollection(
      "navLinks",
      ({ data }) => !data.draft && data.location === location,
    )
  ).sort(byOrder);
}

/* ---------------- cars ---------------- */

export const carUrl = (car: Car) => `/cars/${car.id}`;

/** Every car: available first, then booked, then sold; newest listing first. */
export async function getCars(filter?: (car: Car) => boolean): Promise<Car[]> {
  const rank = { available: 0, booked: 1, sold: 2 } as const;
  return (
    await getCollection("cars", (c) => !c.data.draft && (!filter || filter(c)))
  ).sort(
    (a, b) =>
      rank[a.data.status] - rank[b.data.status] ||
      +(b.data.listedOn ?? 0) - +(a.data.listedOn ?? 0),
  );
}

/** For sale now: available and booked. */
export const getStock = () => getCars((c) => c.data.status !== "sold");
export const getSold = async () =>
  (await getCars((c) => c.data.status === "sold")).sort(
    (a, b) => +(b.data.soldOn ?? 0) - +(a.data.soldOn ?? 0),
  );
export const getFeaturedCars = async (limit = 6) => {
  const stock = await getStock();
  return [
    ...stock.filter((c) => c.data.featured),
    ...stock.filter((c) => !c.data.featured),
  ].slice(0, limit);
};

/** "Swift LXI" — model and variant. */
export const carName = (car: Car) =>
  [car.data.model, car.data.variant].filter(Boolean).join(" ");
/** "2019 Maruti Suzuki Swift LXI". */
export const carTitle = (car: Car) => car.data.title;

/** The derived values filters and cards share, computed once. */
export async function carFacts(car: Car) {
  const monthly = await emiFor(car.data.price);
  return {
    monthly,
    budgetBand: budgetBandOf(car.data.price),
    emiBand: emiBandOf(monthly),
    kmBand: kmBandOf(car.data.km),
    priceDrop:
      car.data.originalPrice && car.data.originalPrice > car.data.price
        ? car.data.originalPrice - car.data.price
        : 0,
  };
}

/** The WhatsApp message for one car, so the owner knows which car at once. */
export function carEnquiry(car: Car, priceLabel: string, url: string) {
  return `Hi Ground Zero Cars, I'm interested in the ${car.data.title} (${car.data.stockId}) — ${priceLabel}. ${url}`;
}

export async function getFeatures(ids: { id: string }[] | string[] = []) {
  const wanted = new Set(ids.map((x) => (typeof x === "string" ? x : x.id)));
  return (await getCollection("features", (f) => wanted.has(f.id))).sort(
    byOrder,
  );
}

/* ---------------- new cars & partners ---------------- */

export async function getPartner(slug: string) {
  return getEntry("partners", slug);
}
export async function getNewCars(partner?: string) {
  return (
    await getCollection(
      "newCars",
      (c) => !c.data.draft && (!partner || c.data.partner.id === partner),
    )
  ).sort(byOrder);
}

/* ---------------- sections (page building blocks) ---------------- */

/** A page's sections in order, hidden ones left out. */
export async function getSections(page: Section["data"]["page"]) {
  return (
    await getCollection(
      "sections",
      (s) => s.data.page === page && s.data.enabled !== false,
    )
  ).sort(byOrder);
}
export async function getSection(id: string) {
  return getEntry("sections", id);
}
/** The repeated items (steps, reasons, stats) inside one section. */
export async function getSectionItems(sectionId: string) {
  return (
    await getCollection("sectionItems", (i) => i.data.section.id === sectionId)
  ).sort(byOrder);
}

/* ---------------- faqs & testimonials ---------------- */

export async function getFaqs(categories?: string | string[], limit?: number) {
  const list =
    typeof categories === "string"
      ? categories
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean)
      : categories;
  const all = (
    await getCollection(
      "faqs",
      (f) => !f.data.draft && (!list?.length || list.includes(f.data.category)),
    )
  ).sort(
    (a, b) =>
      (list
        ? list.indexOf(a.data.category) - list.indexOf(b.data.category)
        : 0) || byOrder(a, b),
  );
  return limit ? all.slice(0, limit) : all;
}

export async function getTestimonials(limit?: number) {
  const all = await getCollection("testimonials", (t) => !t.data.draft);
  const sorted = [
    ...all.filter((t) => t.data.featured),
    ...all.filter((t) => !t.data.featured),
  ];
  return limit ? sorted.slice(0, limit) : sorted;
}
