import { Suspense } from "react";
import type { Metadata } from "next";

import StaffPage from "@/components/shared/staff-page";
import Typography from "@/components/shared/typography";
import StaffOrdersView from "@/features/staff-orders/components/staff-orders-view";

export const metadata: Metadata = {
  title: "Pesanan masuk",
  robots: { index: false },
};

export default function PesananMasukPage() {
  return (
    <StaffPage title="Pesanan masuk">
      <Suspense
        fallback={
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memuat pesanan…
          </Typography>
        }
      >
        <StaffOrdersView />
      </Suspense>
    </StaffPage>
  );
}
