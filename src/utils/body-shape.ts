/**
 * A side profile of each body type in a 400 × 170 box, front at the left:
 * the paths the drawn car placeholder (CarVisual) and the filter's body-type
 * outlines (BodyShape) are both made from.
 */

// [roof start, roof end, roof height, rear deck height, length, bonnet height]
const SHAPES: Record<string, [number, number, number, number, number, number]> =
  {
    hatchback: [150, 280, 46, 86, 352, 86],
    sedan: [145, 265, 48, 78, 384, 86],
    "compact-suv": [130, 300, 36, 70, 360, 76],
    suv: [125, 318, 30, 66, 380, 72],
    muv: [118, 330, 34, 70, 388, 80],
    van: [96, 340, 30, 40, 380, 70],
  };

export function bodyShape(bodyType = "hatchback") {
  const [r1, r2, roof, deck, len, bonnet] =
    SHAPES[bodyType] ?? SHAPES.hatchback;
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
    roof,
    bonnet,
    len,
    x0,
    x1,
    ground,
    pillar: (r1 + r2) / 2 + 6,
    wheels: [x0 + len * 0.2, x0 + len * 0.8],
  };
}
