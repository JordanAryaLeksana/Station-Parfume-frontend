import type { DeliveryMethod, OrderStatus } from "./types";

export type StatusText = {
  label: string;
  description: string;
};

export function buyerStatus(
  status: OrderStatus,
  method: DeliveryMethod,
): StatusText {
  const pickup = method === "pickup";

  switch (status) {
    case "PENDING_PAYMENT":
      return {
        label: "Menunggu pembayaran",
        description:
          "Selesaikan pembayaran sebelum batas waktunya. Lewat dari itu, pesanan batal otomatis.",
      };
    case "PAID":
      return pickup
        ? {
            label: "Pembayaran diterima",
            description:
              "Toko sedang menyiapkan pesananmu. Kamu dikabari lewat WhatsApp saat sudah bisa diambil.",
          }
        : {
            label: "Pembayaran diterima",
            description: "Pesananmu menunggu dikemas.",
          };
    case "PROCESSING":
      return pickup
        ? {
            label: "Siap diambil",
            description:
              "Pesananmu sudah bisa diambil di toko. Alamat dan jam ambil dikirim lewat WhatsApp.",
          }
        : {
            label: "Sedang dikemas",
            description:
              "Toko sedang mengemas pesananmu. Nomor resi muncul di sini setelah paket dikirim.",
          };
    case "SHIPPED":
      return {
        label: "Dikirim",
        description: "Paket sudah dalam perjalanan ke alamatmu.",
      };
    case "RETURNED":
      return {
        label: "Paket kembali ke toko",
        description:
          "Paket tidak sampai dan kembali ke toko. Toko akan menghubungimu lewat WhatsApp untuk kirim ulang atau pengembalian dana.",
      };
    case "COMPLETED":
      return {
        label: pickup ? "Sudah diambil" : "Selesai",
        description: "Terima kasih sudah berbelanja di Station Parfume.",
      };
    case "CANCELLED":
      return {
        label: "Dibatalkan",
        description: "Pesanan ini dibatalkan.",
      };
    case "EXPIRED":
      return {
        label: "Kedaluwarsa",
        description:
          "Batas waktu pembayaran sudah lewat, jadi pesanan batal otomatis.",
      };
    case "REFUNDED":
      return {
        label: "Dana dikembalikan",
        description: "Dana pesanan ini sudah dikembalikan.",
      };
  }
}

export function staffStatusLabel(
  status: OrderStatus,
  method: DeliveryMethod,
): string {
  const pickup = method === "pickup";

  switch (status) {
    case "PENDING_PAYMENT":
      return "Belum dibayar";
    case "PAID":
      return "Perlu diproses";
    case "PROCESSING":
      return pickup ? "Siap diambil" : "Dikemas";
    case "SHIPPED":
      return "Dikirim";
    case "RETURNED":
      return "Kembali ke toko";
    case "COMPLETED":
      return pickup ? "Sudah diambil" : "Selesai";
    case "CANCELLED":
      return "Dibatalkan";
    case "EXPIRED":
      return "Kedaluwarsa";
    case "REFUNDED":
      return "Dana dikembalikan";
  }
}

export type StatusTone = "attention" | "problem" | "quiet" | "normal";

export function statusTone(status: OrderStatus): StatusTone {
  switch (status) {
    case "PENDING_PAYMENT":
      return "attention";
    case "RETURNED":
      return "problem";
    case "CANCELLED":
    case "EXPIRED":
    case "REFUNDED":
      return "quiet";
    default:
      return "normal";
  }
}

const UPPERCASE_NAMES = new Set([
  "BCA",
  "BNI",
  "BRI",
  "BSI",
  "BTN",
  "CIMB",
  "OVO",
  "DANA",
  "QRIS",
]);

function titleWords(raw: string): string {
  return raw
    .split("_")
    .filter(Boolean)
    .map((word) =>
      UPPERCASE_NAMES.has(word)
        ? word
        : word.charAt(0) + word.slice(1).toLowerCase(),
    )
    .join(" ");
}

export function paymentMethodLabel(
  method?: string,
  channel?: string,
): string | null {
  const code = (channel || method || "").toUpperCase();

  if (!code) {
    return null;
  }
  if (code.includes("QRIS")) {
    return "QRIS";
  }
  if (code.startsWith("VIRTUAL_ACCOUNT")) {
    const bank = code.replace(/^VIRTUAL_ACCOUNT_?/, "").replace(/^BANK_/, "");
    return bank ? `Virtual account ${titleWords(bank)}` : "Virtual account";
  }
  if (code.startsWith("EMONEY")) {
    const wallet = code.replace(/^EMONEY_?/, "");
    return wallet ? titleWords(wallet) : "E-wallet";
  }
  if (code.includes("CARD")) {
    return "Kartu kredit";
  }

  return titleWords(code);
}
