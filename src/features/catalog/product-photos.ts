import posterOf from "@/features/catalog/product-posters.json";
import type { ProductKind } from "@/features/catalog/types";

const POSTER_OF: Partial<Record<string, string>> = posterOf;

const GENERAL_PHOTOS = new Set([
  "al-rehab-al-tajh-non-alkohol-parfum-arab",
  "al-rehab-dallal-parfum-arab",
  "al-rehab-greentea-parfum-arab",
  "al-rehab-zahrat-hawai-parfum-arab",
  "bacarat-altajh-parfum",
  "bibitparfum",
  "botol-spray",
  "kantong-kain-dacron",
  "parfum-mobil",
  "parfum-mobil-black-coffe",
  "parfume-mobil-premium",
  "reed-diffuser-pengharum-ruangan",
  "souvenir-parfum",
  "souvenir-parfum-2",
  "souvenir-parfum-murah",
  "souvenir-pernikahan",
]);

const STAND_IN_POSTER = "annasui";

export type ProductPhotos = {
  card: string;

  scene: string;

  detail: string | null;

  named: boolean;
};

export function getProductPhotos(
  slug: string,
  kind?: ProductKind,
): ProductPhotos | null {
  if (GENERAL_PHOTOS.has(slug)) {
    const photo = `/products/general/${slug}.jpg`;
    return { card: photo, scene: photo, detail: null, named: false };
  }
  const poster = POSTER_OF[slug];
  if (poster) {
    return {
      card: `/products/poster/${slug}.jpg`,
      scene: `/products/${poster}-scene.jpg`,
      detail: `/products/${poster}-detail.jpg`,
      named: true,
    };
  }
  if (kind !== "perfume") return null;
  const scene = `/products/${STAND_IN_POSTER}-scene.jpg`;
  return {
    card: scene,
    scene,
    detail: `/products/${STAND_IN_POSTER}-detail.jpg`,
    named: false,
  };
}

const INSPIRED_PHOTO_OF: Partial<Record<string, string>> = {
  "aigner-blue-in-motion": "aigner-blue-emotion",
  "angelina-jolie": "angelina-jolie",
  "avril-lavigne": "avril-lavigne",
  "avril-lavigne-exclusive": "avril-lavigne",
  bacarat: "baccarat-rouge-540",
  "bacarat-exclusive": "baccarat-rouge-540",
  "black-opium": "black-opium",
  "d-g-paris": "dolce-garden",
  "davidoff-cool-water-man": "davidoff-cool-water-intense",
  "dior-sauvage": "dior-sauvage",
  dorsava: "dior-sauvage",
  "dunhil-blue": "dunhill-desire-blue",
  "escada-moonlight": "escada-moon-sparkle",
  "giorgio-armani-si": "giorgio-armani-si",
  "incanto-shine-salvador": "incanto-shine",
  "j-lo-c": "jennifer-lopez-still",
  "j-lo-still": "jennifer-lopez-still",
  "jaguar-blue": "jaguar-classic",
  "jessica-love-sarah": "sarah-jessica-parker-lovely",
  "jessica-parker": "sarah-jessica-parker-lovely",
  joyrose: "jayrosse-grey",
  lovely: "sarah-jessica-parker-lovely",
  "miss-dior-blooming": "miss-dior-blooming-bouquet",
  "one-direction": "one-direction-our-moment",
  "selena-gomes": "selena-gomez",
  "taylor-swift": "taylor-swift-wonderstruck",
  "victoria-screetwish": "victorias-secret-bombshell",
  "zara-gardenia": "zara-gardenia",
};

export function getInspiredPhoto(slug: string): string | undefined {
  const file = INSPIRED_PHOTO_OF[slug];
  return file ? `/products/inspired/${file}.jpg` : undefined;
}

const BOTTLE_PHOTOS = new Set([
  "annasui-sweet-dream",
  "bvlgari-extream",
  "cuddle",
  "strawberry",
]);

export function getBottlePhoto(slug: string): string | undefined {
  return BOTTLE_PHOTOS.has(slug) ? `/products/botol/${slug}.jpg` : undefined;
}
