"use client";

import type * as React from "react";
import { cn } from "cn";

import CopyButton from "@/components/shared/copy-button";
import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import {
  courierInfo,
  DELIVERY_METHOD_LABEL,
  SHIPPING_PAYMENT_LABEL,
} from "@/features/order/couriers";
import {
  readyForPickupMessage,
  shippedMessage,
} from "@/features/order/messages";
import { paymentMethodLabel, staffStatusLabel } from "@/features/order/status";
import type { ShippingOption } from "@/features/order/types";
import { formatDateTime, formatRupiah } from "@/lib/format";
import { whatsappTo } from "@/lib/whatsapp";

import type { StaffActionInput } from "../api";
import {
  actionLabel,
  actorLabel,
  deliverySummary,
  eventLabel,
  PAYMENT_STATUS_LABEL,
  staffTone,
  TONE_TEXT,
} from "../labels";
import type { StaffAction, StaffOrder } from "../types";
import {
  CancelForm,
  NoteForm,
  RefundForm,
  ShipForm,
} from "./staff-action-forms";

const PANEL_BORDER = {
  attention: "border-gold-accent",
  problem: "border-destructive",
  quiet: "border-border",
  normal: "border-border",
} as const;

const PRIMARY_ACTIONS: StaffAction[] = ["process", "ship", "complete"];

type StaffOrderDetailProps = {
  order: StaffOrder;
  shippingOptions: ShippingOption[];
  readOnly?: boolean;
  openAction?: StaffAction | null;
  onOpenAction?: (action: StaffAction | null) => void;
  pendingAction?: StaffAction | null;
  errorMessage?: string | null;
  doneMessage?: string | null;
  onAction: (input: StaffActionInput) => void;
};

export default function StaffOrderDetail({
  order,
  shippingOptions,
  readOnly = false,
  openAction = null,
  onOpenAction,
  pendingAction = null,
  errorMessage,
  doneMessage,
  onAction,
}: StaffOrderDetailProps) {
  return (
    <div className="mt-6 grid max-w-3xl gap-10 min-[1180px]:max-w-none min-[1180px]:grid-cols-[minmax(0,1fr)_24rem] min-[1180px]:gap-x-14">
      <div className="flex min-w-0 flex-col gap-10">
        <StatusPanel order={order} />
        <Notices order={order} />
        <ActionsSection
          order={order}
          shippingOptions={shippingOptions}
          readOnly={readOnly}
          openAction={openAction}
          onOpenAction={onOpenAction}
          pendingAction={pendingAction}
          errorMessage={errorMessage}
          doneMessage={doneMessage}
          onAction={onAction}
        />
        <DeliverySection order={order} />
      </div>
      <div className="flex min-w-0 flex-col gap-10 min-[1180px]:row-span-2 min-[1180px]:self-start">
        <ItemsSection order={order} />
        <PaymentsSection order={order} />
      </div>
      <HistorySection order={order} />
    </div>
  );
}

function StatusPanel({ order }: { order: StaffOrder }) {
  const tone = staffTone(order.status);

  return (
    <section
      aria-labelledby="staf-status"
      className={cn("border bg-card p-5", PANEL_BORDER[tone])}
    >
      <Typography
        as="h2"
        id="staf-status"
        variant="label"
        className={TONE_TEXT[tone]}
      >
        {staffStatusLabel(order.status, order.delivery_method)}
      </Typography>
      <Typography variant="body" className="mt-2 font-semibold">
        {order.recipient_name} · {formatRupiah(order.total)}
      </Typography>
      <Typography variant="caption" className="mt-1">
        {deliverySummary(order)}
      </Typography>
      <Typography
        variant="caption"
        className="mt-1 text-muted-foreground tabular-nums"
      >
        Dibuat {formatDateTime(order.created_at)}
        {order.paid_at && ` · dibayar ${formatDateTime(order.paid_at)}`}
      </Typography>
    </section>
  );
}

