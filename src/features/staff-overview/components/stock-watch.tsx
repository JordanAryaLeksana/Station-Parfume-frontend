import Link from "next/link";
import { cn } from "cn";

import Typography from "@/components/shared/typography";

import { LOW_STOCK, type WatchedGoods, type WatchedItem } from "../watch";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const SHOWN = 6;

type StockWatchProps = {
  goods?: WatchedGoods[] | null;
  perfumes?: WatchedItem[] | null;
  failed?: boolean;
  onRetry?: () => void;
  className?: string;
};

export default function StockWatch({
  goods = null,
  perfumes = null,
  failed = false,
  onRetry,
  className,
}: StockWatchProps) {
  return (
    <section aria-labelledby="stok-menipis" className={className}>
      <Typography
        as="h2"
        id="stok-menipis"
        variant="body"
        className="font-semibold"
      >
        Stok menipis atau habis
      </Typography>

      {goods === null || perfumes === null ? (
        failed ? (
          <Typography variant="body" className="mt-3 text-muted-foreground">
            Stok gagal dimuat.{" "}
            {onRetry && (
              <button type="button" onClick={onRetry} className={LINK}>
                Coba lagi
              </button>
            )}
          </Typography>
        ) : (
          <ul aria-hidden className="mt-4 border-t border-border">
            {[0, 1, 2].map((row) => (
              <li
                key={row}
                className="flex justify-between gap-4 border-b border-border py-4"
              >
                <span className="h-3.5 w-40 bg-muted motion-safe:animate-pulse" />
                <span className="h-3.5 w-12 bg-muted motion-safe:animate-pulse" />
              </li>
            ))}
          </ul>
        )
      ) : goods.length === 0 && perfumes.length === 0 ? (
        <Typography variant="body" className="mt-3 text-muted-foreground">
          Semua aman. Barang jadi yang stoknya tinggal {LOW_STOCK} atau kurang,
          dan parfum yang bibitnya habis, akan muncul di sini.
        </Typography>
      ) : (
        <>
          {goods.length > 0 && (
            <WatchGroup
              title="Barang jadi"
              rows={goods.map((item) => ({
                id: item.id,
                name: item.name,
                status: item.stock === 0 ? "Habis" : `Sisa ${item.stock}`,
                out: item.stock === 0,
              }))}
              href="/admin/stok"
              action="Catat stok"
            />
          )}
          {perfumes.length > 0 && (
            <WatchGroup
              title="Parfum"
              rows={perfumes.map((item) => ({
                id: item.id,
                name: item.name,
                href: item.href,
                status: "Bibit habis",
                out: true,
              }))}
              href="/admin/produk"
              action="Atur bibit"
            />
          )}
        </>
      )}
    </section>
  );
}

type WatchRow = {
  id: number;
  name: string;
  href?: string;
  status: string;
  out: boolean;
};

function WatchGroup({
  title,
  rows,
  href,
  action,
}: {
  title: string;
  rows: WatchRow[];
  href: string;
  action: string;
}) {
  const rest = rows.length - SHOWN;

  return (
    <div className="mt-5">
      <Typography as="h3" variant="label" className="text-muted-foreground">
        {title}
      </Typography>
      <ul className="mt-2 border-t border-border">
        {rows.slice(0, SHOWN).map((row) => (
          <li
            key={row.id}
            className="flex items-baseline justify-between gap-4 border-b border-border py-3"
          >
            <Typography as="span" variant="body" className="min-w-0">
              {row.href ? (
                <Link
                  href={row.href}
                  className="underline-offset-4 hover:text-gold-accent hover:underline"
                >
                  {row.name}
                </Link>
              ) : (
                row.name
              )}
            </Typography>
            <Typography
              as="span"
              variant={row.out ? "label" : "caption"}
              className={cn(
                "shrink-0",
                row.out ? "text-gold-accent" : "font-semibold tabular-nums",
              )}
            >
              {row.status}
            </Typography>
          </li>
        ))}
      </ul>
      <Typography
        variant="caption"
        className="mt-3 flex flex-wrap items-baseline justify-between gap-3 text-muted-foreground"
      >
        <span>{rest > 0 ? `Dan ${rest} lainnya.` : null}</span>
        <Link href={href} className={cn(LINK, "text-foreground")}>
          {action}
        </Link>
      </Typography>
    </div>
  );
}
