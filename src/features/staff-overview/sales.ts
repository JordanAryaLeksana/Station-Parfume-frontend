import { formatRupiah } from "@/lib/format";

import type { SalesDay, SalesFigures } from "./types";

export const SALES_PERIODS = [7, 30, 90] as const;

export type SalesPeriod = (typeof SALES_PERIODS)[number];

const wibDate = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Jakarta",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function addDays(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, day + days))
    .toISOString()
    .slice(0, 10);
}

export function salesRange(period: SalesPeriod, now = new Date()) {
  const to = wibDate.format(now);

  return { from: addDays(to, 1 - 2 * period), to };
}

export function sumDays(days: SalesDay[]): SalesFigures {
  return days.reduce(
    (sum, day) => ({
      orders: sum.orders + day.orders,
      gross: sum.gross + day.gross,
      refunds: sum.refunds + day.refunds,
      net: sum.net + day.net,
    }),
    { orders: 0, gross: 0, refunds: 0, net: 0 },
  );
}

function utcDay(date: string): Date {
  const [year, month, day] = date.split("-").map(Number);

  return new Date(Date.UTC(year, month - 1, day));
}

const shortDay = new Intl.DateTimeFormat("id-ID", {
  timeZone: "UTC",
  day: "numeric",
  month: "short",
});

const longDay = new Intl.DateTimeFormat("id-ID", {
  timeZone: "UTC",
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function formatShortDay(date: string): string {
  return shortDay.format(utcDay(date));
}

export function formatLongDay(date: string): string {
  return longDay.format(utcDay(date));
}

export function signedRupiah(amount: number): string {
  return amount < 0 ? `−${formatRupiah(-amount)}` : formatRupiah(amount);
}

const compact = new Intl.NumberFormat("id-ID", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatCompactRupiah(amount: number): string {
  return amount < 0
    ? `−Rp${compact.format(-amount)}`
    : `Rp${compact.format(amount)}`;
}

export function niceTicks(min: number, max: number, count = 3): number[] {
  const span = Math.max(max, -min, 1);
  const raw = span / count;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step =
    [1, 2, 2.5, 5, 10].map((factor) => factor * power).find((s) => s >= raw) ??
    10 * power;
  const top = Math.ceil(max / step) * step;
  const bottom = Math.floor(Math.min(min, 0) / step) * step;
  const ticks: number[] = [];

  for (let value = bottom; value <= top + step / 2; value += step) {
    ticks.push(Math.round(value));
  }

  return ticks.length > 1 ? ticks : [0, step];
}

export function changeText(now: number, before: number): string | null {
  if (before <= 0 || now < 0) {
    return null;
  }

  const percent = Math.round(((now - before) / before) * 100);

  return percent === 0
    ? "sama dengan"
    : percent > 0
      ? `naik ${percent}% dari`
      : `turun ${-percent}% dari`;
}
