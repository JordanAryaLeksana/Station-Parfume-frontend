import Link from "next/link";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { staffStatusLabel } from "@/features/order/status";
import { formatDateTime, formatRupiah } from "@/lib/format";

import { deliverySummary, itemsSummary, staffTone, TONE_TEXT } from "../labels";
import type { StaffOrder } from "../types";

export default function StaffOrderCard({ order }: { order: StaffOrder }) {
  return (
    <li className="border-b border-border">
      <Link
        href={`/admin/pesanan/${order.order_no}`}
        className="group block py-4 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span className="flex items-baseline justify-between gap-3">
          <Typography
            as="span"
            variant="caption"
            className="font-semibold tabular-nums"
          >
            {order.order_no}
          </Typography>
          <Typography
            as="span"
            variant="label"
            className={cn("shrink-0", TONE_TEXT[staffTone(order.status)])}
          >
            {staffStatusLabel(order.status, order.delivery_method)}
          </Typography>
        </span>
        <Typography
          as="span"
          variant="body"
          className="mt-1 block font-semibold transition-colors group-hover:text-gold-accent"
        >
          {order.recipient_name}
        </Typography>
        <Typography
          as="span"
          variant="caption"
          className="block text-muted-foreground"
        >
          {deliverySummary(order)}
        </Typography>
        <Typography as="span" variant="caption" className="mt-1 block">
          {itemsSummary(order)}
        </Typography>
        <span className="mt-2 flex items-baseline justify-between gap-3">
          <Typography
            as="span"
            variant="caption"
            className="text-muted-foreground tabular-nums"
          >
            {order.paid_at
              ? `Dibayar ${formatDateTime(order.paid_at)}`
              : `Dibuat ${formatDateTime(order.created_at)}`}
          </Typography>
          <Typography as="span" variant="price">
            {formatRupiah(order.total)}
          </Typography>
        </span>
      </Link>
    </li>
  );
}
