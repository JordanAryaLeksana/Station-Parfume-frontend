import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import StockView from "@/features/staff-stock/components/stock-view";

export const metadata: Metadata = {
  title: "Stok",
  robots: { index: false },
};

export default function StokPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Stok
      </Typography>
      <Typography variant="body" className="mt-4 text-muted-foreground">
        Stok dihitung untuk barang jadi, seperti botol dan parfum mobil. Parfum
        diracik setelah dipesan, jadi tidak punya angka stok.
      </Typography>
      <StockView />
    </div>
  );
}
