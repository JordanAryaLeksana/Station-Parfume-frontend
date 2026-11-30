import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import type { Cart } from "@/features/cart/types";
import { formatRupiah } from "@/lib/format";

type CheckoutSummaryProps = {
  cart: Cart;
  shippingText: string;
  pending?: boolean;
  errorMessage?: string | null;
};

export default function CheckoutSummary({
  cart,
  shippingText,
  pending = false,
  errorMessage,
}: CheckoutSummaryProps) {
  return (
    <aside
      aria-labelledby="checkout-ringkasan"
      className="border border-border bg-card p-6 min-[980px]:sticky min-[980px]:top-28"
    >
      <Typography as="h2" id="checkout-ringkasan" variant="label">
        Pesananmu
      </Typography>

      <ul className="mt-4 border-t border-border">
        {cart.items.map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-4 border-b border-border py-3"
          >
            <span className="min-w-0">
              <Typography
                as="span"
                variant="caption"
                className="block font-semibold"
              >
                {item.variant_name}
              </Typography>
              <Typography
                as="span"
                variant="caption"
                className="block text-muted-foreground tabular-nums"
              >
                {item.quantity} × {formatRupiah(item.unit_price)}
              </Typography>
            </span>
            <Typography as="span" variant="price" className="shrink-0">
              {formatRupiah(item.subtotal)}
            </Typography>
          </li>
        ))}
      </ul>

      <dl className="mt-4 flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <Typography as="dt" variant="caption">
            Subtotal ({cart.total_quantity} barang)
          </Typography>
          <Typography as="dd" variant="caption" className="tabular-nums">
            {formatRupiah(cart.total_price)}
          </Typography>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <Typography as="dt" variant="caption">
            Ongkir
          </Typography>
          <Typography as="dd" variant="caption" className="text-right">
            {shippingText}
          </Typography>
        </div>
      </dl>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-border pt-4">
        <Typography as="span" variant="label">
          Bayar sekarang
        </Typography>
        <Typography as="span" variant="price">
          {formatRupiah(cart.total_price)}
        </Typography>
      </div>

      <Button
        type="submit"
        size="atelier"
        className="mt-6 w-full"
        disabled={pending}
      >
        {pending ? "Memproses…" : "Bayar sekarang"}
      </Button>
      <Typography variant="caption" className="mt-3 text-muted-foreground">
        Setelah ini kamu dibawa ke halaman pembayaran DOKU.
      </Typography>

      {errorMessage && (
        <Typography
          role="alert"
          variant="caption"
          className="mt-3 text-destructive"
        >
          {errorMessage}
        </Typography>
      )}
    </aside>
  );
}
