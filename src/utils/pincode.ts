/**
 * Where Ground Zero delivers: every pincode in the Northeast. First three
 * digits → state, from India Post's allocation: 781–788 Assam, 790–792
 * Arunachal Pradesh, 793–794 Meghalaya, 795 Manipur, 796 Mizoram, 797–798
 * Nagaland, 799 Tripura, 737 Sikkim. Shared by PincodeCheck and the hero.
 */
export const PINCODE_KEY = "gz-pincode";
export const PINCODE_EVENT = "gz-pincode";

const STATES: [RegExp, string][] = [
  [/^78[1-8]/, "Assam"],
  [/^79[0-2]/, "Arunachal Pradesh"],
  [/^79[34]/, "Meghalaya"],
  [/^795/, "Manipur"],
  [/^796/, "Mizoram"],
  [/^79[78]/, "Nagaland"],
  [/^799/, "Tripura"],
  [/^737/, "Sikkim"],
];

/** The Northeast state a pincode is in, or undefined outside it. */
export const northeastState = (pin: string) =>
  STATES.find(([re]) => re.test(pin))?.[1];

/** The states served, in the order a sentence lists them. */
export const NORTHEAST_STATES = [
  "Assam",
  "Arunachal Pradesh",
  "Meghalaya",
  "Manipur",
  "Mizoram",
  "Nagaland",
  "Tripura",
  "Sikkim",
];
