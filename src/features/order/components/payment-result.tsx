import Link from "next/link";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { formatDateTime, formatRupiah } from "@/lib/format";
import { whatsappUrl } from "@/lib/whatsapp";

import { DELIVERY_METHOD_LABEL } from "../couriers";
import { paidConfirmationMessage } from "../messages";
import { buyerStatus } from "../status";
import type { Order, OrderStatus } from "../types";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

const PAID_STATUSES: OrderStatus[] = [
  "PAID",
  "PROCESSING",
  "SHIPPED",
  "RETURNED",
  "COMPLETED",
  "REFUNDED",
];

type PaymentResultProps = {
  order: Order;
  waiting?: boolean;
  checking?: boolean;
  onCheckAgain?: () => void;
  paying?: boolean;
  onPayAgain?: () => void;
  errorMessage?: string | null;
};

export default function PaymentResult({
  order,
  waiting = false,
  checking = false,
  onCheckAgain,
  paying = false,
  onPayAgain,
  errorMessage,
}: PaymentResultProps) {
  const paid = PAID_STATUSES.includes(order.status);
  const unpaid = order.status === "PENDING_PAYMENT";

  return (
    <section
      aria-labelledby="pembayaran-judul"
      className="mt-10 max-w-xl border border-border bg-card p-6 min-[980px]:p-8"
    >
      <div aria-live="polite">
        {paid && <PaidMessage order={order} />}
        {unpaid && <UnpaidMessage order={order} waiting={waiting} />}
        {!paid && !unpaid && <ClosedMessage order={order} />}
      </div>

      <dl className="mt-6 flex flex-col gap-2 border-t border-border pt-4">
        <div className="flex items-baseline justify-between gap-4">
          <Typography
            as="dt"
            variant="caption"
            className="text-muted-foreground"
          >
            No. pesanan
          </Typography>
          <Typography
            as="dd"
            variant="caption"
            className="font-semibold tabular-nums"
          >
            {order.order_no}
          </Typography>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <Typography
            as="dt"
            variant="caption"
            className="text-muted-foreground"
          >
            Cara terima
          </Typography>
          <Typography as="dd" variant="caption">
            {DELIVERY_METHOD_LABEL[order.delivery_method]}
          </Typography>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <Typography
            as="dt"
            variant="caption"
            className="text-muted-foreground"
          >
            Total
          </Typography>
          <Typography as="dd" variant="price">
            {formatRupiah(order.total)}
          </Typography>
        </div>
      </dl>

      {unpaid && (
        <div className="mt-6 flex flex-col gap-3 min-[560px]:flex-row">
          <Button
            type="button"
            size="atelier"
            disabled={paying}
            onClick={onPayAgain}
          >
            {paying ? "Membuka pembayaran…" : "Bayar sekarang"}
          </Button>
          {!waiting && (
            <Button
              type="button"
              variant="line"
              size="atelier"
              disabled={checking || paying}
              onClick={onCheckAgain}
            >
              {checking ? "Memeriksa…" : "Cek lagi"}
            </Button>
          )}
        </div>
      )}

      {errorMessage && (
        <Typography
          role="alert"
          variant="caption"
          className="mt-4 text-destructive"
        >
          {errorMessage}
        </Typography>
      )}

      <Typography variant="caption" className="mt-6">
        <Link href={`/pesanan/${order.order_no}`} className={LINK}>
          Lihat detail pesanan
        </Link>
      </Typography>
    </section>
  );
}

function PaidMessage({ order }: { order: Order }) {
  const confirmHref = whatsappUrl(paidConfirmationMessage(order));
  const later = order.status !== "PAID";

  return (
    <>
      <Typography as="h2" id="pembayaran-judul" variant="title">
        Pembayaran diterima
      </Typography>
      <Typography variant="body" className="mt-3 text-muted-foreground">
        {later
          ? `Pesanan ini sudah lunas. Status sekarang: ${buyerStatus(order.status, order.delivery_method).label.toLowerCase()}.`
          : order.delivery_method === "pickup"
            ? "Terima kasih. Pesananmu segera diracik, dan toko mengabari lewat WhatsApp saat sudah bisa diambil."
            : "Terima kasih. Pesananmu segera diracik dan dikemas. Nomor resi muncul di halaman pesanan setelah paket dikirim."}
      </Typography>
      {confirmHref && !later && (
        <div className="mt-6">
          <Button asChild size="atelier">
            <a href={confirmHref} target="_blank" rel="noopener noreferrer">
              Konfirmasi ke WhatsApp toko
            </a>
          </Button>
          <Typography variant="caption" className="mt-2 text-muted-foreground">
            Pesannya sudah terisi nomor pesanan dan totalnya. Tinggal kirim.
          </Typography>
        </div>
      )}
    </>
  );
}

function UnpaidMessage({ order, waiting }: { order: Order; waiting: boolean }) {
  return (
    <>
      <Typography as="h2" id="pembayaran-judul" variant="title">
        {waiting
          ? "Menunggu konfirmasi pembayaran"
          : "Pembayaran belum terkonfirmasi"}
      </Typography>
      <Typography variant="body" className="mt-3 text-muted-foreground">
        {waiting
          ? "Kami sedang memeriksa pembayaranmu ke DOKU. Halaman ini diperbarui sendiri, jadi tidak perlu dimuat ulang."
          : "Kalau kamu sudah membayar, tunggu beberapa menit lalu tekan Cek lagi. Kalau belum, kamu bisa membayar sekarang."}
      </Typography>
      {order.expires_at && (
        <Typography variant="caption" className="mt-3 font-semibold">
          Bayar sebelum {formatDateTime(order.expires_at)}.
        </Typography>
      )}
    </>
  );
}

function ClosedMessage({ order }: { order: Order }) {
  const status = buyerStatus(order.status, order.delivery_method);

  return (
    <>
      <Typography as="h2" id="pembayaran-judul" variant="title">
        {status.label}
      </Typography>
      <Typography variant="body" className="mt-3 text-muted-foreground">
        {status.description}
      </Typography>
      <Typography variant="body" className="mt-3">
        Masih mau pesan?{" "}
        <Link href="/koleksi" className={LINK}>
          Lihat koleksi
        </Link>
      </Typography>
    </>
  );
}
