/**
 * Queries and small helpers shared by the page-section blocks
 * (src/components/content/Section*.astro): stock counts per budget, EMI and
 * body-type band, the heading accent, and the drawn body-type outline.
 * Content is still read only through `@/utils/content.ts`.
 */
import { getSettings, getStock, carFacts, type Car } from "@/utils/content.ts";
import {
  BUDGET_BANDS,
  EMI_BANDS,
  EMI_DEFAULTS,
  BODY_LABEL,
  emi,
  formatLakh,
  formatLakhShort,
  formatNumber,
} from "@/utils/inr.ts";

/* ---------------- heading accent ---------------- */

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/**
 * A heading as HTML, with its accent phrase in `<em>` (the brand italic).
 * The owner marks the phrase with asterisks: `The car you *get*`. With
 * `auto`, a heading carrying no mark accents its last clause instead.
 */
export function accentHtml(text = "", auto = false): string {
  const safe = escape(text);
  if (/\*[^*]+\*/.test(safe)) return safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  if (!auto) return safe;
  const cut = safe.lastIndexOf(", ");
  if (cut < 0) return safe;
  return `${safe.slice(0, cut + 2)}<em>${safe.slice(cut + 2)}</em>`;
}

/** Plain text of a heading, its accent marks removed. */
export const plainHeading = (text = "") => text.replace(/\*/g, "");

/* ---------------- stock bands ---------------- */

export interface Band {
  id: string;
  label: string;
  short: string;
  href: string;
  count: number;
  /** The lowest price in the band, or the lowest EMI for an EMI band. */
  from?: number;
  /** A line under the label, such as "Cars up to ₹4.4 Lakh". */
  note?: string;
}

/** EMI per rupee of price with the owner's settings (EMI is linear in price). */
async function emiPerRupee() {
  const s = await getSettings();
  const per = emi({
    price: 10_00_000,
    rate: s.emiRate ?? EMI_DEFAULTS.rate,
    months: s.emiTenureMonths ?? EMI_DEFAULTS.months,
    downPaymentPct: s.emiDownPaymentPct ?? EMI_DEFAULTS.downPaymentPct,
  });
  return per / 10_00_000;
}

/** The terms the indicative EMI assumes, for a footnote. */
export async function emiTerms() {
  const s = await getSettings();
  const down = s.emiDownPaymentPct ?? EMI_DEFAULTS.downPaymentPct;
  const months = s.emiTenureMonths ?? EMI_DEFAULTS.months;
  const rate = s.emiRate ?? EMI_DEFAULTS.rate;
  return `Indicative EMI: ${down}% down, ${months} months at ${rate}% a year. Final EMI depends on the lender.`;
}

const thousands = (n: number) => `${Math.round(n / 1000)}k`;

/** "Under ₹8k/mo", "₹8–12k/mo", "₹18k+/mo". */
export function emiShort(band: (typeof EMI_BANDS)[number]) {
  if (band.min === 0) return `Under ₹${thousands(band.max)}/mo`;
  if (!Number.isFinite(band.max)) return `₹${thousands(band.min)}+/mo`;
  return `₹${Math.round(band.min / 1000)}–${thousands(band.max)}/mo`;
}

/** Each budget band with how many cars in stock fall in it. */
export async function budgetBands(stock?: Car[]): Promise<Band[]> {
  const cars = stock ?? (await getStock());
  const facts = await Promise.all(cars.map(async (c) => ({ car: c, ...(await carFacts(c)) })));
  return BUDGET_BANDS.map((band) => {
    const inBand = facts.filter((f) => f.budgetBand === band.id);
    const from = inBand.length ? Math.min(...inBand.map((f) => f.monthly)) : undefined;
    return {
      id: band.id,
      label: band.label,
      short: band.short,
      href: `/cars?${[band.min > 0 && `price-from=${band.min}`, Number.isFinite(band.max) && `price-to=${band.max}`].filter(Boolean).join("&")}`,
      count: inBand.length,
      from,
      note: from ? `EMI from ₹${formatNumber(from)}/mo` : undefined,
    };
  });
}

