import type { Metadata } from "next";

import StaffPage from "@/components/shared/staff-page";
import OverviewView from "@/features/staff-overview/components/overview-view";

export const metadata: Metadata = {
  title: { absolute: "Ringkasan · Admin Station Parfume" },
  robots: { index: false },
};

export default function RingkasanPage() {
  return (
    <StaffPage title="Ringkasan">
      <OverviewView />
    </StaffPage>
  );
}
