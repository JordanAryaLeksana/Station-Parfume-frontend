import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import ProductTabs from "@/features/staff-products/components/product-tabs";
import ProductView from "@/features/staff-products/components/product-view";

export const metadata: Metadata = {
  title: "Produk",
  robots: { index: false },
};

export default function ProdukPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Produk
      </Typography>
      <ProductTabs current="parfum" />
      <Typography variant="body" className="mt-6 text-muted-foreground">
        Tandai parfum yang bibitnya sedang habis, atur harganya, dan ubah
        keterangannya. Parfum yang bibitnya habis tetap tampil di website, hanya
        tidak bisa dibeli.
      </Typography>
      <ProductView />
    </div>
  );
}
