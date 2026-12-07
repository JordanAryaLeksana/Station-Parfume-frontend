import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { listProducts } from "@/features/catalog/server";
import { absoluteUrl } from "@/lib/site";

const PAGES = [
  "/",
  "/koleksi",
  "/tentang",
  "/kontak",
  "/faq",
  "/pengiriman",
  "/pengembalian",
  "/syarat-ketentuan",
  "/kebijakan-privasi",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const products = await listProducts();

  return [
    ...PAGES,
    ...products.map((product) => `/produk/${product.slug}`),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
