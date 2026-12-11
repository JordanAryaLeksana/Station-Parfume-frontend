import type { Metadata } from "next";

import PageTabs from "@/components/shared/page-tabs";
import Typography from "@/components/shared/typography";
import ProductView from "@/features/staff-products/components/product-view";
import { PRODUCT_TABS } from "@/features/staff-products/tabs";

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
      <PageTabs
        label="Jenis produk"
        tabs={PRODUCT_TABS}
        current="/admin/produk"
      />
      <Typography variant="body" className="mt-6 text-muted-foreground">
        Tambah parfum baru, tandai parfum yang bibitnya sedang habis, atur
        harganya, ubah keterangannya, atau hapus parfum yang tidak dijual lagi.
        Parfum yang bibitnya habis tetap tampil di website, hanya tidak bisa
        dibeli.
      </Typography>
      <ProductView />
    </div>
  );
}
