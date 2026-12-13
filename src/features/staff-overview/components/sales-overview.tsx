"use client";

import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { formatRupiah } from "@/lib/format";

import {
  changeText,
  formatLongDay,
  SALES_PERIODS,
  signedRupiah,
  sumDays,
  type SalesPeriod,
} from "../sales";
import type { SalesStats } from "../types";
import SalesChart from "./sales-chart";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

type SalesOverviewProps = {
  period: SalesPeriod;
  onPeriod?: (period: SalesPeriod) => void;
  stats?: SalesStats | null;
  refreshing?: boolean;
  failed?: boolean;
  onRetry?: () => void;
  className?: string;
};

export default function SalesOverview({
  period,
  onPeriod,
  stats = null,
  refreshing = false,
  failed = false,
  onRetry,
  className,
}: SalesOverviewProps) {
  const days = stats?.days.slice(-period) ?? [];
  const before = stats?.days.slice(0, -period) ?? [];
  const now = sumDays(days);
  const then = sumDays(before);
  const change = changeText(now.net, then.net);
  const quiet = days.every((day) => day.orders === 0 && day.net === 0);

  return (
    <section aria-labelledby="penjualan" className={className}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
        <Typography
          as="h2"
          id="penjualan"
          variant="body"
          className="font-semibold"
        >
          Penjualan
        </Typography>
        <div role="group" aria-label="Rentang waktu" className="flex gap-1">
          {SALES_PERIODS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === period}
              onClick={() => onPeriod?.(item)}
              className={cn(
                "-mb-px border-b-2 px-2.5 py-1.5 text-sm tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                item === period
                  ? "border-primary font-semibold text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground",
              )}
            >
              {item} hari
            </button>
          ))}
        </div>
      </div>

      {!stats ? (
        failed ? (
          <Typography variant="body" className="mt-3 text-muted-foreground">
            Penjualan gagal dimuat.{" "}
            {onRetry && (
              <button type="button" onClick={onRetry} className={LINK}>
                Coba lagi
              </button>
            )}
          </Typography>
        ) : (
          <div aria-hidden className="mt-4">
            <span className="block h-4 w-96 max-w-full bg-muted motion-safe:animate-pulse" />
            <span className="mt-2 block h-4 w-72 max-w-full bg-muted motion-safe:animate-pulse" />
            <span className="mt-6 block h-54.5 w-full bg-muted motion-safe:animate-pulse" />
          </div>
        )
      ) : (
        <div className={cn("transition-opacity", refreshing && "opacity-60")}>
          {quiet ? (
            <Typography variant="body" className="mt-3 text-muted-foreground">
              Belum ada pesanan yang dibayar dalam {period} hari terakhir.
              {then.orders > 0 || then.net !== 0
                ? ` ${period} hari sebelumnya ${signedRupiah(then.net)}.`
                : ""}
            </Typography>
          ) : (
            <>
              <Typography variant="body" className="mt-3">
                <span className="font-semibold">{signedRupiah(now.net)}</span>{" "}
                bersih dari {now.orders} pesanan dibayar dalam {period} hari
                terakhir
                {now.refunds > 0
                  ? `, sesudah dikurangi dana yang dikembalikan ${formatRupiah(now.refunds)}.`
                  : "."}{" "}
                {change
                  ? `${change.charAt(0).toUpperCase()}${change.slice(1)} ${period} hari sebelumnya (${signedRupiah(then.net)}).`
                  : then.orders === 0 && then.net === 0
                    ? `${period} hari sebelumnya belum ada penjualan.`
                    : `${period} hari sebelumnya ${signedRupiah(then.net)}.`}
              </Typography>
              <SalesChart days={days} className="mt-6" />
            </>
          )}

          <Typography variant="caption" className="mt-4 text-muted-foreground">
            Dihitung dari pesanan yang sudah dibayar, pada hari pembayarannya
            (WIB), dikurangi dana yang dikembalikan pada hari pengembaliannya.
            Ongkir tidak termasuk.
          </Typography>

          {!quiet && (
            <details className="mt-4">
              <summary className="cursor-pointer underline-offset-4 hover:text-gold-accent hover:underline">
                <Typography as="span" variant="caption">
                  Lihat angka per hari
                </Typography>
              </summary>
              <div className="mt-3 max-h-96 overflow-y-auto">
                <table className="w-full border-collapse">
                  <caption className="sr-only">
                    Penjualan per hari, {period} hari terakhir, yang terbaru di
                    atas
                  </caption>
                  <thead>
                    <tr className="border-b border-border">
                      {["Tanggal", "Pesanan", "Dikembalikan", "Bersih"].map(
                        (title, index) => (
                          <th
                            key={title}
                            scope="col"
                            className={cn(
                              "py-2 pr-4 align-bottom last:pr-0",
                              index === 0 ? "text-left" : "text-right",
                            )}
                          >
                            <Typography
                              as="span"
                              variant="label"
                              className="text-muted-foreground"
                            >
                              {title}
                            </Typography>
                          </th>
                        ),
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {[...days].reverse().map((day) => (
                      <tr key={day.date} className="border-b border-border">
                        <th scope="row" className="py-2 pr-4 text-left">
                          <Typography as="span" variant="caption">
                            {formatLongDay(day.date)}
                          </Typography>
                        </th>
                        <td className="py-2 pr-4 text-right">
                          <Typography
                            as="span"
                            variant="caption"
                            className="tabular-nums"
                          >
                            {day.orders}
                          </Typography>
                        </td>
                        <td className="py-2 pr-4 text-right">
                          <Typography
                            as="span"
                            variant="caption"
                            className="text-muted-foreground tabular-nums"
                          >
                            {day.refunds > 0 ? formatRupiah(day.refunds) : "–"}
                          </Typography>
                        </td>
                        <td className="py-2 text-right">
                          <Typography
                            as="span"
                            variant="caption"
                            className="font-semibold tabular-nums"
                          >
                            {signedRupiah(day.net)}
                          </Typography>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          )}
        </div>
      )}
    </section>
  );
}
