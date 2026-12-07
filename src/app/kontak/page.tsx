import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";

import Typography from "@/components/shared/typography";
import InfoFacts from "@/features/info/components/info-facts";
import InfoPage from "@/features/info/components/info-page";
import { whatsappNumber, whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kontak",
  description:
    "Hubungi peracik Station Parfume lewat WhatsApp untuk bertanya soal wangi, pesanan, atau souvenir. Atelier kami ada di Karawang, Jawa Barat.",
  alternates: { canonical: "/kontak" },
};

const ROW =
  "group flex items-center justify-between gap-4 border-b border-border py-4 transition-colors hover:text-gold-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ROW_ICON =
  "size-4 shrink-0 text-muted-foreground group-hover:text-gold-accent";

const TOPICS = [
  {
    label: "Tanya soal wangi",
    message: "Halo Station Parfume, saya mau tanya soal wangi.",
  },
  {
    label: "Cari yang mirip parfum favoritku",
    message: "Halo Station Parfume, saya cari wangi yang mirip dengan: ",
  },
  {
    label: "Tanya soal pesananku",
    message:
      "Halo Station Parfume, saya mau tanya soal pesanan saya. Nomor pesanan: ",
  },
  {
    label: "Souvenir atau pesanan jumlah banyak",
    message:
      "Halo Station Parfume, saya mau tanya souvenir pernikahan atau pesanan jumlah banyak.",
  },
];

const ANSWERS = [
  { label: "Yang sering ditanyakan", href: "/faq" },
  { label: "Pengiriman dan ongkir", href: "/pengiriman" },
  { label: "Pembatalan dan pengembalian", href: "/pengembalian" },
  { label: "Lacak pesanan", href: "/pesanan" },
];

export default function KontakPage() {
  const number = whatsappNumber();

  return (
    <InfoPage
      title={
        <>
          Hubungi <em className="font-light text-gold-accent-soft">peracik</em>{" "}
          kami.
        </>
      }
      lede="Cara tercepat adalah WhatsApp. Pertanyaan soal wangi, pesanan, sampai souvenir dijawab langsung oleh peracik."
    >
      <div hidden data-hide-whatsapp />
      <div className="mt-12 grid gap-14 min-[980px]:mt-16 min-[980px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[980px]:gap-16">
        <section aria-labelledby="whatsapp-judul">
          <Typography as="h2" id="whatsapp-judul" variant="title">
            WhatsApp
          </Typography>
          {number ? (
            <>
              <Typography
                as="a"
                variant="title"
                href={whatsappUrl() ?? undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-gold-accent tabular-nums underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {number}
                <span className="sr-only"> (WhatsApp, tab baru)</span>
              </Typography>
              <Typography variant="body" className="mt-3 text-muted-foreground">
                Pilih topiknya, pesannya sudah kami siapkan. Kamu tinggal
                melengkapi dan mengirimnya.
              </Typography>
              <ul className="mt-6 border-t border-border">
                {TOPICS.map((topic) => (
                  <li key={topic.label}>
                    <a
                      href={whatsappUrl(topic.message) ?? undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={ROW}
                    >
                      <Typography as="span" variant="body">
                        {topic.label}
                        <span className="sr-only"> (WhatsApp, tab baru)</span>
                      </Typography>
                      <ArrowUpRightIcon
                        aria-hidden
                        strokeWidth={1.5}
                        className={ROW_ICON}
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <Typography variant="body" className="mt-3 text-muted-foreground">
              Nomor WhatsApp toko belum dipasang di website ini.
            </Typography>
          )}
        </section>

        <div>
          <section aria-labelledby="lokasi-judul">
            <Typography as="h2" id="lokasi-judul" variant="title">
              Lokasi
            </Typography>
            <Typography
              as="div"
              variant="body"
              className="mt-4 text-muted-foreground"
            >
              <InfoFacts
                items={[
                  { term: "Atelier", value: "Karawang, Jawa Barat" },
                  {
                    term: "Ambil pesanan",
                    value:
                      "Alamat dan jam ambil dikirim lewat WhatsApp setelah pembayaran diterima.",
                  },
                  {
                    term: "Pengiriman",
                    value: "Dari Karawang ke seluruh Indonesia.",
                  },
                ]}
              />
            </Typography>
          </section>

          <nav aria-labelledby="jawaban-judul" className="mt-14">
            <Typography as="h2" id="jawaban-judul" variant="title">
              Jawaban cepat
            </Typography>
            <ul className="mt-4 border-t border-border">
              {ANSWERS.map((answer) => (
                <li key={answer.href}>
                  <Link href={answer.href} className={ROW}>
                    <Typography as="span" variant="body">
                      {answer.label}
                    </Typography>
                    <ArrowRightIcon
                      aria-hidden
                      strokeWidth={1.5}
                      className={ROW_ICON}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </InfoPage>
  );
}
