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
import OrderRow from "@/features/order/components/order-row";
import type { Order } from "@/features/order/types";
import { useStaffOrderCounts } from "@/features/staff-orders/api";
import { formatDateTime, formatRupiah } from "@/lib/format";

const ROW =
  "group flex items-center justify-between gap-4 border-b border-border py-4 transition-colors hover:text-gold-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export type AccountSummary =
  | { state: "loading" }
  | { state: "failed" }
  | {
      state: "ready";
      bagCount: number;
      bagTotal: number;
      orders: Order[];
      waiting: number;
    };

type ReadySummary = Extract<AccountSummary, { state: "ready" }>;

type Step = {
  title: string;
  text: string;
  action: { href: string; label: string };
  more?: { href: string; label: string };
  order?: Order;
};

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

  const staff = isStaff(session.user.role);
  const summary: AccountSummary =
    cart.isError || orders.isError || (staff && staffCounts.isError)
      ? { state: "failed" }
      : cart.isPending || orders.isPending || (staff && staffCounts.isPending)
        ? { state: "loading" }
        : {
            state: "ready",
            bagCount: cart.data.total_quantity,
            bagTotal: cart.data.total_price,
            orders: orders.data,
            waiting: staffCounts.data?.PAID ?? 0,
          };

  return (
    <AccountDashboard
      name={session.user.name}
      email={session.user.email}
      staff={staff}
      summary={summary}
      loggingOut={logout.isPending}
      onLogout={() => logout.mutate()}
    />
  );
}

export function AccountDashboard({
  name,
  email,
  staff,
  summary,
  loggingOut,
  onLogout,
}: {
  name: string;
  email: string;
  staff: boolean;
  summary: AccountSummary;
  loggingOut: boolean;
  onLogout: () => void;
}) {
  const ready = summary.state === "ready" ? summary : null;
  const step = ready ? nextStep(ready, staff) : null;
  const latest = ready?.orders.at(0);
  const orderCount = ready?.orders.length ?? 0;

  return (
    <div className="mt-10 grid gap-14 min-[980px]:grid-cols-[minmax(0,1fr)_22rem] min-[980px]:items-start min-[980px]:gap-16">
      <section aria-labelledby="akun-nama" className="max-w-2xl min-w-0">
        <Typography as="h2" id="akun-nama" variant="title">
          Halo, {name}.
        </Typography>
        {email !== name && (
          <Typography variant="caption" className="mt-1 text-muted-foreground">
            Kamu masuk sebagai {email}.
          </Typography>
        )}

        {summary.state === "loading" && (
          <Typography role="status" className="mt-8 text-muted-foreground">
            Memuat ringkasan tas dan pesanan…
          </Typography>
        )}
        {summary.state === "failed" && (
          <Typography role="alert" className="mt-8 text-destructive">
            Ringkasan tas dan pesanan gagal dimuat. Muat ulang halaman ini
            sebentar lagi.
          </Typography>
        )}

        {step && (
          <div className="mt-8 border border-border bg-card p-6 min-[980px]:p-8">
            <Typography as="h3" variant="subtitle">
              {step.title}
            </Typography>
            <Typography variant="body" className="mt-2 text-muted-foreground">
              {step.text}
            </Typography>
            <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button asChild size="atelier">
                <Link href={step.action.href}>{step.action.label}</Link>
              </Button>
              {step.more && (
                <Typography as="span" variant="body">
                  <Link href={step.more.href} className={LINK}>
                    {step.more.label}
                  </Link>
                </Typography>
              )}
            </div>
          </div>
        )}

        {latest && latest !== step?.order && (
          <section aria-labelledby="akun-pesanan-terakhir" className="mt-12">
            <div className="flex items-baseline justify-between gap-4">
              <Typography as="h3" id="akun-pesanan-terakhir" variant="subtitle">
                Pesanan terakhir
              </Typography>
              {orderCount > 1 && (
                <Typography as="span" variant="caption">
                  <Link href="/pesanan" className={LINK}>
                    Semua pesanan ({orderCount})
                  </Link>
                </Typography>
              )}
            </div>
            <ul className="mt-4 border-t border-border">
              <OrderRow order={latest} />
            </ul>
          </section>
        )}
      </section>

      <div className="min-[980px]:sticky min-[980px]:top-28">
        <nav aria-label="Menu akun" className="border-t border-border">
          <MenuRow
            href="/tas"
            label="Tas belanja"
            note={
              ready &&
              (ready.bagCount > 0 ? `${ready.bagCount} barang` : "Kosong")
            }
          />
          <MenuRow
            href="/pesanan"
            label="Pesanan saya"
            note={
              ready && (orderCount > 0 ? `${orderCount} pesanan` : "Belum ada")
            }
          />
          {staff && (
            <MenuRow
              href="/admin/pesanan"
              label="Pesanan masuk"
              note={
                ready &&
                (ready.waiting > 0
                  ? `${ready.waiting} perlu diproses`
                  : "Tidak ada yang menunggu")
              }
            />
          )}
          <MenuRow href="/koleksi" label="Lihat koleksi" />
          <MenuRow href="/#aroma" label="Pilih menurut aroma" />
        </nav>

        <Button
          type="button"
          variant="line"
          size="atelier"
          disabled={loggingOut}
          onClick={onLogout}
          className="mt-8"
        >
          {loggingOut ? "Keluar…" : "Keluar"}
        </Button>
      </div>
    </div>
  );
}

