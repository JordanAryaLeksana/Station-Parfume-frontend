import { Suspense } from "react";
import type { Metadata } from "next";

import StaffPage from "@/components/shared/staff-page";
import Typography from "@/components/shared/typography";
import StaffOrderView from "@/features/staff-orders/components/staff-order-view";

export const metadata: Metadata = {
  title: "Pesanan masuk",
  robots: { index: false },
};

export default function StaffOrderPage({
  params,
}: PageProps<"/admin/pesanan/[no]">) {
  return (
    <StaffPage back={{ href: "/admin/pesanan", label: "Pesanan masuk" }}>
      <Suspense
        fallback={
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memuat pesanan…
          </Typography>
        }
      >
        <StaffOrderFromUrl params={params} />
      </Suspense>
    </StaffPage>
  );
}

async function StaffOrderFromUrl({
  params,
}: Pick<PageProps<"/admin/pesanan/[no]">, "params">) {
  const { no } = await params;

  return (
    <>
      <Typography as="h1" variant="title" className="tabular-nums">
        Pesanan {no.toUpperCase()}
      </Typography>
      <StaffOrderView orderNo={no} />
    </>
  );
}
