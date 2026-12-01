import { formatRupiah } from "@/lib/format";

import { courierInfo } from "./couriers";
import type { Order } from "./types";

type MessageOrder = Pick<
  Order,
  | "order_no"
  | "total"
  | "recipient_name"
  | "delivery_method"
  | "courier"
  | "tracking_number"
  | "shipping_payment"
>;

function deliveryText(order: MessageOrder): string {
  if (order.delivery_method === "pickup") {
    return "ambil di toko";
  }
  if (order.courier === "kurir_toko") {
    return "diantar toko";
  }

  return `dikirim dengan ${courierInfo(order.courier ?? "").name}`;
}

export function paidConfirmationMessage(order: MessageOrder): string {
  return [
    `Halo Station Parfume, saya sudah membayar pesanan ${order.order_no} sebesar ${formatRupiah(order.total)}.`,
    `Atas nama ${order.recipient_name}, ${deliveryText(order)}.`,
  ].join("\n");
}

export function orderQuestionMessage(order: MessageOrder): string {
  return `Halo Station Parfume, saya mau tanya soal pesanan ${order.order_no}.`;
}

export function shippedMessage(order: MessageOrder): string {
  const courier = courierInfo(order.courier ?? "");
  const lines = [
    order.courier === "kurir_toko"
      ? `Halo ${order.recipient_name}, pesanan Station Parfume ${order.order_no} sedang diantar oleh toko.`
      : `Halo ${order.recipient_name}, pesanan Station Parfume ${order.order_no} sudah dikirim dengan ${courier.name}.`,
  ];

  if (order.tracking_number) {
    lines.push(`Nomor resi: ${order.tracking_number}`);

    if (courier.trackUrl) {
      lines.push(`Lacak paket: ${courier.trackUrl}`);
    }
  }
  if (order.shipping_payment === "cod") {
    lines.push("Ongkir dibayar tunai ke kurir saat paket tiba.");
  }
  lines.push("Terima kasih sudah berbelanja!");

  return lines.join("\n");
}

export function readyForPickupMessage(order: MessageOrder): string {
  return [
    `Halo ${order.recipient_name}, pesanan Station Parfume ${order.order_no} sudah siap diambil di toko.`,
    "Balas pesan ini untuk mengatur waktu pengambilan, ya.",
  ].join("\n");
}
