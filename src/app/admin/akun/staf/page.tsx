import type { Metadata } from "next";

import PageTabs from "@/components/shared/page-tabs";
import Typography from "@/components/shared/typography";
import StaffView from "@/features/staff-accounts/components/staff-view";
import { ACCOUNT_TABS } from "@/features/staff-accounts/tabs";

export const metadata: Metadata = {
  title: "Akun staf",
  robots: { index: false },
};

export default function AkunStafPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Akun
      </Typography>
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
    </div>
  );
}
