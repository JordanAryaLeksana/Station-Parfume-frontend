import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { formatDateTime, formatRupiah } from "@/lib/format";

import { buyerStatus, statusTone } from "../status";
import type { Order } from "../types";

const TONE = {
  attention: "text-gold-accent",
  problem: "text-destructive",
  quiet: "text-muted-foreground",
  normal: "text-foreground",
} as const;

export default function OrderRow({ order }: { order: Order }) {
  const status = buyerStatus(order.status, order.delivery_method);
  const items = order.items ?? [];
  const first = items.at(0);
  const others = items.length - 1;

  return (
    <li className="border-b border-border">
      <Link
        href={`/pesanan/${order.order_no}`}
        className="group flex items-center justify-between gap-4 py-5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span className="min-w-0">
          <Typography
            as="span"
            variant="caption"
            className="block text-muted-foreground tabular-nums"
          >
            {order.order_no} · {formatDateTime(order.created_at)}
          </Typography>
          <Typography
            as="span"
            variant="subtitle"
            className="mt-1 block transition-colors group-hover:text-gold-accent"
          >
            {first ? (first.variant_name ?? first.product_name) : "Pesanan"}
            {others > 0 && ` dan ${others} lainnya`}
          </Typography>
          <Typography
            as="span"
            variant="label"
            className={cn("mt-2 block", TONE[statusTone(order.status)])}
          >
            {status.label}
          </Typography>
        </span>
        <span className="flex shrink-0 items-center gap-3">
          <Typography as="span" variant="price">
            {formatRupiah(order.total)}
          </Typography>
          <ArrowRightIcon
            aria-hidden
            className="size-4 text-muted-foreground transition-colors group-hover:text-gold-accent"
            strokeWidth={1.5}
          />
        </span>
      </Link>
    </li>
  );
}
