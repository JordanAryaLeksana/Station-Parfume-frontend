"use client";

import type * as React from "react";
import { useState } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { formatDateTime, formatRupiah } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

import {
  courierInfo,
  DELIVERY_METHOD_LABEL,
  SHIPPING_PAYMENT_LABEL,
} from "../couriers";
import { orderQuestionMessage } from "../messages";
import { buyerStatus, paymentMethodLabel, statusTone } from "../status";
import type { Order } from "../types";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

const PANEL_TONE = {
  attention: "border-gold-accent",
  problem: "border-destructive",
  quiet: "border-border",
  normal: "border-border",
} as const;

type OrderDetailProps = {
  order: Order;
  paying?: boolean;
  payError?: string | null;
  onPay?: () => void;
  cancelling?: boolean;
  cancelError?: string | null;
  onCancel?: () => void;
};

export default function OrderDetail({
  order,
  paying = false,
  payError,
  onPay,
  cancelling = false,
  cancelError,
  onCancel,
}: OrderDetailProps) {
  const status = buyerStatus(order.status, order.delivery_method);
  const unpaid = order.status === "PENDING_PAYMENT";

  return (
    <div className="mt-8 grid gap-12 min-[980px]:grid-cols-[1fr_22rem] min-[980px]:items-start">
      <div className="flex min-w-0 flex-col gap-10">
        <Typography variant="caption" className="text-muted-foreground">
          No. pesanan{" "}
          <span className="font-semibold text-foreground tabular-nums">
            {order.order_no}
          </span>{" "}
          · dibuat {formatDateTime(order.created_at)}
        </Typography>

        <section
          aria-labelledby="pesanan-status"
          className={cn(
            "-mt-4 border bg-card p-6",
            PANEL_TONE[statusTone(order.status)],
          )}
        >
          <Typography as="h2" id="pesanan-status" variant="title">
            {status.label}
          </Typography>
          <Typography variant="body" className="mt-2 text-muted-foreground">
            {status.description}
          </Typography>
          {unpaid && order.expires_at && (
            <Typography variant="caption" className="mt-3 font-semibold">
              Bayar sebelum {formatDateTime(order.expires_at)}.
            </Typography>
          )}
          {order.status === "CANCELLED" && order.cancel_reason && (
            <Typography variant="caption" className="mt-3">
              Alasan: {order.cancel_reason}
            </Typography>
          )}
          {order.status === "REFUNDED" && order.refund_amount != null && (
            <Typography variant="caption" className="mt-3 font-semibold">
              Dana yang dikembalikan: {formatRupiah(order.refund_amount)}
            </Typography>
          )}
          {unpaid && (
            <PaymentActions
              paying={paying}
              payError={payError}
              onPay={onPay}
              cancelling={cancelling}
              cancelError={cancelError}
              onCancel={onCancel}
            />
          )}
        </section>

        <DeliverySection order={order} />
        <TimelineSection order={order} />
      </div>

      <OrderItemsSummary order={order} />
    </div>
  );
}

