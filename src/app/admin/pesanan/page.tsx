import { Suspense } from "react";
import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import StaffOrdersView from "@/features/staff-orders/components/staff-orders-view";

export const metadata: Metadata = {
  title: "Pesanan masuk",
  robots: { index: false },
};

export default function PesananMasukPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Pesanan masuk
      </Typography>
      <Suspense
        fallback={
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memuat pesanan…
          </Typography>
        }
      >
        <StaffOrdersView />
      </Suspense>
    </div>
  );
}
