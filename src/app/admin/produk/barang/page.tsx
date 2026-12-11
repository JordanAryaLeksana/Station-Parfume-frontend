import type { Metadata } from "next";

import PageTabs from "@/components/shared/page-tabs";
import Typography from "@/components/shared/typography";
import GoodsView from "@/features/staff-products/components/goods-view";
import { PRODUCT_TABS } from "@/features/staff-products/tabs";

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
      <PageTabs
        label="Jenis produk"
        tabs={PRODUCT_TABS}
        current="/admin/produk/barang"
      />
      <Typography variant="body" className="mt-6 text-muted-foreground">
        Tambah barang jadi, seperti botol dan parfum mobil, ubah nama dan
        harganya, tambah pilihannya, dan atur pilihan mana yang dijual. Barang
        yang tidak dijual lagi bisa dihapus. Stoknya dicatat di halaman Stok.
      </Typography>
      <GoodsView />
    </div>
  );
}
