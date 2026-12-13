"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { staffStatusLabel } from "@/features/order/status";
import { formatDateTime, formatRupiah } from "@/lib/format";
import { rowClickIgnored } from "@/lib/row-click";

import { deliverySummary, itemsSummary, staffTone, TONE_TEXT } from "../labels";
import type { StaffOrder } from "../types";

const COLUMNS = [
  { label: "Pesanan", className: "w-44" },
  { label: "Penerima", className: "" },
  { label: "Pengiriman", className: "" },
  { label: "Isi", className: "" },
  { label: "Status", className: "w-36" },
  { label: "Total", className: "w-32 text-right" },
];

type StaffOrderTableProps = {
  orders: StaffOrder[];
  caption: string;
  className?: string;
};

export default function StaffOrderTable({
  orders,
  caption,
  className,
}: StaffOrderTableProps) {
  const router = useRouter();

  return (
    <table className={cn("w-full border-collapse", className)}>
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-border">
          {COLUMNS.map((column) => (
            <th
              key={column.label}
              scope="col"
              className={cn(
                "py-3 pr-4 text-left align-bottom last:pr-0",
                column.className,
              )}
            >
              <Typography
                as="span"
                variant="label"
                className="text-muted-foreground"
              >
                {column.label}
              </Typography>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr
            key={order.id}
            onClick={(event) => {
              if (!rowClickIgnored(event)) {
                router.push(`/admin/pesanan/${order.order_no}`);
              }
            }}
            className="group cursor-pointer border-b border-border transition-colors duration-200 hover:bg-muted/50"
          >
            <td className="py-3.5 pr-4 align-top">
              <Link
                href={`/admin/pesanan/${order.order_no}`}
                className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Typography
                  as="span"
                  variant="caption"
                  className="block font-semibold tabular-nums transition-colors group-hover:text-gold-accent"
                >
                  {order.order_no}
                </Typography>
              </Link>
              <Typography
                as="span"
                variant="caption"
                className="mt-0.5 block text-muted-foreground tabular-nums"
              >
                {order.paid_at
                  ? `Dibayar ${formatDateTime(order.paid_at)}`
                  : `Dibuat ${formatDateTime(order.created_at)}`}
              </Typography>
            </td>
            <td className="py-3.5 pr-4 align-top">
              <Typography as="span" variant="body" className="font-semibold">
                {order.recipient_name}
              </Typography>
            </td>
            <td className="py-3.5 pr-4 align-top">
              <Typography
                as="span"
                variant="caption"
                className="text-muted-foreground"
              >
                {deliverySummary(order)}
              </Typography>
            </td>
            <td className="py-3.5 pr-4 align-top">
              <Typography as="span" variant="caption">
                {itemsSummary(order)}
              </Typography>
            </td>
            <td className="py-3.5 pr-4 align-top">
              <Typography
                as="span"
                variant="label"
                className={TONE_TEXT[staffTone(order.status)]}
              >
                {staffStatusLabel(order.status, order.delivery_method)}
              </Typography>
            </td>
            <td className="py-3.5 text-right align-top">
              <Typography as="span" variant="price">
                {formatRupiah(order.total)}
              </Typography>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
