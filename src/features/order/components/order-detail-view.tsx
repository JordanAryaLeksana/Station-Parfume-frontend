"use client";

import type * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  orderErrorMessage,
  useCancelOrder,
  useOrder,
  usePayOrder,
} from "../api";
import type { PaymentSession } from "../types";
import OrderDetail from "./order-detail";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

type OrderDetailViewProps = {
  orderNo: string;
  autoPay?: boolean;
};

export default function OrderDetailView({
  orderNo,
  autoPay = false,
}: OrderDetailViewProps) {
  const session = useSession();
  const order = useOrder(orderNo);
  const pay = usePayOrder();
  const cancel = useCancelOrder();
  const [redirecting, setRedirecting] = useState(false);
  const [noPaymentPage, setNoPaymentPage] = useState(false);
  const autoPayStarted = useRef(false);
  const { mutate: payMutate } = pay;

  const openPaymentPage = useCallback((payment: PaymentSession) => {
    if (!payment.checkout_url) {
      setNoPaymentPage(true);
      return;
    }
    setRedirecting(true);
    window.location.assign(payment.checkout_url);
  }, []);

  const current = order.data;

  useEffect(() => {
    if (!autoPay || autoPayStarted.current || !current) {
      return;
    }
    autoPayStarted.current = true;
    window.history.replaceState(null, "", window.location.pathname);

    if (current.status === "PENDING_PAYMENT") {
      payMutate(current.id, { onSuccess: openPaymentPage });
    }
  }, [autoPay, current, payMutate, openPaymentPage]);

  if (session.isPending) {
    return <ViewMessage>Memuat pesanan…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu untuk melihat pesanan ini.{" "}
        <Link
          href={`/login?next=${encodeURIComponent(`/pesanan/${orderNo}`)}`}
          className={LINK}
        >
          Masuk
        </Link>
      </ViewMessage>
    );
  }
  if (order.isError) {
    return getHttpErrorDetails(order.error).status === 404 ? (
      <ViewMessage>
        Pesanan ini tidak ditemukan di akunmu.{" "}
        <Link href="/pesanan" className={LINK}>
          Lihat semua pesanan
        </Link>
      </ViewMessage>
    ) : (
      <ViewMessage>
        Pesanan gagal dimuat.{" "}
        <button type="button" onClick={() => order.refetch()} className={LINK}>
          Coba lagi
        </button>
      </ViewMessage>
    );
  }
  if (!current) {
    return <ViewMessage>Memuat pesanan…</ViewMessage>;
  }

  const payError = noPaymentPage
    ? "Halaman pembayaran belum siap. Coba lagi sebentar lagi."
    : pay.isError
      ? orderErrorMessage(
          pay.error,
          "Halaman pembayaran gagal dibuka. Coba lagi.",
        )
      : null;

  return (
    <OrderDetail
      order={current}
      paying={pay.isPending || redirecting}
      payError={payError}
      onPay={() => {
        setNoPaymentPage(false);
        payMutate(current.id, { onSuccess: openPaymentPage });
      }}
      cancelling={cancel.isPending}
      cancelError={
        cancel.isError
          ? orderErrorMessage(
              cancel.error,
              "Pesanan gagal dibatalkan. Coba lagi.",
            )
          : null
      }
      onCancel={() => cancel.mutate({ orderId: current.id })}
    />
  );
}

function ViewMessage({ children }: { children: React.ReactNode }) {
  return (
    <Typography role="status" className="mt-8 text-muted-foreground">
      {children}
    </Typography>
  );
}
