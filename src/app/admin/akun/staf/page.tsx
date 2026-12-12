import type { Metadata } from "next";

import PageTabs from "@/components/shared/page-tabs";
import StaffPage from "@/components/shared/staff-page";
import Typography from "@/components/shared/typography";
import StaffView from "@/features/staff-accounts/components/staff-view";
import { ACCOUNT_TABS } from "@/features/staff-accounts/tabs";

export const metadata: Metadata = {
  title: "Akun staf",
  robots: { index: false },
};

export default function AkunStafPage() {
  return (
    <StaffPage title="Akun">
      <PageTabs
        label="Jenis akun"
        tabs={ACCOUNT_TABS}
        current="/admin/akun/staf"
      />
      <Typography variant="body" className="mt-6 text-muted-foreground">
        Akun yang bisa membuka halaman staf. Hanya pemilik yang bisa menambah
        admin, mengganti kata sandinya, atau menghapusnya.
      </Typography>
      <StaffView />
    </StaffPage>
  );
}