function Notices({ order }: { order: StaffOrder }) {
  const duplicates = (order.payments ?? []).filter(
    (payment) =>
      payment.status === "FAILED" &&
      /ganda/i.test(payment.failure_reason ?? ""),
  );
  const latePaid = (order.events ?? []).some(
    (event) => event.action === "late_paid",
  );
  const notices: { tone: "problem" | "info"; title: string; body: string }[] =
    [];

  for (const payment of duplicates) {
    notices.push({
      tone: "problem",
      title: "Ada pembayaran ganda",
      body: `Pembeli membayar lagi ${formatRupiah(payment.amount)} (${payment.reference_id}${
        paymentMethodLabel(payment.payment_method, payment.payment_channel)
          ? `, ${paymentMethodLabel(payment.payment_method, payment.payment_channel)}`
          : ""
      }) setelah pesanan ini lunas atau dananya dikembalikan. Uang ini perlu dikembalikan manual ke pembeli.`,
    });
  }
  if (latePaid) {
    notices.push({
      tone: "info",
      title: "Dibayar setelah lewat batas waktu",
      body: "Pembayaran masuk setelah pesanan kedaluwarsa atau dibatalkan, lalu diterima otomatis. Pastikan barangnya masih ada sebelum dikemas.",
    });
  }
  if (order.status === "RETURNED") {
    notices.push({
      tone: "info",
      title: "Paket kembali ke toko",
      body: "Kirim ulang setelah pembeli membayar ongkirnya lewat WhatsApp, atau catat dana kembali setelah dipotong ongkir pergi-pulang.",
    });
  }
  if (order.status === "PENDING_PAYMENT" && order.expires_at) {
    notices.push({
      tone: "info",
      title: "Belum dibayar",
      body: `Pesanan batal otomatis kalau belum dibayar sampai ${formatDateTime(order.expires_at)}.`,
    });
  }

  if (notices.length === 0) {
    return null;
  }

  return (
    <div className="-mt-4 flex flex-col gap-3">
      {notices.map((notice) => (
        <div
          key={notice.title}
          role="note"
          className={cn(
            "border p-4",
            notice.tone === "problem" ? "border-destructive" : "border-border",
          )}
        >
          <Typography
            variant="body"
            className={cn(
              "font-semibold",
              notice.tone === "problem" && "text-destructive",
            )}
          >
            {notice.title}
          </Typography>
          <Typography variant="caption" className="mt-1">
            {notice.body}
          </Typography>
        </div>
      ))}
    </div>
  );
}

function ActionsSection({
  order,
  shippingOptions,
  readOnly,
  openAction,
  onOpenAction,
  pendingAction,
  errorMessage,
  doneMessage,
  onAction,
}: Omit<StaffOrderDetailProps, "readOnly" | "openAction" | "pendingAction"> & {
  readOnly: boolean;
  openAction: StaffAction | null;
  pendingAction: StaffAction | null;
}) {
  const busy = pendingAction !== null;
  const close = () => onOpenAction?.(null);
  const formProps = {
    order,
    pending: busy,
    onSubmit: onAction,
    onClose: close,
  };

  return (
    <section aria-labelledby="staf-aksi">
      <Typography as="h2" id="staf-aksi" variant="label">
        Aksi
      </Typography>
      {order.actions.length === 0 ? (
        <Typography variant="body" className="mt-3 text-muted-foreground">
          {readOnly
            ? "Akunmu hanya bisa melihat pesanan dan menghubungi pembeli."
            : "Tidak ada aksi untuk pesanan ini sekarang."}
        </Typography>
      ) : (
        <div className="mt-4 flex flex-col gap-2 min-[560px]:flex-row min-[560px]:flex-wrap">
          {order.actions.map((action) => (
            <Button
              key={action}
              type="button"
              size="atelier"
              variant={PRIMARY_ACTIONS.includes(action) ? "default" : "line"}
              aria-expanded={
                action === "process" ? undefined : openAction === action
              }
              disabled={busy}
              onClick={() =>
                action === "process"
                  ? onAction({ ref: order.order_no, action: "process" })
                  : onOpenAction?.(openAction === action ? null : action)
              }
            >
              {pendingAction === action && action === "process"
                ? "Menyimpan…"
                : actionLabel(action, order)}
            </Button>
          ))}
        </div>
      )}

      {(openAction === "ship" || openAction === "update_shipping") && (
        <ShipForm
          key={openAction}
          {...formProps}
          mode={openAction}
          options={shippingOptions}
        />
      )}
      {openAction === "return" && (
        <NoteForm
          {...formProps}
          action="return"
          title="Paket kembali ke toko"
          description="Pakai ini kalau paket tidak sampai dan kembali, misalnya pembeli menolak membayar ongkir COD."
          placeholder="Contoh: COD ditolak, pembeli tidak mau bayar ongkir"
          submitLabel="Tandai paket kembali"
        />
      )}
      {openAction === "complete" && (
        <NoteForm
          {...formProps}
          action="complete"
          title={
            order.delivery_method === "pickup"
              ? "Pesanan sudah diambil pembeli?"
              : "Paket sudah sampai di pembeli?"
          }
          description="Setelah ditandai selesai, pesanan pindah ke tab Selesai."
          placeholder="Boleh dikosongkan."
          submitLabel={
            order.delivery_method === "pickup"
              ? "Ya, sudah diambil"
              : "Ya, tandai selesai"
          }
        />
      )}
      {openAction === "to_pickup" && (
        <NoteForm
          {...formProps}
          action="to_pickup"
          title="Ubah jadi ambil di toko"
          description="Kurir, resi, dan cara bayar ongkir dikosongkan; alamatnya tetap tersimpan. Kalau pesanan sedang dikemas, statusnya langsung jadi siap diambil."
          placeholder="Contoh: pembeli minta ambil sendiri"
          submitLabel="Ya, ubah jadi ambil di toko"
        />
      )}
      {openAction === "cancel" && <CancelForm {...formProps} />}
      {openAction === "refund" && <RefundForm {...formProps} />}

      {errorMessage && (
        <Typography
          role="alert"
          variant="caption"
          className="mt-4 text-destructive"
        >
          {errorMessage}
        </Typography>
      )}
      {doneMessage && (
        <Typography role="status" variant="caption" className="mt-4">
          {doneMessage}
        </Typography>
      )}

      <ContactLinks order={order} />
    </section>
  );
}

