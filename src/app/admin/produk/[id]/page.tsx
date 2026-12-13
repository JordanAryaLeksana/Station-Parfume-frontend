import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import StaffPage from "@/components/shared/staff-page";
import Typography from "@/components/shared/typography";
import PerfumeView from "@/features/staff-products/components/perfume-view";

export const metadata: Metadata = {
  title: "Parfum",
  robots: { index: false },
};

export default function PerfumePage({
  params,
}: PageProps<"/admin/produk/[id]">) {
  return (
    <StaffPage back={{ href: "/admin/produk", label: "Semua parfum" }}>
      <Suspense
        fallback={
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memuat parfum…
          </Typography>
        }
      >
        <PerfumeFromUrl params={params} />
      </Suspense>
    </StaffPage>
  );
}

async function PerfumeFromUrl({
  params,
}: Pick<PageProps<"/admin/produk/[id]">, "params">) {
  const { id } = await params;

  return /^[1-9]\d{0,9}$/.test(id) ? (
    <PerfumeView productId={Number(id)} />
  ) : (
    <Typography role="status" className="mt-8 text-muted-foreground">
      Alamat ini bukan halaman parfum.{" "}
      <Link
        href="/admin/produk"
        className="underline underline-offset-4 hover:text-gold-accent"
      >
        Kembali ke daftar parfum
      </Link>
    </Typography>
  );
}
