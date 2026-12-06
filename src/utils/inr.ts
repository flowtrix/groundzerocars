/**
 * Indian money and number formatting — the one place every price, EMI and
 * kilometre figure on the site is written (PLAN.md §6 "The ₹ rulebook").
 *
 *   formatLakh(485000)  → "₹4.85 Lakh"     cards, headlines, WhatsApp text
 *   formatINR(485000)   → "₹4,85,000"      full figure (lakh/crore grouping)
 *   formatKm(109000)    → "1,09,000 km"
 *   emi(485000)         → 9_875            monthly instalment, indicative
 */

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const grouped = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** Two decimals at most, trailing zeros trimmed: 4.80 → "4.8", 5.00 → "5". */
const trim = (n: number) => String(parseFloat(n.toFixed(2)));

/** "₹4.85 Lakh", "₹1.2 Cr", or the full figure under one lakh ("₹85,000"). */
export function formatLakh(rupees: number): string {
  if (rupees >= 1_00_00_000) return `₹${trim(rupees / 1_00_00_000)} Cr`;
  if (rupees >= 1_00_000) return `₹${trim(rupees / 1_00_000)} Lakh`;
  return inr.format(rupees);
}

/** Compact for tight spaces such as filter chips: "₹4.85 L". */
export function formatLakhShort(rupees: number): string {
  if (rupees >= 1_00_00_000) return `₹${trim(rupees / 1_00_00_000)} Cr`;
  if (rupees >= 1_00_000) return `₹${trim(rupees / 1_00_000)} L`;
  return `₹${grouped.format(Math.round(rupees / 1000))}k`;
}

/** The full figure with Indian grouping: "₹4,85,000". */
export const formatINR = (rupees: number) => inr.format(rupees);

/** A number with Indian grouping: 109000 → "1,09,000". */
export const formatNumber = (n: number) => grouped.format(n);

/** "1,09,000 km". */
export const formatKm = (km: number) => `${grouped.format(km)} km`;

/** "42k km" for card chips. */
export const formatKmShort = (km: number) =>
  km >= 1000 ? `${grouped.format(Math.round(km / 1000))}k km` : `${km} km`;

export interface EmiInput {
  /** Car price in rupees. */
  price: number;
  /** Annual interest rate, in percent. */
  rate?: number;
  /** Loan tenure in months. */
  months?: number;
  /** Down payment as a percentage of the price. */
  downPaymentPct?: number;
}

/** Indicative defaults; the owner sets the live ones in Settings. */
export const EMI_DEFAULTS = { rate: 12.5, months: 60, downPaymentPct: 20 };

/** Monthly instalment, rounded to the nearest ₹10 (reducing balance). */
export function emi({
  price,
  rate = EMI_DEFAULTS.rate,
  months = EMI_DEFAULTS.months,
  downPaymentPct = EMI_DEFAULTS.downPaymentPct,
}: EmiInput): number {
  const principal = price * (1 - downPaymentPct / 100);
  const r = rate / 12 / 100;
  if (principal <= 0 || months <= 0) return 0;
  const value =
    r === 0
      ? principal / months
      : (principal * r * (1 + r) ** months) / ((1 + r) ** months - 1);
  return Math.round(value / 10) * 10;
}

/** Budget bands, fine-grained under ₹5 Lakh where most buyers shop. */
export const BUDGET_BANDS = [
  {
    id: "under-2",
    label: "Under ₹2 Lakh",
    short: "Under ₹2 L",
    min: 0,
    max: 200000,
  },
  {
    id: "2-3",
    label: "₹2 – 3 Lakh",
    short: "₹2–3 L",
    min: 200000,
    max: 300000,
  },
  {
    id: "3-4",
    label: "₹3 – 4 Lakh",
    short: "₹3–4 L",
    min: 300000,
    max: 400000,
  },
  {
    id: "4-5",
    label: "₹4 – 5 Lakh",
    short: "₹4–5 L",
    min: 400000,
    max: 500000,
  },
  {
    id: "5-7",
    label: "₹5 – 7 Lakh",
    short: "₹5–7 L",
    min: 500000,
    max: 700000,
  },
  {
    id: "7-10",
    label: "₹7 – 10 Lakh",
    short: "₹7–10 L",
    min: 700000,
    max: 1000000,
  },
  {
    id: "10-plus",
    label: "₹10 Lakh +",
    short: "₹10 L+",
    min: 1000000,
    max: Infinity,
  },
] as const;
export type BudgetBandId = (typeof BUDGET_BANDS)[number]["id"];

export const budgetBandOf = (price: number): BudgetBandId =>
  (
    BUDGET_BANDS.find((b) => price >= b.min && price < b.max) ??
    BUDGET_BANDS[BUDGET_BANDS.length - 1]
  ).id;

/** Monthly-EMI bands for the "Budget by EMI" toggle. */
export const EMI_BANDS = [
  { id: "emi-under-8k", label: "Under ₹8,000/mo", min: 0, max: 8000 },
  { id: "emi-8-12k", label: "₹8,000 – 12,000/mo", min: 8000, max: 12000 },
  { id: "emi-12-18k", label: "₹12,000 – 18,000/mo", min: 12000, max: 18000 },
  { id: "emi-18k-plus", label: "₹18,000+/mo", min: 18000, max: Infinity },
] as const;
export type EmiBandId = (typeof EMI_BANDS)[number]["id"];

export const emiBandOf = (monthly: number): EmiBandId =>
  (
    EMI_BANDS.find((b) => monthly >= b.min && monthly < b.max) ??
    EMI_BANDS[EMI_BANDS.length - 1]
  ).id;

/** Kilometre bands buyers look for ("under 50,000 km"). */
export const KM_BANDS = [
  { id: "km-under-30k", label: "Under 30,000 km", max: 30000 },
  { id: "km-30-60k", label: "30,000 – 60,000 km", max: 60000 },
  { id: "km-60-90k", label: "60,000 – 90,000 km", max: 90000 },
  { id: "km-90k-plus", label: "90,000 km +", max: Infinity },
] as const;
export const kmBandOf = (km: number) =>
  (KM_BANDS.find((b) => km < b.max) ?? KM_BANDS[KM_BANDS.length - 1]).id;

/** "1st owner", "2nd owner", "3rd owner", "4th owner". */
export function ownerLabel(n: number): string {
  const suffix = n === 1 ? "st" : n === 2 ? "nd" : n === 3 ? "rd" : "th";
  return `${n}${suffix} owner`;
}

export const FUEL_LABEL: Record<string, string> = {
  petrol: "Petrol",
  diesel: "Diesel",
  cng: "CNG",
  electric: "Electric",
  hybrid: "Hybrid",
};
export const TRANSMISSION_LABEL: Record<string, string> = {
  manual: "Manual",
  amt: "AMT",
  automatic: "Automatic",
};
export const BODY_LABEL: Record<string, string> = {
  hatchback: "Hatchback",
  sedan: "Sedan",
  "compact-suv": "Compact SUV",
  suv: "SUV",
  muv: "MUV / 7-seater",
  van: "Van",
};

/** Dates the Indian way: "Mar 2027" or "14/03/2027". */
export const formatMonthYear = (d: Date) =>
  d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
export const formatDateIN = (d: Date) =>
  d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