function ContactLinks({ order }: { order: StaffOrder }) {
  const shipped =
    order.delivery_method === "courier" && order.status === "SHIPPED"
      ? whatsappTo(order.recipient_phone, shippedMessage(order))
      : null;
  const ready =
    order.delivery_method === "pickup" && order.status === "PROCESSING"
      ? whatsappTo(order.recipient_phone, readyForPickupMessage(order))
      : null;
  const chat = whatsappTo(order.recipient_phone);

  if (!shipped && !ready && !chat) {
    return null;
  }

  return (
    <div className="mt-6 flex flex-col gap-2 min-[560px]:flex-row min-[560px]:flex-wrap">
      {shipped && (
        <ExternalButton href={shipped}>Kirim resi via WA</ExternalButton>
      )}
      {ready && (
        <ExternalButton href={ready}>Kabari siap diambil via WA</ExternalButton>
      )}
      {chat && <ExternalButton href={chat}>Chat pembeli</ExternalButton>}
    </div>
  );
}

function ExternalButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Button asChild variant="line" size="atelier">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <span className="sr-only"> (WhatsApp, tab baru)</span>
      </a>
    </Button>
  );
}

function DeliverySection({ order }: { order: StaffOrder }) {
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
  const label = [order.recipient_name, order.recipient_phone, address]
    .filter(Boolean)
    .join("\n");

  return (
    <section
      aria-labelledby="staf-kirim"
      className="border-t border-border pt-6"
    >
      <Typography as="h2" id="staf-kirim" variant="label">
        Pengiriman
      </Typography>
      <dl className="mt-5 grid gap-x-6 gap-y-4 min-[560px]:grid-cols-[9rem_1fr]">
        <Row term="Cara terima">
          {DELIVERY_METHOD_LABEL[order.delivery_method]}
        </Row>
        {courier && <Row term="Kurir">{courier.name}</Row>}
        {order.shipping_payment && (
          <Row term="Ongkir">
            {SHIPPING_PAYMENT_LABEL[order.shipping_payment]}
            {order.shipping_payment === "cod" &&
              order.cod_agreed_at &&
              " (disetujui pembeli saat checkout)"}
          </Row>
        )}
        {order.delivery_method === "courier" && (
          <Row term="Nomor resi">
            {order.tracking_number ? (
              <span className="flex flex-wrap items-center gap-3">
                <span className="font-semibold tracking-wide tabular-nums">
                  {order.tracking_number}
                </span>
                <CopyButton
                  value={order.tracking_number}
                  ariaLabel={`Salin nomor resi ${order.tracking_number}`}
                />
              </span>
            ) : order.courier === "kurir_toko" ? (
              "Diantar toko, tanpa resi."
            ) : (
              "Belum ada."
            )}
          </Row>
        )}
        <Row term="Penerima">
          {order.recipient_name} · {order.recipient_phone}
        </Row>
        {order.delivery_method === "courier" && address && (
          <Row term="Alamat">
            <span className="flex flex-col items-start gap-2">
              <span>{address}</span>
              <CopyButton
                value={label}
                label="Salin alamat"
                ariaLabel="Salin nama, nomor HP, dan alamat penerima"
              />
            </span>
          </Row>
        )}
        {order.buyer_note && (
          <Row term="Catatan pembeli">{order.buyer_note}</Row>
        )}
        <Row term="Akun pembeli">
          {order.buyer.email
            ? `${order.buyer.name} · ${order.buyer.email}`
            : order.buyer.name}
        </Row>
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

function ItemsSection({ order }: { order: StaffOrder }) {
  return (
    <section
      aria-labelledby="staf-isi"
      className="border-t border-border pt-6 min-[1180px]:border min-[1180px]:bg-card min-[1180px]:p-5"
    >
      <Typography as="h2" id="staf-isi" variant="label">
        Isi pesanan ({order.total_quantity} barang)
      </Typography>
      <ul className="mt-4 border-t border-border">
        {(order.items ?? []).map((item) => (
          <li
            key={item.id}
            className="flex items-start justify-between gap-4 border-b border-border py-3"
          >
            <span className="min-w-0">
              <Typography
                as="span"
                variant="body"
                className="block font-semibold"
              >
                {item.variant_name ?? item.product_name} ×{item.quantity}
              </Typography>
              <Typography
                as="span"
                variant="caption"
                className="block text-muted-foreground tabular-nums"
              >
                {item.variant_code} · {formatRupiah(item.unit_price)} per botol
              </Typography>
            </span>
            <Typography as="span" variant="price" className="shrink-0">
              {formatRupiah(item.subtotal)}
            </Typography>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <Typography as="span" variant="label">
          Total dibayar lewat DOKU
        </Typography>
        <Typography as="span" variant="price">
          {formatRupiah(order.total)}
        </Typography>
      </div>
      {order.refund_amount != null && (
        <Typography variant="caption" className="mt-2">
          Dana dikembalikan: {formatRupiah(order.refund_amount)}
          {order.refunded_at && `, ${formatDateTime(order.refunded_at)}`}
        </Typography>
      )}
    </section>
  );
}

function PaymentsSection({ order }: { order: StaffOrder }) {
  const payments = order.payments ?? [];

  return (
    <section
      aria-labelledby="staf-bayar"
      className="border-t border-border pt-6"
    >
      <Typography as="h2" id="staf-bayar" variant="label">
        Pembayaran
      </Typography>
      {payments.length === 0 ? (
        <Typography variant="body" className="mt-3 text-muted-foreground">
          Belum ada percobaan bayar.
        </Typography>
      ) : (
        <ul className="mt-4 flex flex-col gap-3">
          {payments.map((payment) => {
            const method = paymentMethodLabel(
              payment.payment_method,
              payment.payment_channel,
            );

            return (
              <li key={payment.id} className="border border-border p-4">
                <span className="flex flex-wrap items-baseline justify-between gap-2">
                  <Typography
                    as="span"
                    variant="caption"
                    className="font-semibold tabular-nums"
                  >
                    {payment.reference_id}
                  </Typography>
                  <Typography
                    as="span"
                    variant="label"
                    className={cn(
                      payment.status === "PAID" && "text-gold-accent",
                      payment.status === "FAILED" && "text-destructive",
                    )}
                  >
                    {PAYMENT_STATUS_LABEL[payment.status]}
                  </Typography>
                </span>
                <Typography
                  as="span"
                  variant="caption"
                  className="mt-1 block tabular-nums"
                >
                  {formatRupiah(payment.amount)}
                  {method && ` · ${method}`}
                  {payment.paid_at
                    ? ` · dibayar ${formatDateTime(payment.paid_at)}`
                    : ` · dibuat ${formatDateTime(payment.created_at)}`}
                </Typography>
                {payment.failure_reason && (
                  <Typography
                    as="span"
                    variant="caption"
                    className="mt-1 block text-destructive"
                  >
                    {payment.failure_reason}
                  </Typography>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

function HistorySection({ order }: { order: StaffOrder }) {
  const events = order.events ?? [];

  return (
    <section
      aria-labelledby="staf-riwayat"
      className="border-t border-border pt-6"
    >
      <Typography as="h2" id="staf-riwayat" variant="label">
        Riwayat
      </Typography>
      {events.length === 0 ? (
        <Typography variant="body" className="mt-3 text-muted-foreground">
          Belum ada riwayat.
        </Typography>
      ) : (
        <ol className="mt-4 flex flex-col">
          {events.map((event) => (
            <li
              key={event.id}
              className="grid gap-1 border-b border-border py-3 min-[560px]:grid-cols-[10rem_1fr] min-[560px]:gap-4"
            >
              <Typography
                as="span"
                variant="caption"
                className="text-muted-foreground tabular-nums"
              >
                {formatDateTime(event.created_at)}
              </Typography>
              <span>
                <Typography as="span" variant="body" className="block">
                  {eventLabel(event, order)}
                </Typography>
                <Typography
                  as="span"
                  variant="caption"
                  className="block text-muted-foreground"
                >
                  oleh {actorLabel(event, order).toLowerCase()}
                  {event.note && ` · “${event.note}”`}
                </Typography>
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
