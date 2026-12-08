"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { useLogout, useSession } from "@/features/auth/api";
import { isStaff } from "@/features/auth/roles";
import { useCart } from "@/features/cart/api";
import { useOrders } from "@/features/order/api";
import { useStaffOrderCounts } from "@/features/staff-orders/api";

const ROW =
  "group flex items-center justify-between gap-4 border-b border-border py-4 transition-colors hover:text-gold-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function AccountView() {
  const { data: session, isPending, isError } = useSession();
  const cart = useCart();
  const orders = useOrders();
  const staffCounts = useStaffOrderCounts();
  const logout = useLogout();

  useEffect(() => {
    if (session === null) {
      window.location.replace("/login?next=/akun");
    }
  }, [session]);

  if (isError) {
    return (
      <Typography role="alert" className="mt-8 text-destructive">
        Akun gagal dimuat. Muat ulang halaman ini sebentar lagi.
      </Typography>
    );
  }
  if (isPending || !session) {
    return (
      <Typography role="status" className="mt-8 text-muted-foreground">
        Memuat akun…
      </Typography>
    );
  }

  const count = cart.data?.total_quantity ?? 0;
  const orderCount = orders.data?.length ?? 0;
  const waiting = staffCounts.data?.PAID ?? 0;

  return (
    <section
      aria-labelledby="akun-nama"
      className="mt-10 max-w-xl border border-border bg-card p-6 min-[980px]:p-8"
    >
      <Typography as="h2" id="akun-nama" variant="title">
        {session.user.name}
      </Typography>
      <Typography variant="caption" className="mt-1 text-muted-foreground">
        {session.user.email}
      </Typography>

      <nav aria-label="Belanja" className="mt-8 border-t border-border">
        <Link href="/tas" className={ROW}>
          <Typography as="span" variant="body">
            Tas belanja
          </Typography>
          <span className="flex items-center gap-3 text-muted-foreground group-hover:text-gold-accent">
            <Typography as="span" variant="caption" className="tabular-nums">
              {count > 0 ? `${count} barang` : "Kosong"}
            </Typography>
            <ArrowRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
          </span>
        </Link>
        <Link href="/pesanan" className={ROW}>
          <Typography as="span" variant="body">
            Pesanan saya
          </Typography>
          <span className="flex items-center gap-3 text-muted-foreground group-hover:text-gold-accent">
            <Typography as="span" variant="caption" className="tabular-nums">
              {orderCount > 0 ? `${orderCount} pesanan` : "Belum ada"}
            </Typography>
            <ArrowRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
          </span>
        </Link>
        {isStaff(session.user.role) && (
          <Link href="/admin/pesanan" className={ROW}>
            <Typography as="span" variant="body">
              Pesanan masuk
            </Typography>
            <span className="flex items-center gap-3 text-muted-foreground group-hover:text-gold-accent">
              <Typography as="span" variant="caption" className="tabular-nums">
                {waiting > 0
                  ? `${waiting} perlu diproses`
                  : "Tidak ada yang menunggu"}
              </Typography>
              <ArrowRightIcon
                aria-hidden
                className="size-4"
                strokeWidth={1.5}
              />
            </span>
          </Link>
        )}
        <Link href="/koleksi" className={ROW}>
          <Typography as="span" variant="body">
            Lihat koleksi
          </Typography>
          <ArrowRightIcon
            aria-hidden
            className="size-4 text-muted-foreground group-hover:text-gold-accent"
            strokeWidth={1.5}
          />
        </Link>
      </nav>

      <Button
        type="button"
        variant="line"
        size="atelier"
        disabled={logout.isPending}
        onClick={() => logout.mutate()}
        className="mt-8"
      >
        {logout.isPending ? "Keluar…" : "Keluar"}
      </Button>
    </section>
  );
}
