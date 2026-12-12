"use client";

import type * as React from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useSession } from "@/features/auth/api";
import { isStaff } from "@/features/auth/roles";
import { getHttpErrorDetails } from "@/lib/axios";

import { STAFF_PAGE_SIZE, useStaffOrderCounts, useStaffOrders } from "../api";
import { EMPTY_TAB_TEXT, STAFF_TABS } from "../labels";
import StaffOrderCard from "./staff-order-card";
import StaffOrderTable from "./staff-order-table";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export default function StaffOrdersView() {
  const session = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const tab =
    STAFF_TABS.find((candidate) => candidate.key === params.get("tab")) ??
    STAFF_TABS[0];
  const q = params.get("q")?.trim() ?? "";
  const page = Math.max(1, Number(params.get("hal")) || 1);
  const counts = useStaffOrderCounts();
  const orders = useStaffOrders({
    query: {
      status: tab.statuses.join(","),
      q,
      offset: (page - 1) * STAFF_PAGE_SIZE,
    },
  });

  function hrefWith(changes: Record<string, string | null>) {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }
    }
    const query = next.toString();

    return query ? `${pathname}?${query}` : pathname;
  }

  if (session.isPending) {
    return <ViewMessage>Memuat…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu dengan akun staf.{" "}
        <Link href="/login?next=/admin/pesanan" className={LINK}>
          Masuk
        </Link>
      </ViewMessage>
    );
  }
  if (
    !isStaff(session.data.user.role) ||
    getHttpErrorDetails(orders.error).status === 403
  ) {
    return (
      <ViewMessage>
        Akun ini tidak punya akses ke halaman staf.{" "}
        <Link href="/akun" className={LINK}>
          Kembali ke akun
        </Link>
      </ViewMessage>
    );
  }

  const total = orders.data?.total ?? 0;
  const shownFrom = total === 0 ? 0 : (page - 1) * STAFF_PAGE_SIZE + 1;
  const shownTo = Math.min(page * STAFF_PAGE_SIZE, total);
  const countOf = (statuses: string[]) => {
    if (!counts.data) {
      return null;
    }
    const keys = statuses.length > 0 ? statuses : Object.keys(counts.data);

    return keys.reduce(
      (sum, key) => sum + (counts.data[key as keyof typeof counts.data] ?? 0),
      0,
    );
  };

  return (
    <div className="mt-8">
      <nav aria-label="Status pesanan" className="-mx-5 overflow-x-auto px-5">
        <ul className="flex min-w-max gap-2 border-b border-border">
          {STAFF_TABS.map((item) => {
            const active = item.key === tab.key;
            const count = countOf(item.statuses);

            return (
              <li key={item.key}>
                <Link
                  href={hrefWith({ tab: item.key, hal: null })}
                  scroll={false}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "-mb-px flex items-center gap-2 border-b-2 px-3 py-3 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                    active
                      ? "border-primary font-semibold text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  {count !== null && (
                    <span
                      className={cn(
                        "min-w-6 px-1.5 text-center text-xs font-semibold tabular-nums",
                        item.key === "perlu-diproses" && count > 0
                          ? "bg-gold text-ink"
                          : "bg-muted text-muted-foreground",
                      )}
                    >
                      {count}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <form
        role="search"
        className="mt-6 flex max-w-xl gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          const value = String(
            new FormData(event.currentTarget).get("q") ?? "",
          ).trim();
          router.replace(hrefWith({ q: value || null, hal: null }), {
            scroll: false,
          });
        }}
      >
        <Input
          key={q}
          name="q"
          type="search"
          defaultValue={q}
          aria-label="Cari pesanan"
          placeholder="Nomor, nama, HP, atau resi"
        />
        <Button type="submit" variant="line" className="h-12 px-5">
          Cari
        </Button>
      </form>
      {q && (
        <Typography variant="caption" className="mt-2 text-muted-foreground">
          Hasil untuk “{q}”.{" "}
          <Link href={hrefWith({ q: null, hal: null })} className={LINK}>
            Hapus pencarian
          </Link>
        </Typography>
      )}

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        <Typography
          variant="caption"
          className="text-muted-foreground tabular-nums"
        >
          {orders.data
            ? total > 0
              ? `${shownFrom}–${shownTo} dari ${total} pesanan · diperbarui otomatis tiap menit`
              : "Diperbarui otomatis tiap menit"
            : "Memuat pesanan…"}
        </Typography>
        <button
          type="button"
          onClick={() => {
            void orders.refetch();
            void counts.refetch();
          }}
          className={cn(LINK, "text-sm")}
        >
          Muat ulang
        </button>
      </div>

      {orders.isError && !orders.data ? (
        <ViewMessage>
          Pesanan gagal dimuat.{" "}
          <button
            type="button"
            onClick={() => orders.refetch()}
            className={LINK}
          >
            Coba lagi
          </button>
        </ViewMessage>
      ) : !orders.data ? (
        <ul aria-hidden className="mt-4 border-t border-border">
          {[0, 1, 2].map((row) => (
            <li key={row} className="border-b border-border py-4">
              <span className="block h-3 w-40 bg-muted motion-safe:animate-pulse" />
              <span className="mt-3 block h-4 w-56 bg-muted motion-safe:animate-pulse" />
              <span className="mt-2 block h-3 w-72 max-w-full bg-muted motion-safe:animate-pulse" />
            </li>
          ))}
        </ul>
      ) : orders.data.orders.length === 0 ? (
        <ViewMessage>
          {q ? "Tidak ada pesanan yang cocok." : EMPTY_TAB_TEXT[tab.key]}
        </ViewMessage>
      ) : (
        <div
          className={cn(
            "mt-4 transition-opacity",
            orders.isPlaceholderData && "opacity-60",
          )}
        >
          <ul className="border-t border-border min-[1180px]:hidden">
            {orders.data.orders.map((order) => (
              <StaffOrderCard key={order.id} order={order} />
            ))}
          </ul>
          <StaffOrderTable
            orders={orders.data.orders}
            caption={`Pesanan, tab ${tab.label}`}
            className="hidden min-[1180px]:table"
          />
        </div>
      )}

      {total > STAFF_PAGE_SIZE && (
        <nav
          aria-label="Halaman"
          className="mt-6 flex items-center justify-between gap-4"
        >
          {page > 1 ? (
            <Link
              href={hrefWith({ hal: page > 2 ? String(page - 1) : null })}
              className={LINK}
            >
              Sebelumnya
            </Link>
          ) : (
            <span />
          )}
          {shownTo < total && (
            <Link href={hrefWith({ hal: String(page + 1) })} className={LINK}>
              Berikutnya
            </Link>
          )}
        </nav>
      )}
    </div>
  );
}

function ViewMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography role="status" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
