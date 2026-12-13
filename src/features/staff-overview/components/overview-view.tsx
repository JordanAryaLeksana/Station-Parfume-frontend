"use client";

import type * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";
import { isManager, isStaff } from "@/features/auth/roles";
import {
  useStaffOrderCounts,
  useStaffOrders,
} from "@/features/staff-orders/api";
import { useStaffPerfumes } from "@/features/staff-products/api";
import { useStockProducts } from "@/features/staff-stock/api";

import { useSalesStats } from "../api";
import type { SalesPeriod } from "../sales";
import { lowStock, perfumesOut } from "../watch";
import LatestOrders from "./latest-orders";
import OrderFlow from "./order-flow";
import SalesOverview from "./sales-overview";
import StockWatch from "./stock-watch";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const LATEST = 5;

export default function OverviewView() {
  const session = useSession();
  const counts = useStaffOrderCounts();
  const latest = useStaffOrders({ query: { status: "", q: "", offset: 0 } });
  const stock = useStockProducts();
  const perfumes = useStaffPerfumes();
  const [period, setPeriod] = useState<SalesPeriod>(30);
  const sales = useSalesStats({ period });
  const role = session.data?.user.role;

  if (session.isPending) {
    return <OrderFlow className="mt-8" />;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu dengan akun staf.{" "}
        <Link href="/login?next=/admin" className={LINK}>
          Masuk
        </Link>
      </ViewMessage>
    );
  }
  if (!isStaff(role)) {
    return (
      <ViewMessage>
        Akun ini tidak punya akses ke halaman staf.{" "}
        <Link href="/akun" className={LINK}>
          Kembali ke akun
        </Link>
      </ViewMessage>
    );
  }

  const manager = isManager(role);

  return (
    <>
      <Typography
        variant="caption"
        className="mt-2 flex flex-wrap items-baseline gap-x-3 text-muted-foreground"
      >
        Pesanan diperbarui otomatis tiap menit.
        <button
          type="button"
          onClick={() => {
            void counts.refetch();
            void latest.refetch();
            if (manager) {
              void sales.refetch();
              void stock.refetch();
              void perfumes.refetch();
            }
          }}
          className={cn(LINK, "text-foreground")}
        >
          Muat ulang
        </button>
      </Typography>

      <OrderFlow
        className="mt-8"
        counts={counts.data}
        failed={counts.isError && !counts.data}
        onRetry={() => void counts.refetch()}
      />

      {manager && (
        <SalesOverview
          className="mt-14"
          period={period}
          onPeriod={setPeriod}
          stats={sales.data}
          refreshing={sales.isPlaceholderData}
          failed={sales.isError && !sales.data}
          onRetry={() => void sales.refetch()}
        />
      )}

      <div
        className={cn(
          "mt-14 grid gap-14",
          manager &&
            "min-[1180px]:grid-cols-[minmax(0,1fr)_22rem] min-[1180px]:gap-16",
        )}
      >
        <LatestOrders
          orders={latest.data ? latest.data.orders.slice(0, LATEST) : null}
          failed={latest.isError && !latest.data}
          onRetry={() => void latest.refetch()}
        />
        {manager && (
          <StockWatch
            className="max-[1179px]:order-first"
            goods={stock.data ? lowStock(stock.data) : null}
            perfumes={perfumes.data ? perfumesOut(perfumes.data) : null}
            failed={
              (stock.isError && !stock.data) ||
              (perfumes.isError && !perfumes.data)
            }
            onRetry={() => {
              void stock.refetch();
              void perfumes.refetch();
            }}
          />
        )}
      </div>
    </>
  );
}

function ViewMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography role="status" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