/** Each EMI band with its stock count and the car price it works out to. */
export async function emiBands(stock?: Car[]): Promise<Band[]> {
  const cars = stock ?? (await getStock());
  const facts = await Promise.all(cars.map(async (c) => ({ car: c, ...(await carFacts(c)) })));
  const per = await emiPerRupee();
  return EMI_BANDS.map((band) => {
    const inBand = facts.filter((f) => f.emiBand === band.id);
    const note =
      band.min === 0
        ? `Cars up to ${formatLakh(roundPrice(band.max / per))}`
        : Number.isFinite(band.max)
          ? `Cars ${formatLakhShort(roundPrice(band.min / per))} – ${formatLakhShort(roundPrice(band.max / per))}`
          : `Cars above ${formatLakh(roundPrice(band.min / per))}`;
    return {
      id: band.id,
      label: band.label,
      short: emiShort(band),
      href: `/cars?emi=${band.id}`,
      count: inBand.length,
      note,
    };
  });
}

/** To the nearest ₹10,000, so the lakh figure reads cleanly. */
const roundPrice = (n: number) => Math.round(n / 10_000) * 10_000;

export const BODY_ORDER = ["hatchback", "sedan", "compact-suv", "suv", "muv"] as const;

/** Each body type with its stock count and lowest price. */
export async function bodyTypes(stock?: Car[]) {
  const cars = stock ?? (await getStock());
  return BODY_ORDER.map((id) => {
    const inType = cars.filter((c) => c.data.bodyType === id);
    return {
      id,
      label: BODY_LABEL[id] ?? id,
      href: `/cars?body=${id}`,
      count: inType.length,
      from: inType.length ? Math.min(...inType.map((c) => c.data.price)) : undefined,
    };
  });
}

/** "1 car", "6 cars". */
export const carCount = (n: number) => `${n} ${n === 1 ? "car" : "cars"}`;

/* ---------------- drawn body outline ---------------- */

// Side profiles in a 400 × 170 box, front at the left: [roof start, roof
// end, roof height, rear deck height, length, bonnet height]. The same
// proportions CarVisual draws its placeholders with.
const SHAPES: Record<string, [number, number, number, number, number, number]> = {
  hatchback: [150, 280, 46, 86, 352, 86],
  sedan: [145, 265, 48, 78, 384, 86],
  "compact-suv": [130, 300, 36, 70, 360, 76],
  suv: [125, 318, 30, 66, 380, 72],
  muv: [118, 330, 34, 70, 388, 80],
  van: [96, 340, 30, 40, 380, 70],
};

/** The parts of a body type's outline, for an SVG with viewBox 0 0 400 170. */
export function bodyOutline(type: string) {
  const [r1, r2, roof, deck, len, bonnet] = SHAPES[type] ?? SHAPES.hatchback;
  const x0 = (400 - len) / 2;
  const x1 = x0 + len;
  const ground = 138;
  const body = [
    `M${x0 + 6} ${ground - 14}`,
    `L${x0 + 2} ${bonnet + 18}`,
    `Q${x0 + 4} ${bonnet + 4} ${x0 + 26} ${bonnet}`,
    `L${r1 - 44} ${bonnet - 6}`,
    `Q${r1 - 18} ${roof + 6} ${r1} ${roof}`,
    `L${r2} ${roof}`,
    `Q${r2 + 22} ${roof + 4} ${r2 + 34} ${deck - 6}`,
    `L${x1 - 10} ${deck}`,
    `Q${x1} ${deck + 4} ${x1} ${deck + 18}`,
    `L${x1 - 2} ${ground - 14}`,
    "Z",
  ].join(" ");
  const glass = `M${r1 - 30} ${bonnet - 8} Q${r1 - 12} ${roof + 10} ${r1 + 4} ${roof + 8} L${r2 - 4} ${roof + 8} Q${r2 + 14} ${roof + 12} ${r2 + 22} ${Math.min(deck - 6, bonnet - 8)} Z`;
  return {
    body,
    glass,
    wheels: [x0 + len * 0.2, x0 + len * 0.8],
    wheelY: ground - 10,
    shadow: { cx: 200, cy: ground + 8, rx: len / 2 + 6 },
  };
}
