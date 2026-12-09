import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import GoodsView from "@/features/staff-products/components/goods-view";
import ProductTabs from "@/features/staff-products/components/product-tabs";

export const metadata: Metadata = {
  title: "Barang jadi",
  robots: { index: false },
};

export default function BarangPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Produk
      </Typography>
      <ProductTabs current="barang" />
      <Typography variant="body" className="mt-6 text-muted-foreground">
        Ubah nama dan harga barang jadi, seperti botol dan parfum mobil, dan
        atur pilihan mana yang dijual. Stoknya dicatat di halaman Stok.
      </Typography>
      <GoodsView />
    </div>
  );
}
