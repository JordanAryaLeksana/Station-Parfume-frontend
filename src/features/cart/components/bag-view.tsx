"use client";

import React from "react";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { useSession } from "@/features/auth/api";
import { useCart } from "@/features/cart/api";
import BagLine from "@/features/cart/components/bag-line";
import type { Cart } from "@/features/cart/types";
import { formatRupiah } from "@/lib/format";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export default function BagView() {
  const session = useSession();
  const cart = useCart();

  if (session.isPending) {
    return <BagMessage>Memuat tas…</BagMessage>;
  }
  if (!session.data) {
    return (
      <BagMessage>
        Masuk dulu untuk melihat tas kamu.{" "}
        <Link href="/login?next=/tas" className={LINK}>
          Masuk
        </Link>
      </BagMessage>
    );
  }
  if (cart.isPending) {
    return <BagMessage>Memuat tas…</BagMessage>;
  }
  if (cart.isError) {
    return (
      <BagMessage>
        Tas gagal dimuat.{" "}
        <button type="button" onClick={() => cart.refetch()} className={LINK}>
          Coba lagi
        </button>
      </BagMessage>
    );
  }
  if (cart.data.items.length === 0) {
    return (
      <BagMessage>
        Tas kamu masih kosong.{" "}
        <Link href="/koleksi" className={LINK}>
          Lihat koleksi
        </Link>
      </BagMessage>
    );
  }

  return <BagContents cart={cart.data} />;
}

export function BagContents({ cart }: { cart: Cart }) {
  return (
    <div className="mt-10 grid gap-12 min-[980px]:grid-cols-[1fr_22rem] min-[980px]:items-start">
      <ul className="border-t border-border">
        {cart.items.map((item) => (
          <BagLine key={item.id} item={item} />
        ))}
      </ul>

      <aside
        aria-label="Ringkasan tas"
        className="border border-border bg-card p-6 min-[980px]:sticky min-[980px]:top-28"
      >
        <div className="flex items-baseline justify-between gap-4">
          <Typography as="span" variant="label">
            Total ({cart.total_quantity} barang)
          </Typography>
          <Typography as="span" variant="price">
            {formatRupiah(cart.total_price)}
          </Typography>
        </div>
        <Typography variant="caption" className="mt-3 text-muted-foreground">
          Ongkir tidak ikut dibayar di sini. Cara kirimnya kamu pilih di langkah
          berikutnya.
        </Typography>
        <Button asChild size="atelier" className="mt-6 w-full">
          <Link href="/checkout">Lanjut ke pembayaran</Link>
        </Button>
      </aside>
    </div>
  );
}

function BagMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography variant="body" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
