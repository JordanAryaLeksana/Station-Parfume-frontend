"use client";
import { useCart } from "@/features/cart/api";

export default function BagCount() {
  const cart = useCart();
  const count = cart.data?.total_quantity ?? 0;

  if (count === 0) {
    return null;
  }

  return (
    <span
      aria-hidden
      className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] leading-none font-semibold text-ink tabular-nums"
    >
      {count > 99 ? "99+" : count}
    </span>
  );
}
