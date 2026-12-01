import { Suspense } from "react";
import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import PaymentResultView from "@/features/order/components/payment-result-view";

export const metadata: Metadata = {
  title: "Status pembayaran",
  robots: { index: false },
};

export default function PembayaranPage({
  searchParams,
}: PageProps<"/pembayaran">) {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Pembayaran
      </Typography>
      <Suspense
        fallback={
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memeriksa pembayaran…
          </Typography>
        }
      >
        <PaymentFromUrl searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function PaymentFromUrl({
  searchParams,
}: Pick<PageProps<"/pembayaran">, "searchParams">) {
  const { order } = await searchParams;

  return <PaymentResultView orderNo={typeof order === "string" ? order : ""} />;
}
