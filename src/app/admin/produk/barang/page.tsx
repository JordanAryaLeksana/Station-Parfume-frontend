import type { Metadata } from "next";

import PageTabs from "@/components/shared/page-tabs";
import StaffPage from "@/components/shared/staff-page";
import Typography from "@/components/shared/typography";
import GoodsView from "@/features/staff-products/components/goods-view";
import { PRODUCT_TABS } from "@/features/staff-products/tabs";

export const metadata: Metadata = {
  title: "Barang jadi",
  robots: { index: false },
};

export default function BarangPage() {
  return (
    <StaffPage title="Produk">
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
    </StaffPage>
  );
}