function nextStep(summary: ReadySummary, staff: boolean): Step {
  if (staff && summary.waiting > 0) {
    return {
      title: `${summary.waiting} pesanan masuk perlu diproses.`,
      text: "Pesanan yang sudah dibayar menunggu dikemas atau disiapkan untuk diambil.",
      action: { href: "/admin/pesanan", label: "Buka pesanan masuk" },
    };
  }
  const unpaid = summary.orders.find(
    (order) => order.status === "PENDING_PAYMENT",
  );
  if (unpaid) {
    return {
      order: unpaid,
      title: `Pesanan ${unpaid.order_no} menunggu pembayaran.`,
      text: unpaid.expires_at
        ? `Bayar sebelum ${formatDateTime(unpaid.expires_at)}. Lewat dari itu, pesanan batal otomatis.`
        : "Selesaikan pembayaran sebelum batas waktunya. Lewat dari itu, pesanan batal otomatis.",
      action: { href: `/pesanan/${unpaid.order_no}`, label: "Lanjut bayar" },
    };
  }
  if (summary.bagCount > 0) {
    return {
      title: `Ada ${summary.bagCount} barang di tas kamu.`,
      text: `Totalnya ${formatRupiah(summary.bagTotal)}, belum termasuk ongkir.`,
      action: { href: "/checkout", label: "Lanjut ke pembayaran" },
      more: { href: "/tas", label: "Lihat tas" },
    };
  }
  return {
    title: "Tas kamu masih kosong.",
    text: "Pilih wangi dari koleksi, atau mulai dari aroma yang kamu suka.",
    action: { href: "/koleksi", label: "Lihat koleksi" },
    more: { href: "/#aroma", label: "Pilih menurut aroma" },
  };
}

function MenuRow({
  href,
  label,
  note,
}: {
  href: string;
  label: string;
  note?: string | null;
}) {
  return (
    <Link href={href} className={ROW}>
      <Typography as="span" variant="body">
        {label}
      </Typography>
      <span className="flex items-center gap-3 text-muted-foreground group-hover:text-gold-accent">
        {note && (
          <Typography as="span" variant="caption" className="tabular-nums">
            {note}
          </Typography>
        )}
        <ArrowRightIcon aria-hidden className="size-4" strokeWidth={1.5} />
      </span>
    </Link>
  );
}
