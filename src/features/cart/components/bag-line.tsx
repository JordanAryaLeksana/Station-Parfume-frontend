"use client";

import Image from "next/image";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import {
  cartErrorMessage,
  useRemoveCartItem,
  useUpdateCartItem,
} from "@/features/cart/api";
import type { CartItem } from "@/features/cart/types";
import {
  MAX_QUANTITY,
  QuantityStepper,
} from "@/features/catalog/components/purchase-parts";
import { getProductPhotos } from "@/features/catalog/product-photos";
import { formatRupiah } from "@/lib/format";

export default function BagLine({ item }: { item: CartItem }) {
  const update = useUpdateCartItem();
  const remove = useRemoveCartItem();
  const busy = update.isPending || remove.isPending;
  const error = update.error ?? remove.error;
  const photo = getProductPhotos(
    item.product_slug,
    item.grade ? "perfume" : undefined,
  )?.scene;
  const max = Math.min(MAX_QUANTITY, item.stock ?? MAX_QUANTITY);

  function changeQuantity(quantity: number) {
    update.mutate({ itemId: item.id, quantity });
  }

  return (
    <li className="flex gap-4 border-b border-border py-6">
      <div className="relative size-20 shrink-0 overflow-hidden bg-muted">
        {photo && (
          <Image
            src={photo}
            alt=""
            fill
            sizes="80px"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Link
          href={`/produk/${item.product_slug}`}
          className="hover:text-gold-accent"
        >
          <Typography as="span" variant="subtitle">
            {item.product_name}
          </Typography>
        </Link>
        <Typography variant="caption" className="text-muted-foreground">
          {item.variant_name} · {formatRupiah(item.unit_price)}
        </Typography>
        {!item.available && (
          <Typography variant="caption" className="text-destructive">
            Sedang tidak tersedia, jadi tidak ikut dihitung.
          </Typography>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-4">
          <QuantityStepper
            quantity={item.quantity}
            max={max}
            disabled={busy}
            onDecrease={() => changeQuantity(item.quantity - 1)}
            onIncrease={() => changeQuantity(item.quantity + 1)}
          />
          <button
            type="button"
            onClick={() => remove.mutate(item.id)}
            disabled={busy}
            aria-label={`Hapus ${item.product_name} dari tas`}
            className="text-sm underline underline-offset-4 hover:text-gold-accent disabled:opacity-50"
          >
            Hapus
          </button>
        </div>

        {error && (
          <p role="alert" className="mt-2 text-sm text-destructive">
            {cartErrorMessage(error, "Gagal mengubah tas. Coba lagi.")}
          </p>
        )}
      </div>

      <Typography as="span" variant="price" className="shrink-0">
        {formatRupiah(item.subtotal)}
      </Typography>
    </li>
  );
}
