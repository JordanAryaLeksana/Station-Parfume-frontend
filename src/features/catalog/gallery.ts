import type { StaticImageData } from "next/image";

import { aromasOf } from "@/features/catalog/aroma";
import { getAromaPhoto } from "@/features/catalog/aroma-photos";
import {
  getBottlePhoto,
  getProductPhotos,
} from "@/features/catalog/product-photos";
import type { ProductKind } from "@/features/catalog/types";

export type GalleryPhoto = {
  src: string | StaticImageData;
  // What the photo shows, read out by screen readers.
  alt: string;
  // A short name for its thumbnail button.
  label: string;
};

export function galleryPhotos(product: {
  name: string;
  slug: string;
  kind?: ProductKind;
  note_primary?: string | null;
  note_secondary?: string | null;
}): GalleryPhoto[] {
  const photos = getProductPhotos(product.slug, product.kind);
  if (!photos) return [];
  if (!photos.detail) {
    return [
      {
        src: photos.card,
        alt: `Foto ${product.name}`,
        label: "Foto produk",
      },
    ];
  }

  const gallery: GalleryPhoto[] = [
    {
      src: photos.card,
      alt: photos.named
        ? `Poster ${product.name}: botol-botol Station Parfume di atas nampan kayu`
        : "Botol-botol Station Parfume di atas nampan kayu",
      label: "Botol",
    },
  ];

  const bottle = getBottlePhoto(product.slug);
  if (bottle) {
    gallery.push({
      src: bottle,
      alt: `Botol Station Parfume berlabel ${product.name}`,
      label: "Botol berlabel",
    });
  }

  gallery.push({
    src: photos.detail,
    alt: "Close-up botol Station Parfume",
    label: "Close-up botol",
  });

  // The main aroma's photo, or the second one's when the main has none.
  for (const aroma of aromasOf(product)) {
    const photo = getAromaPhoto(aroma.note);
    if (photo) {
      gallery.push({
        src: photo.src,
        alt: `Bahan aroma ${aroma.label}: ${photo.caption}`,
        label: `Aroma ${aroma.label}`,
      });
      break;
    }
  }
  return gallery;
}
