// The poster crops in public/products: <poster>-card.jpg and
// <poster>-detail.jpg, named after the poster's old group slug.
const POSTERS = new Set([
  "1000-bunga",
  "2000-bunga",
  "aigner",
  "angelina-jolie",
  "annasui",
  "avril-lavigne",
  "bacarat",
  "black-opium",
  "burberies",
  "bvlgari",
  "cuddle",
  "d-g",
  "dancing-lady",
  "davidoff",
  "dior-sauvage",
  "escada",
  "exclusive-1",
  "exclusive-2",
  "exclusive-3",
  "exclusive-4",
  "giorgio",
  "harajuku-love",
  "incanto",
  "j-lo",
  "jaguar",
  "jessica",
  "joyrose",
  "kasturi",
  "kenzo",
  "lavender",
  "lovely",
  "maher-zein",
  "malaikat-subuh",
  "manchester-city",
  "mawar-keraton",
  "melati-keraton",
  "midnight-fantasy",
  "miss-dior-blooming",
  "olla-ramlan",
  "one-direction",
  "paris-hilton",
  "pink-chiffon",
  "sabaya",
  "selena-gomes",
  "silver",
  "so-sexy",
  "soft",
  "strawberry",
  "sulthan",
  "taylor-swift",
  "vanilla",
  "victoria",
  "zara",
]);

// Since 20 Nov 2026 every perfume is its own product, but until the owner's
// photo per perfume arrives (from the CDN, as image_url) it shows the poster
// it used to share with its group: Kasturi Kijang and Kasturi Putih both use
// "kasturi". Slugs that kept their poster's name (e.g. "sulthan") are not
// listed. Made from the group_code each row had in seed/wangian.csv.
const POSTER_OF: Partial<Record<string, string>> = {
  "aigner-black": "aigner",
  "aigner-blue-in-motion": "aigner",
  "annasui-dolly-girl": "annasui",
  "annasui-sweet-dream": "annasui",
  aquakiss: "exclusive-1",
  "avril-lavigne-exclusive": "exclusive-4",
  "bacarat-exclusive": "exclusive-2",
  "burberies-london-women": "burberies",
  "burberies-sport": "burberies",
  "bvlgari-aqua": "bvlgari",
  "bvlgari-extream": "bvlgari",
  "bvlgari-omnia-crystal": "bvlgari",
  "c2-premiere-man": "exclusive-4",
  "d-g-light-blue": "d-g",
  "d-g-paris": "d-g",
  "davidoff-cool-water-man": "davidoff",
  "davidoff-cool-water-women": "davidoff",
  dorsava: "exclusive-1",
  "dunhil-blue": "exclusive-2",
  "escada-candy": "escada",
  "escada-cherry": "escada",
  "escada-moonlight": "escada",
  "escada-sexy-grafity": "escada",
  "giorgio-armani-my-way": "giorgio",
  "giorgio-armani-si": "giorgio",
  greekgodnes: "exclusive-3",
  "incanto-charming": "incanto",
  "incanto-shine-salvador": "incanto",
  "j-lo-c": "j-lo",
  "j-lo-still": "j-lo",
  "jaguar-blue": "jaguar",
  "jaguar-vision": "jaguar",
  "jessica-love-sarah": "jessica",
  "jessica-parker": "jessica",
  "kasturi-kijang": "kasturi",
  "kasturi-putih": "kasturi",
  "kenzo-bali": "kenzo",
  "kenzo-power": "kenzo",
  moonlight: "exclusive-3",
  "mykonos-monaco-royal": "exclusive-2",
  "opus-black": "exclusive-3",
  "paris-hilton-heiris": "paris-hilton",
  "paris-hilton-shireen": "paris-hilton",
  "paris-hilton-women": "paris-hilton",
  "scandal-secret": "exclusive-1",
  "vanilla-coconut": "vanilla",
  "vanilla-ice": "vanilla",
  "vanilla-popcorn": "vanilla",
  "victoria-romanwish": "victoria",
  "victoria-scandalouse": "victoria",
  "victoria-screetwish": "victoria",
  "zara-gardenia": "zara",
  "zara-wonde-rose": "zara",
};

export type ProductPhotos = {
  card: string;

  detail: string;
};

export function getProductPhotos(slug: string): ProductPhotos | null {
  const poster = POSTER_OF[slug] ?? slug;
  if (!POSTERS.has(poster)) return null;
  return {
    card: `/products/${poster}-card.jpg`,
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
