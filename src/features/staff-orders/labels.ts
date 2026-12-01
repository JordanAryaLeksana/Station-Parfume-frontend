import { courierInfo } from "@/features/order/couriers";
import type {
  OrderStatus,
  PaymentStatus,
  ShippingPayment,
} from "@/features/order/types";
import { formatRupiah } from "@/lib/format";

import type { OrderEvent, StaffAction, StaffOrder } from "./types";

export type StaffTab = {
  key: string;
  label: string;
  statuses: OrderStatus[];
};

export const STAFF_TABS: StaffTab[] = [
  { key: "perlu-diproses", label: "Perlu diproses", statuses: ["PAID"] },
  { key: "diproses", label: "Diproses", statuses: ["PROCESSING"] },
  { key: "dikirim", label: "Dikirim", statuses: ["SHIPPED"] },
  { key: "kembali", label: "Kembali", statuses: ["RETURNED"] },
  { key: "selesai", label: "Selesai", statuses: ["COMPLETED"] },
  { key: "semua", label: "Semua", statuses: [] },
];

export const EMPTY_TAB_TEXT: Record<string, string> = {
  "perlu-diproses":
    "Tidak ada pesanan yang menunggu. Pesanan yang baru dibayar muncul di sini, yang paling lama di atas.",
  diproses:
    "Tidak ada pesanan yang sedang dikemas atau menunggu diambil pembeli.",
  dikirim: "Tidak ada paket yang sedang di jalan.",
  kembali: "Tidak ada paket yang kembali ke toko.",
  selesai: "Belum ada pesanan yang selesai.",
  semua: "Belum ada pesanan sama sekali.",
};

export type StaffTone = "attention" | "problem" | "quiet" | "normal";

export function staffTone(status: OrderStatus): StaffTone {
  switch (status) {
    case "PAID":
      return "attention";
    case "RETURNED":
      return "problem";
    case "PENDING_PAYMENT":
    case "CANCELLED":
    case "EXPIRED":
    case "REFUNDED":
      return "quiet";
    default:
      return "normal";
  }
}

export const TONE_TEXT: Record<StaffTone, string> = {
  attention: "text-gold-accent",
  problem: "text-destructive",
  quiet: "text-muted-foreground",
  normal: "text-foreground",
};

const SHIPPING_PAYMENT_SHORT: Record<ShippingPayment, string> = {
  cod: "ongkir COD",
  free: "gratis ongkir",
  paid: "ongkir sudah dibayar",
};

export function deliverySummary(order: StaffOrder): string {
  if (order.delivery_method === "pickup") {
    return "Ambil di toko";
  }

  const courier =
    courierInfo(order.courier ?? "").name || "Kurir belum dipilih";
  const payment = order.shipping_payment
    ? ` · ${SHIPPING_PAYMENT_SHORT[order.shipping_payment]}`
    : "";
  const city = order.shipping_city ? ` · ${order.shipping_city}` : "";

  return `${courier}${payment}${city}`;
}

export function itemsSummary(order: StaffOrder): string {
  const items = order.items ?? [];
  const shown = items
    .slice(0, 2)
    .map(
      (item) => `${item.variant_name ?? item.product_name} ×${item.quantity}`,
    )
    .join(", ");

  return items.length > 2 ? `${shown}, dan ${items.length - 2} lainnya` : shown;
}

export function actionLabel(action: StaffAction, order: StaffOrder): string {
  const pickup = order.delivery_method === "pickup";

  switch (action) {
    case "process":
      return pickup ? "Tandai siap diambil" : "Mulai kemas";
    case "ship":
      return order.status === "RETURNED" ? "Kirim ulang" : "Kirim & isi resi";
    case "update_shipping":
      return "Ubah kurir atau resi";
    case "return":
      return "Paket kembali ke toko";
    case "complete":
      return pickup ? "Sudah diambil" : "Tandai selesai";
    case "cancel":
      return "Batalkan pesanan";
    case "refund":
      return "Catat dana kembali";
    case "to_pickup":
      return "Ubah jadi ambil di toko";
  }
}

export const PAYMENT_STATUS_LABEL: Record<PaymentStatus, string> = {
  PENDING: "Menunggu dibayar",
  PAID: "Lunas",
  EXPIRED: "Kedaluwarsa",
  CANCELLED: "Dibatalkan",
  FAILED: "Gagal",
  REFUNDED: "Dana dikembalikan",
};

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function amount(value: unknown): string {
  return typeof value === "number" ? formatRupiah(value) : "";
}

export function eventLabel(event: OrderEvent, order: StaffOrder): string {
  const pickup = order.delivery_method === "pickup";
  const data = event.data ?? {};
  const courier = text(data.courier)
    ? courierInfo(text(data.courier)).name
    : "";
  const resi = text(data.tracking_number);

  switch (event.action) {
    case "created":
      return "Pesanan dibuat";
    case "paid":
      return "Dibayar";
    case "late_paid":
      return "Dibayar setelah lewat batas waktu";
    case "processed":
      return event.status_to === "PROCESSING" && pickup
        ? "Ditandai siap diambil"
        : "Mulai dikemas";
    case "shipped":
      return [
        data.reship === true ? "Dikirim ulang" : "Dikirim",
        courier,
        resi && `resi ${resi}`,
      ]
        .filter(Boolean)
        .join(" · ");
    case "shipping_updated":
      return [
        "Kurir atau resi diubah",
        text(data.previous_tracking_number) &&
          `resi lama ${text(data.previous_tracking_number)}`,
        resi && `resi baru ${resi}`,
        courier && `kurir ${courier}`,
      ]
        .filter(Boolean)
        .join(" · ");
    case "delivery_changed":
      return "Diubah jadi ambil di toko";
    case "returned":
      return "Paket kembali ke toko";
    case "completed":
      return pickup ? "Sudah diambil pembeli" : "Selesai";
    case "cancelled":
      return "Dibatalkan";
    case "expired":
      return "Kedaluwarsa, tidak dibayar";
    case "refunded":
      return [
        `Dana dikembalikan ${amount(data.refund_amount)}`.trim(),
        data.restock === true ? "stok dikembalikan" : "stok tidak diubah",
      ].join(" · ");
    case "duplicate_payment":
      return [
        "Pembayaran ganda masuk",
        amount(data.amount),
        text(data.reference_id),
      ]
        .filter(Boolean)
        .join(" · ");
    default:
      return event.action;
  }
}

export function actorLabel(event: OrderEvent, order: StaffOrder): string {
  if (!event.actor_user_id) {
    return "Sistem";
  }

  return event.actor_user_id === order.user_id ? "Pembeli" : "Staf";
}
