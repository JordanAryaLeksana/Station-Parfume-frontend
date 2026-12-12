import type { Metadata } from "next";

import PageTabs from "@/components/shared/page-tabs";
import StaffPage from "@/components/shared/staff-page";
import Typography from "@/components/shared/typography";
import BuyersView from "@/features/staff-accounts/components/buyers-view";
import { ACCOUNT_TABS } from "@/features/staff-accounts/tabs";

export const metadata: Metadata = {
  title: "Akun pembeli",
  robots: { index: false },
};

export default function AkunPage() {
  return (
    <StaffPage title="Akun">
      <PageTabs label="Jenis akun" tabs={ACCOUNT_TABS} current="/admin/akun" />
      <Typography variant="body" className="mt-6 text-muted-foreground">
        Cari akun pembeli untuk membuat kata sandi baru, atau menghapus akunnya
        kalau pembeli memintanya.
      </Typography>
      <BuyersView />
    </StaffPage>
  );
}
