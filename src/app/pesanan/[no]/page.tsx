import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import OrderDetailView from "@/features/order/components/order-detail-view";

export const metadata: Metadata = {
  title: "Detail pesanan",
  robots: { index: false },
};

export default function OrderPage({
  params,
  searchParams,
}: PageProps<"/pesanan/[no]">) {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography variant="caption" className="text-muted-foreground">
        <Link
          href="/pesanan"
          className="underline-offset-4 hover:text-foreground hover:underline"
        >
          Pesanan saya
        </Link>
      </Typography>
      <Typography as="h1" variant="headline" className="mt-3">
        Detail pesanan
      </Typography>
      <Suspense
        fallback={
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memuat pesanan…
          </Typography>
        }
      >
        <OrderFromUrl params={params} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function OrderFromUrl({
  params,
  searchParams,
}: Pick<PageProps<"/pesanan/[no]">, "params" | "searchParams">) {
  const { no } = await params;
  const { bayar } = await searchParams;

  return <OrderDetailView orderNo={no} autoPay={bayar === "1"} />;
}
