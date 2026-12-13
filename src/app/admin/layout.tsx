import { Suspense } from "react";
import type { Metadata } from "next";

import StaffNav, { StaffNavView } from "@/features/auth/staff-nav";

export const metadata: Metadata = {
  title: {
    absolute: "Admin Station Parfume",
    template: "%s · Admin Station Parfume",
  },
  robots: { index: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex flex-1 flex-col [--staff-bar:calc(4rem+1px+env(safe-area-inset-bottom))] min-[980px]:grid min-[980px]:grid-cols-[15rem_minmax(0,1fr)] min-[980px]:[--staff-bar:0px]">
      <Suspense fallback={<StaffNavView />}>
        <StaffNav />
      </Suspense>
      <main
        id="konten"
        tabIndex={-1}
        className="flex min-w-0 flex-1 flex-col pb-(--staff-bar) outline-none"
      >
        {children}
      </main>
    </div>
  );
}
