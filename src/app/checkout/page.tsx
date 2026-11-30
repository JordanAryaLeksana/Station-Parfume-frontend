import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import CheckoutView from "@/features/order/components/checkout-view";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <div hidden data-hide-whatsapp />
      <Typography as="h1" variant="headline">
        Checkout
      </Typography>
      <CheckoutView />
    </div>
  );
}