function PaymentActions({
  paying,
  payError,
  onPay,
  cancelling,
  cancelError,
  onCancel,
}: Omit<OrderDetailProps, "order">) {
  const [confirming, setConfirming] = useState(false);
  const busy = paying || cancelling;

  return (
    <div className="mt-6">
      {confirming ? (
        <div
          role="group"
          aria-labelledby="pesanan-batal-tanya"
          className="flex flex-col gap-3"
        >
          <Typography id="pesanan-batal-tanya" variant="body">
            Batalkan pesanan ini? Pesanan yang sudah dibatalkan tidak bisa
            dibayar lagi.
          </Typography>
          <div className="flex flex-col gap-3 min-[560px]:flex-row">
            <Button
              type="button"
              variant="line"
              size="atelier"
              disabled={busy}
              onClick={onCancel}
            >
              {cancelling ? "Membatalkan…" : "Ya, batalkan"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="atelier"
              disabled={cancelling}
              onClick={() => setConfirming(false)}
            >
              Tidak jadi
            </Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 min-[560px]:flex-row">
          <Button type="button" size="atelier" disabled={busy} onClick={onPay}>
            {paying ? "Membuka pembayaran…" : "Bayar sekarang"}
          </Button>
          <Button
            type="button"
            variant="line"
            size="atelier"
            disabled={busy}
            onClick={() => setConfirming(true)}
          >
            Batalkan pesanan
          </Button>
        </div>
      )}
      {payError && (
        <Typography
          role="alert"
          variant="caption"
          className="mt-3 text-destructive"
        >
          {payError}
        </Typography>
      )}
      {cancelError && (
        <Typography
          role="alert"
          variant="caption"
          className="mt-3 text-destructive"
        >
          {cancelError}
        </Typography>
      )}
    </div>
  );
}

function DeliverySection({ order }: { order: Order }) {
  const courier = order.courier ? courierInfo(order.courier) : null;
  const address = [
    order.shipping_address,
    order.shipping_district,
    order.shipping_city,
    order.shipping_province,
    order.shipping_postal,
  ]
    .filter(Boolean)
    .join(", ");

  return (
    <section
      aria-labelledby="pesanan-kirim"
      className="border-t border-border pt-6"
    >
      <Typography as="h2" id="pesanan-kirim" variant="label">
        Pengiriman
      </Typography>
      <dl className="mt-5 grid gap-x-6 gap-y-4 min-[560px]:grid-cols-[9rem_1fr]">
        <Row term="Cara terima">
          {DELIVERY_METHOD_LABEL[order.delivery_method]}
        </Row>
        {order.delivery_method === "pickup" && (
          <Row term="Ambil di">
            Alamat toko dan jam ambil dikirim lewat WhatsApp.
          </Row>
        )}
        {courier && <Row term="Kurir">{courier.name}</Row>}
        {order.shipping_payment && (
          <Row term="Ongkir">
            {SHIPPING_PAYMENT_LABEL[order.shipping_payment]}
          </Row>
        )}
        {order.delivery_method === "courier" && (
          <Row term="Nomor resi">
            {order.tracking_number ? (
              <TrackingNumber
                value={order.tracking_number}
                courierName={courier?.name ?? ""}
                trackUrl={courier?.trackUrl}
              />
            ) : order.courier === "kurir_toko" ? (
              "Diantar langsung oleh toko, tanpa resi."
            ) : (
              "Muncul di sini setelah paket dikirim."
            )}
          </Row>
        )}
        <Row term="Penerima">
          {order.recipient_name} · {order.recipient_phone}
        </Row>
        {address && <Row term="Alamat">{address}</Row>}
        {order.buyer_note && <Row term="Catatan">{order.buyer_note}</Row>}
      </dl>
    </section>
  );
}

function Row({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <>
      <Typography as="dt" variant="caption" className="text-muted-foreground">
        {term}
      </Typography>
      <Typography as="dd" variant="body" className="-mt-3 min-[560px]:mt-0">
        {children}
      </Typography>
    </>
  );
}

function TrackingNumber({
  value,
  courierName,
  trackUrl,
}: {
  value: string;
  courierName: string;
  trackUrl?: string;
}) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setFailed(false);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setFailed(true);
    }
  }

  return (
    <span className="flex flex-col gap-2">
      <span className="flex flex-wrap items-center gap-3">
        <span className="font-semibold tracking-wide tabular-nums">
          {value}
        </span>
        <Button
          type="button"
          variant="line"
          size="sm"
          onClick={copy}
          aria-label={`Salin nomor resi ${value}`}
        >
          {copied ? (
            <CheckIcon aria-hidden data-icon="inline-start" />
          ) : (
            <CopyIcon aria-hidden data-icon="inline-start" />
          )}
          {copied ? "Tersalin" : "Salin"}
        </Button>
      </span>
      {failed && (
        <Typography as="span" variant="caption" className="text-destructive">
          Tidak bisa menyalin otomatis. Pilih nomornya lalu salin manual.
        </Typography>
      )}
      {trackUrl && (
        <Typography as="span" variant="caption">
          <a
            href={trackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK}
          >
            Lacak di situs {courierName}
          </a>{" "}
          <span className="text-muted-foreground">
            (tempel nomor resinya di sana)
          </span>
        </Typography>
      )}
    </span>
  );
}

