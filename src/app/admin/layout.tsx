import { Suspense } from "react";

import StaffNav, { StaffNavList } from "@/features/auth/staff-nav";

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <>
      <div hidden data-hide-whatsapp />
      <Suspense fallback={<StaffNavList />}>
        <StaffNav />
      </Suspense>
      {children}
    </>
  );
}
