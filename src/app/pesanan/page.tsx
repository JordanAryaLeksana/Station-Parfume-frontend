import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import OrdersView from "@/features/order/components/orders-view";

export const metadata: Metadata = {
  title: "Pesanan saya",
  robots: { index: false },
};

export default function PesananPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Pesanan saya
      </Typography>
      <OrdersView />
    </div>
  );
}
