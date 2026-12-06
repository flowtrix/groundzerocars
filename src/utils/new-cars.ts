/**
 * Queries and helpers for the new-car partner pages and the membership page.
 * Content is still read through src/utils/content.ts where a query exists;
 * this file adds only what the partner pages need on top.
 */
import { getCollection } from "astro:content";
import { formatINR, formatLakh, BODY_LABEL } from "@/utils/inr.ts";
import type { NewCar, Partner } from "@/utils/content.ts";

/** Every live partner, in title order. */
export async function getPartners(): Promise<Partner[]> {
  return (
    await getCollection(
      "partners",
      (p) => !p.data.draft && p.data.active !== false,
    )
  ).sort((a, b) => a.data.title.localeCompare(b.data.title));
}

/** "₹5.79 Lakh – ₹8.8 Lakh", or just the from price. */
export const priceRange = (car: NewCar) =>
  car.data.priceTo && car.data.priceTo !== car.data.priceFrom
    ? `${formatLakh(car.data.priceFrom)} – ${formatLakh(car.data.priceTo)}`
    : formatLakh(car.data.priceFrom);

/** "Swift · member benefit ₹10,000" for selects and messages. */
export const modelOption = (car: NewCar) =>
  car.data.memberBenefit
    ? `${car.data.model} · member benefit ${formatINR(car.data.memberBenefit)}`
    : car.data.model;

/** "31 Jan 2027". */
export const formatValidTill = (d: Date) =>
  d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

/** The body types present in a list of models, in a sensible order, with labels. */
export function bodyTypesOf(cars: NewCar[]) {
  const order = ["hatchback", "sedan", "compact-suv", "suv", "muv", "van"];
  const present = new Set(cars.map((c) => c.data.bodyType));
  return order
    .filter((b) => present.has(b as NewCar["data"]["bodyType"]))
    .map((b) => ({ value: b, label: b === "muv" ? "MUV" : BODY_LABEL[b] }));
}

/** Plain text from a CMS HTML string, for JSON-LD and messages. */
export const plainText = (html = "") =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/** The models a membership form can offer, as plain data for its script. */
export const formModels = (cars: NewCar[], brand = "") =>
  cars.map((c) => ({
    value: c.id,
    label: modelOption(c),
    model: c.data.model,
    brand,
    price: priceRange(c),
    benefit: c.data.memberBenefit ? formatINR(c.data.memberBenefit) : "",
    showroom: c.data.channel === "nexa" ? "Nexa" : "Arena",
  }));
