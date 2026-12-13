"use client";

import { useCallback, useState } from "react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { formatRupiah } from "@/lib/format";

import {
  formatCompactRupiah,
  formatLongDay,
  formatShortDay,
  niceTicks,
  signedRupiah,
} from "../sales";
import type { SalesDay } from "../types";

const PLOT_HEIGHT = 180;
const TOP = 10;
const AXIS_BAND = 28;
const LEFT = 76;
const GAP = 2;
const MAX_BAR = 24;
const RADIUS = 4;

type SalesChartProps = {
  days: SalesDay[];
  className?: string;
};

function barPath(x: number, width: number, y0: number, y1: number): string {
  const height = Math.abs(y1 - y0);
  const r = Math.min(RADIUS, width / 2, height);

  if (y1 <= y0) {
    return `M${x},${y0}V${y1 + r}Q${x},${y1} ${x + r},${y1}H${x + width - r}Q${x + width},${y1} ${x + width},${y1 + r}V${y0}Z`;
  }

  return `M${x},${y0}V${y1 - r}Q${x},${y1} ${x + r},${y1}H${x + width - r}Q${x + width},${y1} ${x + width},${y1 - r}V${y0}Z`;
}

function dayText(day: SalesDay): string {
  const parts = [
    `${signedRupiah(day.net)} bersih`,
    `${day.orders} pesanan dibayar`,
  ];

  if (day.refunds > 0) {
    parts.push(`dana dikembalikan ${formatRupiah(day.refunds)}`);
  }

  return `${formatLongDay(day.date)}: ${parts.join(", ")}.`;
}

export default function SalesChart({ days, className }: SalesChartProps) {
  const [width, setWidth] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const measure = useCallback((node: HTMLDivElement) => {
    const observer = new ResizeObserver(([entry]) =>
      setWidth(Math.floor(entry.contentRect.width)),
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const values = days.map((day) => day.net);
  const ticks = niceTicks(Math.min(0, ...values), Math.max(0, ...values));
  const low = ticks[0];
  const high = ticks[ticks.length - 1];
  const plotWidth = Math.max(width - LEFT, 0);
  const band = days.length > 0 ? plotWidth / days.length : 0;
  const barWidth = Math.max(Math.min(MAX_BAR, band - GAP), 1);
  const y = (value: number) =>
    TOP + ((high - value) / (high - low || 1)) * PLOT_HEIGHT;
  const step = days.length <= 7 ? 1 : days.length <= 31 ? 7 : 15;
  const activeDay = active === null ? null : days[active];
  const pick = (clientX: number, element: Element) => {
    const left = element.getBoundingClientRect().left + LEFT;
    const index = Math.floor((clientX - left) / (band || 1));

    setActive(index < 0 || index >= days.length ? null : index);
  };

  return (
    <div className={cn("relative", className)}>
      <div
        ref={measure}
        tabIndex={0}
        role="group"
        aria-label="Grafik penjualan bersih per hari. Pakai panah kiri dan kanan untuk membaca tiap hari."
        onPointerMove={(event) => pick(event.clientX, event.currentTarget)}
        onPointerLeave={() => setActive(null)}
        onFocus={() => setActive((index) => index ?? days.length - 1)}
        onBlur={() => setActive(null)}
        onKeyDown={(event) => {
          const last = days.length - 1;
          const next =
            event.key === "ArrowLeft"
              ? Math.max((active ?? last) - 1, 0)
              : event.key === "ArrowRight"
                ? Math.min((active ?? last) + 1, last)
                : event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? last
                    : null;

          if (next !== null) {
            event.preventDefault();
            setActive(next);
          }
        }}
        className="relative outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        style={{ height: TOP + PLOT_HEIGHT + AXIS_BAND }}
      >
        {width > 0 && (
          <svg
            aria-hidden
            width={width}
            height={TOP + PLOT_HEIGHT + AXIS_BAND}
            className="block overflow-visible text-muted-foreground"
          >
            {ticks.map((tick) => (
              <g key={tick}>
                <line
                  x1={LEFT}
                  x2={width}
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="var(--border)"
                  strokeWidth={1}
                  shapeRendering="crispEdges"
                />
                <text
                  x={LEFT - 10}
                  y={y(tick)}
                  dy="0.32em"
                  textAnchor="end"
                  fill="currentColor"
                  className="font-secondary text-[11px] tabular-nums"
                >
                  {formatCompactRupiah(tick)}
                </text>
              </g>
            ))}
            {activeDay && active !== null && (
              <rect
                x={LEFT + active * band}
                y={TOP}
                width={band}
                height={PLOT_HEIGHT}
                fill="currentColor"
                opacity={0.08}
              />
            )}
            {days.map((day, index) =>
              day.net === 0 ? null : (
                <path
                  key={day.date}
                  d={barPath(
                    LEFT + index * band + (band - barWidth) / 2,
                    barWidth,
                    y(0),
                    y(day.net),
                  )}
                  fill="var(--gold-accent)"
                />
              ),
            )}
            {days.map((day, index) => {
              const fromEnd = days.length - 1 - index;

              if (fromEnd % step !== 0) {
                return null;
              }

              const center = LEFT + index * band + band / 2;
              const anchor =
                fromEnd === 0 && band < 40
                  ? "end"
                  : center - LEFT < 24
                    ? "start"
                    : "middle";

              return (
                <text
                  key={day.date}
                  x={
                    anchor === "end"
                      ? LEFT + (index + 1) * band
                      : anchor === "start"
                        ? LEFT + index * band
                        : center
                  }
                  y={TOP + PLOT_HEIGHT + 18}
                  textAnchor={anchor}
                  fill="currentColor"
                  className="font-secondary text-[11px] tabular-nums"
                >
                  {formatShortDay(day.date)}
                </text>
              );
            })}
          </svg>
        )}
        {activeDay && active !== null && (
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 z-10 w-max max-w-56 border border-border bg-popover px-3 py-2 text-popover-foreground shadow-[0_12px_28px_-16px_rgb(0_0_0/0.5)]"
            style={
              LEFT + (active + 0.5) * band > width / 2
                ? { right: width - (LEFT + active * band) + 8 }
                : { left: LEFT + (active + 1) * band + 8 }
            }
          >
            <Typography as="span" variant="price" className="block">
              {signedRupiah(activeDay.net)}
            </Typography>
            <Typography
              as="span"
              variant="caption"
              className="block text-muted-foreground"
            >
              {formatLongDay(activeDay.date)}
            </Typography>
            <Typography as="span" variant="caption" className="mt-1 block">
              {activeDay.orders} pesanan dibayar
              {activeDay.refunds > 0 &&
                `, dana dikembalikan ${formatRupiah(activeDay.refunds)}`}
            </Typography>
          </div>
        )}
      </div>
      <Typography aria-live="polite" className="sr-only">
        {activeDay ? dayText(activeDay) : ""}
      </Typography>
    </div>
  );
}
