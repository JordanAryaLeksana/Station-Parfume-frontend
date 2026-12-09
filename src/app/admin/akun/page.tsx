import type { Metadata } from "next";

import PageTabs from "@/components/shared/page-tabs";
import Typography from "@/components/shared/typography";
import BuyersView from "@/features/staff-accounts/components/buyers-view";
import { ACCOUNT_TABS } from "@/features/staff-accounts/tabs";

export const metadata: Metadata = {
  title: "Akun pembeli",
  robots: { index: false },
};

export default function AkunPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Akun
      </Typography>
      <PageTabs label="Jenis akun" tabs={ACCOUNT_TABS} current="/admin/akun" />
      <Typography variant="body" className="mt-6 text-muted-foreground">
        Cari akun pembeli untuk membuat kata sandi baru, atau menghapus akunnya
        kalau pembeli memintanya.
      </Typography>
      <BuyersView />
    </div>
  );
}
