"use client";

import type * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";
import { useCart } from "@/features/cart/api";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  orderErrorMessage,
  useCreateOrder,
  useShippingOptions,
  type CheckoutInput,
} from "../api";
import CheckoutForm from "./checkout-form";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export default function CheckoutView() {
  const router = useRouter();
  const session = useSession();
  const cart = useCart();
  const shipping = useShippingOptions();
  const createOrder = useCreateOrder();
  const [placedOrder, setPlacedOrder] = useState<string | null>(null);

  if (placedOrder) {
    return (
      <ViewMessage>
        Pesanan {placedOrder} sudah dibuat. Membuka pembayaran…
      </ViewMessage>
    );
  }
  if (session.isPending) {
    return <ViewMessage>Memuat…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu untuk checkout.{" "}
        <Link href="/login?next=/checkout" className={LINK}>
          Masuk
        </Link>
      </ViewMessage>
    );
  }
  if (cart.isError || shipping.isError) {
    return (
      <ViewMessage>
        Data checkout gagal dimuat.{" "}
        <button
          type="button"
          onClick={() => {
            void cart.refetch();
            void shipping.refetch();
          }}
          className={LINK}
        >
          Coba lagi
        </button>
      </ViewMessage>
    );
  }
  if (cart.isPending || shipping.isPending) {
    return <ViewMessage>Memuat…</ViewMessage>;
  }
  if (cart.data.items.length === 0) {
    return (
      <ViewMessage>
        Tas kamu masih kosong.{" "}
        <Link href="/koleksi" className={LINK}>
          Lihat koleksi
        </Link>
      </ViewMessage>
    );
  }
  if (cart.data.items.some((item) => !item.available)) {
    return (
      <ViewMessage>
        Ada barang di tas yang sedang tidak tersedia. Hapus dulu, lalu kembali
        ke sini.{" "}
        <Link href="/tas" className={LINK}>
          Buka tas
        </Link>
      </ViewMessage>
    );
  }

  const placeOrder = (input: CheckoutInput) => {
    createOrder.mutate(input, {
      onSuccess: (order) => {
        setPlacedOrder(order.order_no);
        router.replace(`/pesanan/${order.order_no}?bayar=1`);
      },
      onError: (error) => {
        const { status } = getHttpErrorDetails(error);

        if (status === 400 || status === 409) {
          void cart.refetch();
        }
      },
    });
  };

  return (
    <CheckoutForm
      cart={cart.data}
      shipping={shipping.data}
      initialValues={{ recipientName: session.data.user.name }}
      pending={createOrder.isPending}
      errorMessage={
        createOrder.isError ? checkoutErrorMessage(createOrder.error) : null
      }
      onSubmit={placeOrder}
    />
  );
}

function checkoutErrorMessage(error: Error): string {
  if (getHttpErrorDetails(error).status === 409) {
    return "Total pesananmu berubah. Periksa lagi ringkasannya, lalu tekan Bayar sekarang.";
  }

  return orderErrorMessage(error, "Pesanan gagal dibuat. Coba lagi.");
}

function ViewMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography role="status" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
