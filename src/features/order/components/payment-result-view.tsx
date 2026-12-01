"use client";

import type * as React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { useSession } from "@/features/auth/api";
import { getHttpErrorDetails } from "@/lib/axios";

import {
  orderErrorMessage,
  useCheckPayment,
  useOrder,
  usePayOrder,
} from "../api";
import type { PaymentSession } from "../types";
import PaymentResult from "./payment-result";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const POLL_EVERY_MS = 3_000;
const POLL_FOR_MS = 120_000;

export default function PaymentResultView({ orderNo }: { orderNo: string }) {
  const session = useSession();
  const check = useCheckPayment();
  const pay = usePayOrder();
  const [round, setRound] = useState(0);
  const [gaveUp, setGaveUp] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [noPaymentPage, setNoPaymentPage] = useState(false);
  const firstCheck = useRef(false);
  const { mutate: checkMutate } = check;
  const { mutate: payMutate } = pay;

  const order = useOrder(orderNo, {
    queryConfig: {
      refetchInterval: (query) =>
        query.state.data?.status === "PENDING_PAYMENT" && !gaveUp
          ? POLL_EVERY_MS
          : false,
    },
  });

  useEffect(() => {
    if (!orderNo || !session.data || firstCheck.current) {
      return;
    }
    firstCheck.current = true;
    checkMutate(orderNo);
  }, [orderNo, session.data, checkMutate]);

  useEffect(() => {
    const timer = window.setTimeout(() => setGaveUp(true), POLL_FOR_MS);

    return () => window.clearTimeout(timer);
  }, [round]);

  const openPaymentPage = useCallback((payment: PaymentSession) => {
    if (!payment.checkout_url) {
      setNoPaymentPage(true);
      return;
    }
    setRedirecting(true);
    window.location.assign(payment.checkout_url);
  }, []);

  if (!orderNo) {
    return (
      <ViewMessage>
        Nomor pesanan tidak ada di alamat halaman ini.{" "}
        <Link href="/pesanan" className={LINK}>
          Lihat pesanan saya
        </Link>
      </ViewMessage>
    );
  }
  if (session.isPending) {
    return <ViewMessage>Memeriksa pembayaran…</ViewMessage>;
  }
  if (!session.data) {
    return (
      <ViewMessage>
        Masuk dulu untuk melihat pembayaranmu.{" "}
        <Link
          href={`/login?next=${encodeURIComponent(`/pembayaran?order=${orderNo}`)}`}
          className={LINK}
        >
          Masuk
        </Link>
      </ViewMessage>
    );
  }
  if (order.isError && !order.data) {
    return getHttpErrorDetails(order.error).status === 404 ? (
      <ViewMessage>
        Pesanan ini tidak ditemukan di akunmu.{" "}
        <Link href="/pesanan" className={LINK}>
          Lihat pesanan saya
        </Link>
      </ViewMessage>
    ) : (
      <ViewMessage>
        Status pembayaran gagal dimuat.{" "}
        <button type="button" onClick={() => order.refetch()} className={LINK}>
          Coba lagi
        </button>
      </ViewMessage>
    );
  }
  if (!order.data) {
    return <ViewMessage>Memeriksa pembayaran…</ViewMessage>;
  }

  const current = order.data;
  const errorMessage = noPaymentPage
    ? "Halaman pembayaran belum siap. Coba lagi sebentar lagi."
    : pay.isError
      ? orderErrorMessage(
          pay.error,
          "Halaman pembayaran gagal dibuka. Coba lagi.",
        )
      : check.isError && current.status === "PENDING_PAYMENT"
        ? orderErrorMessage(
            check.error,
            "Pembayaran belum bisa diperiksa ke DOKU. Status tetap diperbarui dari toko.",
          )
        : null;

  return (
    <PaymentResult
      order={current}
      waiting={!gaveUp}
      checking={check.isPending}
      onCheckAgain={() => {
        setGaveUp(false);
        setRound((value) => value + 1);
        checkMutate(orderNo);
      }}
      paying={pay.isPending || redirecting}
      onPayAgain={() => {
        setNoPaymentPage(false);
        payMutate(current.id, { onSuccess: openPaymentPage });
      }}
      errorMessage={errorMessage}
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
