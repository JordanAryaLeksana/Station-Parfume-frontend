import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import type { OrderStatus } from "@/features/order/types";
import type { OrderCounts } from "@/features/staff-orders/types";

const STATIONS: {
  tab: string;
  status: OrderStatus;
  label: string;
  hint: string;
}[] = [
  {
    tab: "perlu-diproses",
    status: "PAID",
    label: "Perlu diproses",
    hint: "Sudah dibayar, belum dikerjakan",
  },
  {
    tab: "diproses",
    status: "PROCESSING",
    label: "Diproses",
    hint: "Dikemas atau menunggu diambil",
  },
  {
    tab: "dikirim",
    status: "SHIPPED",
    label: "Dikirim",
    hint: "Paket di jalan",
  },
  {
    tab: "selesai",
    status: "COMPLETED",
    label: "Selesai",
    hint: "Sampai atau sudah diambil",
  },
];

const LINK = "underline underline-offset-4 hover:text-gold-accent";

type OrderFlowProps = {
  counts?: OrderCounts | null;
  failed?: boolean;
  onRetry?: () => void;
  className?: string;
};

export default function OrderFlow({
  counts = null,
  failed = false,
  onRetry,
  className,
}: OrderFlowProps) {
  const returned = counts?.RETURNED ?? 0;

  return (
    <section aria-labelledby="jalur-pesanan" className={className}>
      <Typography
        as="h2"
        id="jalur-pesanan"
        variant="body"
        className="font-semibold"
      >
        Jalur pesanan
      </Typography>
      <ol className="mt-5 grid grid-cols-2 gap-y-8 min-[760px]:grid-cols-4">
        {STATIONS.map((station) => {
          const count = counts ? (counts[station.status] ?? 0) : null;
          const waiting = station.status === "PAID" && (count ?? 0) > 0;

          return (
            <li key={station.tab}>
              <Link
                href={`/admin/pesanan?tab=${station.tab}`}
                className="group block pr-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <span aria-hidden className="relative block">
                  <span className="block takar h-2" />
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 size-2.5 -translate-x-1/2",
                      count ? "bg-gold" : "border border-gold bg-background",
                    )}
                  />
                </span>
                {count === null ? (
                  failed ? (
                    <Typography
                      as="span"
                      variant="price-lg"
                      className="mt-5 block text-muted-foreground"
                    >
                      –
                    </Typography>
                  ) : (
                    <span
                      aria-hidden
                      className="mt-5 block h-9 w-14 bg-muted motion-safe:animate-pulse"
                    />
                  )
                ) : (
                  <Typography
                    as="span"
                    variant="price-lg"
                    className={cn("mt-5 block", waiting && "text-gold-accent")}
                  >
                    {count}
                  </Typography>
                )}
                <Typography
                  as="span"
                  variant="body"
                  className="mt-2 block font-semibold transition-colors group-hover:text-gold-accent"
                >
                  {station.label}
                </Typography>
                <Typography
                  as="span"
                  variant="caption"
                  className="block text-muted-foreground"
                >
                  {station.hint}
                </Typography>
              </Link>
            </li>
          );
        })}
      </ol>

      {failed && (
        <Typography variant="caption" className="mt-5 text-destructive">
          Angka pesanan gagal dimuat.{" "}
          {onRetry && (
            <button type="button" onClick={onRetry} className={LINK}>
              Coba lagi
            </button>
          )}
        </Typography>
      )}

      {returned > 0 && (
        <Link
          href="/admin/pesanan?tab=kembali"
          className="group mt-8 flex items-center gap-4 border border-destructive/50 px-4 py-3.5 transition-colors hover:border-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Typography as="span" variant="body" className="flex-1">
            <span className="font-semibold text-destructive">
              {returned} paket kembali ke toko.
            </span>{" "}
            Kirim ulang setelah ongkirnya dibayar, atau catat dana kembali.
          </Typography>
          <ArrowRightIcon
            aria-hidden
            className="ml-auto size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          />
        </Link>
      )}
    </section>
  );
}