function TimelineSection({ order }: { order: Order }) {
  const pickup = order.delivery_method === "pickup";
  const moments: [string, string | undefined][] = [
    ["Dipesan", order.created_at],
    ["Dibayar", order.paid_at],
    [pickup ? "Siap diambil" : "Dikemas", order.processed_at],
    ["Dikirim", order.shipped_at],
    ["Kembali ke toko", order.returned_at],
    [pickup ? "Sudah diambil" : "Selesai", order.completed_at],
    [
      order.status === "EXPIRED" ? "Kedaluwarsa" : "Dibatalkan",
      order.cancelled_at,
    ],
    ["Dana dikembalikan", order.refunded_at],
  ];
  const steps = moments
    .filter((step): step is [string, string] => Boolean(step[1]))
    .sort((a, b) => Date.parse(a[1]) - Date.parse(b[1]));

  return (
    <section
      aria-labelledby="pesanan-riwayat"
      className="border-t border-border pt-6"
    >
      <Typography as="h2" id="pesanan-riwayat" variant="label">
        Riwayat
      </Typography>
      <ol className="mt-5 flex flex-col gap-3">
        {steps.map(([label, at]) => (
          <li key={label} className="flex items-baseline justify-between gap-4">
            <Typography as="span" variant="body">
              {label}
            </Typography>
            <Typography
              as="span"
              variant="caption"
              className="text-muted-foreground tabular-nums"
            >
              {formatDateTime(at)}
            </Typography>
          </li>
        ))}
      </ol>
    </section>
  );
}

function shippingCostText(order: Order): string {
  if (order.delivery_method === "pickup") {
    return "Gratis, ambil di toko";
  }

  switch (order.shipping_payment) {
    case "cod":
      return "Dibayar ke kurir saat tiba";
    case "paid":
      return "Sudah dibayar lewat WhatsApp";
    default:
      return "Gratis";
  }
}

function OrderItemsSummary({ order }: { order: Order }) {
  const items = order.items ?? [];
  const payment = order.payments?.find(
    (candidate) =>
      candidate.status === "PAID" || candidate.status === "REFUNDED",
  );
  const method = payment
    ? paymentMethodLabel(payment.payment_method, payment.payment_channel)
    : null;
  const askHref = whatsappUrl(orderQuestionMessage(order));

  return (
    <aside
      aria-labelledby="pesanan-isi"
      className="border border-border bg-card p-6 min-[980px]:sticky min-[980px]:top-28"
    >
      <Typography as="h2" id="pesanan-isi" variant="label">
        Isi pesanan
      </Typography>
      <ul className="mt-4 border-t border-border">
        {items.map((item) => (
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
                {item.variant_name ?? item.product_name}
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
            Subtotal ({order.total_quantity} barang)
          </Typography>
          <Typography as="dd" variant="caption" className="tabular-nums">
            {formatRupiah(order.subtotal)}
          </Typography>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <Typography as="dt" variant="caption">
            Ongkir
          </Typography>
          <Typography as="dd" variant="caption" className="text-right">
            {shippingCostText(order)}
          </Typography>
        </div>
      </dl>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-border pt-4">
        <Typography as="span" variant="label">
          Total
        </Typography>
        <Typography as="span" variant="price">
          {formatRupiah(order.total)}
        </Typography>
      </div>
      {payment?.paid_at && (
        <Typography variant="caption" className="mt-3 text-muted-foreground">
          Dibayar{method ? ` dengan ${method}` : ""},{" "}
          {formatDateTime(payment.paid_at)}.
        </Typography>
      )}
      {askHref && (
        <Typography variant="caption" className="mt-5">
          <a
            href={askHref}
            target="_blank"
            rel="noopener noreferrer"
            className={LINK}
          >
            Tanya soal pesanan ini lewat WhatsApp
          </a>
        </Typography>
      )}
    </aside>
  );
}
