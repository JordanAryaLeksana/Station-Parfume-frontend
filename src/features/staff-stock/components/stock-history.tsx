import Typography from "@/components/shared/typography";
import { formatDateTime } from "@/lib/format";

import { MOVEMENTS_SHOWN } from "../api";
import { formatDelta, movementLabel } from "../labels";
import type { StockMovement } from "../types";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

type StockHistoryProps = {
  movements?: StockMovement[];
  failed?: boolean;
  onRetry?: () => void;
  currentUserId?: string | null;
};

export default function StockHistory({
  movements,
  failed = false,
  onRetry,
  currentUserId,
}: StockHistoryProps) {
  return (
    <section aria-labelledby="stok-riwayat">
      <Typography as="h3" id="stok-riwayat" variant="label">
        Riwayat
      </Typography>
      {!movements ? (
        failed ? (
          <Typography variant="caption" className="mt-3 text-muted-foreground">
            Riwayat gagal dimuat.{" "}
            <button type="button" onClick={onRetry} className={LINK}>
              Coba lagi
            </button>
          </Typography>
        ) : (
          <Typography
            role="status"
            variant="caption"
            className="mt-3 text-muted-foreground"
          >
            Memuat riwayat…
          </Typography>
        )
      ) : movements.length === 0 ? (
        <Typography variant="caption" className="mt-3 text-muted-foreground">
          Belum ada perubahan stok yang tercatat untuk barang ini.
        </Typography>
      ) : (
        <>
          <ol className="mt-3 border-t border-border">
            {movements.map((movement) => (
              <li
                key={movement.id}
                className="grid gap-1 border-b border-border py-3 last:border-b-0 min-[560px]:grid-cols-[10rem_1fr] min-[560px]:gap-4"
              >
                <Typography
                  as="span"
                  variant="caption"
                  className="text-muted-foreground tabular-nums"
                >
                  {formatDateTime(movement.created_at)}
                </Typography>
                <span>
                  <span className="flex items-baseline justify-between gap-4">
                    <Typography as="span" variant="body">
                      {movementLabel(movement)}
                    </Typography>
                    <Typography as="span" variant="price" className="shrink-0">
                      {formatDelta(movement.delta)}
                    </Typography>
                  </span>
                  <Typography
                    as="span"
                    variant="caption"
                    className="block text-muted-foreground tabular-nums"
                  >
                    Stok jadi {movement.stock_after}
                    {movement.user_id != null &&
                      (String(movement.user_id) === currentUserId
                        ? " · oleh kamu"
                        : " · oleh staf lain")}
                    {movement.note && ` · “${movement.note}”`}
                  </Typography>
                </span>
              </li>
            ))}
          </ol>
          {movements.length >= MOVEMENTS_SHOWN && (
            <Typography
              variant="caption"
              className="mt-3 text-muted-foreground"
            >
              Menampilkan {MOVEMENTS_SHOWN} perubahan terakhir.
            </Typography>
          )}
        </>
      )}
    </section>
  );
}
