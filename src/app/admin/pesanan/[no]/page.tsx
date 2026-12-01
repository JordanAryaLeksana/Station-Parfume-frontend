import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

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
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography variant="caption" className="text-muted-foreground">
        <Link
          href="/admin/pesanan"
          className="underline-offset-4 hover:text-foreground hover:underline"
        >
          Pesanan masuk
        </Link>
      </Typography>
      <Suspense
        fallback={
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memuat pesanan…
          </Typography>
        }
      >
        <StaffOrderFromUrl params={params} />
      </Suspense>
    </div>
  );
}

async function StaffOrderFromUrl({
  params,
}: Pick<PageProps<"/admin/pesanan/[no]">, "params">) {
  const { no } = await params;

  return (
    <>
      <Typography as="h1" variant="title" className="mt-3 tabular-nums">
        Pesanan {no.toUpperCase()}
      </Typography>
      <StaffOrderView orderNo={no} />
    </>
  );
}
