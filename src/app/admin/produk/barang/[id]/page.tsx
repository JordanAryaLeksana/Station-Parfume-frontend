import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import StaffPage from "@/components/shared/staff-page";
import Typography from "@/components/shared/typography";
import GoodsItemView from "@/features/staff-products/components/goods-item-view";

export const metadata: Metadata = {
  title: "Barang jadi",
  robots: { index: false },
};

export default function GoodsItemPage({
  params,
}: PageProps<"/admin/produk/barang/[id]">) {
  return (
    <StaffPage
      back={{ href: "/admin/produk/barang", label: "Semua barang jadi" }}
    >
      <Suspense
        fallback={
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memuat barang…
          </Typography>
        }
      >
        <GoodsFromUrl params={params} />
      </Suspense>
    </StaffPage>
  );
}

async function GoodsFromUrl({
  params,
}: Pick<PageProps<"/admin/produk/barang/[id]">, "params">) {
  const { id } = await params;

  return /^[1-9]\d{0,9}$/.test(id) ? (
    <GoodsItemView productId={Number(id)} />
  ) : (
    <Typography role="status" className="mt-8 text-muted-foreground">
      Alamat ini bukan halaman barang.{" "}
      <Link
        href="/admin/produk/barang"
        className="underline underline-offset-4 hover:text-gold-accent"
      >
        Kembali ke daftar barang
      </Link>
    </Typography>
  );
}
