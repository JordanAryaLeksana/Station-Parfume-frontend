import type { Audience, Occasion } from "./types";

export const AUDIENCES: Record<Audience, string> = {
  pria: "Pria",
  wanita: "Wanita",
  unisex: "Unisex",
};

export const OCCASION_ORDER: Occasion[] = [
  "harian",
  "kantor",
  "santai",
  "olahraga",
  "acara",
  "malam",
  "ibadah",
];

export function listInIndonesian(words: string[]): string {
  if (words.length <= 2) {
    return words.join(" dan ");
  }
  return `${words.slice(0, -1).join(", ")}, dan ${words.at(-1)}`;
}

export function occasionList(occasions: Occasion[] = []): string | null {
  const known = OCCASION_ORDER.filter((occasion) =>
    occasions.includes(occasion),
  );

  return known.length > 0 ? listInIndonesian(known) : null;
}
