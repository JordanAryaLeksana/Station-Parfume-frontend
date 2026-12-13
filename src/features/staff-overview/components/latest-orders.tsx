import Link from "next/link";

import Typography from "@/components/shared/typography";
import StaffOrderCard from "@/features/staff-orders/components/staff-order-card";
import type { StaffOrder } from "@/features/staff-orders/types";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

type LatestOrdersProps = {
  orders?: StaffOrder[] | null;
  failed?: boolean;
  onRetry?: () => void;
  className?: string;
};

export default function LatestOrders({
  orders = null,
  failed = false,
  onRetry,
  className,
}: LatestOrdersProps) {
  return (
    <section aria-labelledby="pesanan-terbaru" className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <Typography
          as="h2"
          id="pesanan-terbaru"
          variant="body"
          className="font-semibold"
        >
          Pesanan terbaru
        </Typography>
        <Typography variant="caption">
          <Link href="/admin/pesanan?tab=semua" className={LINK}>
            Semua pesanan
          </Link>
        </Typography>
      </div>

      {orders === null ? (
        failed ? (
          <Typography variant="body" className="mt-3 text-muted-foreground">
            Pesanan gagal dimuat.{" "}
            {onRetry && (
              <button type="button" onClick={onRetry} className={LINK}>
                Coba lagi
              </button>
            )}
          </Typography>
        ) : (
          <ul aria-hidden className="mt-3 border-t border-border">
            {[0, 1, 2].map((row) => (
              <li key={row} className="border-b border-border py-4">
                <span className="block h-3 w-40 bg-muted motion-safe:animate-pulse" />
                <span className="mt-3 block h-4 w-56 bg-muted motion-safe:animate-pulse" />
                <span className="mt-2 block h-3 w-72 max-w-full bg-muted motion-safe:animate-pulse" />
              </li>
            ))}
          </ul>
        )
      ) : orders.length === 0 ? (
        <Typography variant="body" className="mt-3 text-muted-foreground">
          Belum ada pesanan. Pesanan baru muncul di sini begitu pembeli memesan.
        </Typography>
      ) : (
        <ul className="mt-3 border-t border-border">
          {orders.map((order) => (
            <StaffOrderCard key={order.id} order={order} />
          ))}
        </ul>
      )}
    </section>
  );
}
