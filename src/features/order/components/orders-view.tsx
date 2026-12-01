"use client";

import type * as React from "react";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";

import { useOrders } from "../api";
import OrderRow from "./order-row";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export default function OrdersView() {
  const session = useSession();
  const orders = useOrders();

  if (session.isPending) {
    return <ViewMessage>Memuat pesanan…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu untuk melihat pesananmu.{" "}
        <Link href="/login?next=/pesanan" className={LINK}>
          Masuk
        </Link>
      </ViewMessage>
    );
  }
  if (orders.isError) {
    return (
      <ViewMessage>
        Pesanan gagal dimuat.{" "}
        <button type="button" onClick={() => orders.refetch()} className={LINK}>
          Coba lagi
        </button>
      </ViewMessage>
    );
  }
  if (orders.isPending) {
    return <ViewMessage>Memuat pesanan…</ViewMessage>;
  }
  if (orders.data.length === 0) {
    return (
      <ViewMessage>
        Kamu belum punya pesanan.{" "}
        <Link href="/koleksi" className={LINK}>
          Lihat koleksi
        </Link>
      </ViewMessage>
    );
  }

  return (
    <ul className="mt-10 max-w-3xl border-t border-border">
      {orders.data.map((order) => (
        <OrderRow key={order.id} order={order} />
      ))}
    </ul>
  );
}

function ViewMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography role="status" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
