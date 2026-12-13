import type { Metadata } from "next";

import StaffPage from "@/components/shared/staff-page";
import Typography from "@/components/shared/typography";
import StockView from "@/features/staff-stock/components/stock-view";

export const metadata: Metadata = {
  title: "Stok",
  robots: { index: false },
};

export default function StokPage() {
  return (
    <StaffPage title="Stok">
      <Typography variant="body" className="mt-4 text-muted-foreground">
        Stok dihitung untuk barang jadi, seperti botol dan parfum mobil. Parfum
        diracik setelah dipesan, jadi tidak punya angka stok.
      </Typography>
      <StockView />
    </StaffPage>
  );
}
