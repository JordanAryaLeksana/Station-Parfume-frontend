import posterOf from "@/features/catalog/product-posters.json";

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

export type ProductPhotos = {
  card: string;

  scene: string;

  detail: string | null;
};

export function getProductPhotos(slug: string): ProductPhotos | null {
  if (GENERAL_PHOTOS.has(slug)) {
    const photo = `/products/general/${slug}.jpg`;
    return { card: photo, scene: photo, detail: null };
  }
  const poster = POSTER_OF[slug];
  if (!poster) return null;
  return {
    card: `/products/poster/${slug}.jpg`,
    scene: `/products/${poster}-scene.jpg`,
    detail: `/products/${poster}-detail.jpg`,
  };
}

const INSPIRED_PHOTO_OF: Partial<Record<string, string>> = {
  "aigner-blue-in-motion": "aigner-blue-emotion",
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
