import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import BagView from "@/features/cart/components/bag-view";

export const metadata: Metadata = {
  title: "Tas belanja",
  robots: { index: false },
};

export default function TasPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Tas belanja
      </Typography>
      <BagView />
    </div>
  );
}
