"use client";

import React from "react";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { useSession } from "@/features/auth/api";
import { useCart } from "@/features/cart/api";
import BagLine from "@/features/cart/components/bag-line";
import type { Cart } from "@/features/cart/types";
import { useOrders } from "@/features/order/api";
import { formatRupiah } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export default function BagView() {
  const session = useSession();
  const cart = useCart();
  const orders = useOrders();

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
      <BagEmpty
        unpaidOrderNo={
          orders.data?.find((order) => order.status === "PENDING_PAYMENT")
            ?.order_no ?? null
        }
        hasOrders={(orders.data?.length ?? 0) > 0}
        whatsappHref={whatsappUrl(
          "Halo Station Parfume, saya mau tanya soal wangi.",
        )}
      />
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

export function BagEmpty({
  unpaidOrderNo,
  hasOrders,
  whatsappHref,
}: {
  unpaidOrderNo: string | null;
  hasOrders: boolean;
  whatsappHref: string | null;
}) {
  return (
    <div className="mt-10 border-t border-border pt-12">
      <Typography variant="title">
        Tas kamu masih{" "}
        <em className="font-light text-gold-accent-soft">kosong</em>.
      </Typography>
      <Typography
        variant="body"
        className="mt-3 max-w-[46ch] text-muted-foreground"
      >
        Pilih wangi dari koleksi, atau mulai dari aroma yang kamu suka.
      </Typography>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg" className="h-12 px-6">
          <Link href="/koleksi">Lihat koleksi</Link>
        </Button>
        <Button asChild size="lg" variant="outline" className="h-12 px-6">
          <Link href="/#aroma">Pilih menurut aroma</Link>
        </Button>
        {whatsappHref && (
          <Button asChild size="lg" variant="outline" className="h-12 px-6">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Tanya peracik
              <span className="sr-only"> (WhatsApp, tab baru)</span>
            </a>
          </Button>
        )}
      </div>
      {unpaidOrderNo ? (
        <Typography variant="body" className="mt-10 text-muted-foreground">
          Pesanan {unpaidOrderNo} masih menunggu pembayaran.{" "}
          <Link href={`/pesanan/${unpaidOrderNo}`} className={LINK}>
            Lanjut bayar
          </Link>
        </Typography>
      ) : (
        hasOrders && (
          <Typography variant="body" className="mt-10 text-muted-foreground">
            Barang yang sudah kamu pesan ada di{" "}
            <Link href="/pesanan" className={LINK}>
              Pesanan saya
            </Link>
            .
          </Typography>
        )
      )}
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
