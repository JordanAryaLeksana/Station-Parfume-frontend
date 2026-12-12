import type * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import InfoAsk from "@/features/info/components/info-ask";
import InfoDocument from "@/features/info/components/info-document";
import InfoFacts from "@/features/info/components/info-facts";
import InfoPage from "@/features/info/components/info-page";
import { courierInfo } from "@/features/order/couriers";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Pengiriman",
  description:
    "Cara pesanan Station Parfume sampai ke kamu: Wahana gratis ongkir, J&T atau JNE dengan ongkir dibayar ke kurir, diantar toko di Karawang, atau ambil sendiri.",
  alternates: { canonical: "/pengiriman" },
};

const wahana = courierInfo("wahana");
const jnt = courierInfo("jnt");
const jne = courierInfo("jne");

function External({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  if (!href) return children;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (tab baru)</span>
    </a>
  );
}

const METHODS = [
  {
    name: "Wahana",
    facts: [
      { term: "Wilayah", value: "Jabodetabek, Jawa Tengah, dan Jawa Timur" },
      { term: "Ongkir", value: "Gratis, ditanggung toko" },
      {
        term: "Resi",
        value: (
          <>
            Ada, bisa dilacak di{" "}
            <External href={wahana.trackUrl}>situs Wahana</External>
          </>
        ),
      },
    ],
  },
  {
    name: "J&T Express atau JNE",
    facts: [
      { term: "Wilayah", value: "Seluruh Indonesia" },
      { term: "Ongkir", value: "Dibayar tunai ke kurir saat paket tiba" },
      {
        term: "Resi",
        value: (
          <>
            Ada, bisa dilacak di{" "}
            <External href={jnt.trackUrl}>situs J&T</External> atau{" "}
            <External href={jne.trackUrl}>situs JNE</External>
          </>
        ),
      },
    ],
  },
  {
    name: "Diantar toko",
    facts: [
      { term: "Wilayah", value: "Kabupaten Karawang" },
      { term: "Ongkir", value: "Gratis" },
      {
        term: "Resi",
        value: "Tidak ada, karena toko mengantar langsung ke alamatmu",
      },
    ],
  },
  {
    name: "Ambil di toko",
    facts: [
      { term: "Untuk", value: "Siapa saja" },
      { term: "Biaya", value: "Gratis" },
      {
        term: "Alamat",
        value:
          "Dikirim lewat WhatsApp bersama jam ambilnya, setelah pembayaran diterima",
      },
    ],
  },
];

const SECTIONS = [
  {
    id: "pilihan",
    title: "Pilihan cara terima",
    body: (
      <>
        <p>
          Cara terima kamu pilih saat checkout. Pilihan kurir muncul setelah
          provinsi dan kota tujuan diisi, dan hanya kurir yang melayani alamatmu
          yang ditampilkan.
        </p>
        <div className="space-y-6 pt-2">
          {METHODS.map((method) => (
            <div key={method.name} className="border-t border-border pt-5">
              <Typography
                as="h3"
                variant="subtitle"
                className="mb-3 text-foreground"
              >
                {method.name}
              </Typography>
              <InfoFacts items={method.facts} />
            </div>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "ongkir",
    title: "Ongkir yang dibayar ke kurir",
    body: (
      <>
        <p>
          Website ini hanya menagih harga barang. Untuk J&T dan JNE, ongkirnya
          kamu bayar tunai ke kurir saat paket tiba, sesuai tarif kurir ke
          alamatmu. Perkiraannya bisa dicek dulu di{" "}
          <External href={jnt.ratesUrl}>situs J&T</External> atau{" "}
          <External href={jne.ratesUrl}>situs JNE</External>.
        </p>
        <p>
          Karena itu, saat checkout kamu diminta mencentang persetujuan “Saya
          setuju ongkir dibayar tunai ke kurir saat paket tiba.” Tanpa
          persetujuan itu, pesanan dengan J&T atau JNE tidak bisa dibuat.
        </p>
        <p>
          Siapkan uang tunainya saat paket datang. Kalau paket ditolak atau
          ongkirnya tidak dibayar, paket kembali ke toko. Lihat{" "}
          <Link href="/pengembalian#paket-kembali">
            yang terjadi kalau paket kembali ke toko
          </Link>
          .
        </p>
      </>
    ),
  },
  {
    id: "waktu",
    title: "Kapan diracik dan dikirim",
    body: (
      <>
        <p>
          Parfummu baru diracik setelah pembayaran diterima, lalu dikemas dan
          diserahkan ke kurir pilihanmu. Produk lain, seperti parfum mobil dan
          botol, dikemas setelah pembayaran diterima.
        </p>
        <p>
          Lama pengerjaan bisa ditanyakan ke peracik lewat WhatsApp, terutama
          kalau pesananmu dikejar waktu atau jumlahnya banyak. Lama perjalanan
          paket mengikuti kurir yang kamu pilih dan jarak ke alamatmu.
        </p>
      </>
    ),
  },
  {
    id: "lacak",
    title: "Melacak pesanan",
    body: (
      <>
        <p>
          Semua pesananmu ada di halaman{" "}
          <Link href="/pesanan">Pesanan saya</Link>. Statusnya berubah mengikuti
          pengerjaan:
        </p>
        <ol>
          <li>
            <strong>Pembayaran diterima.</strong> Pesanan menunggu dikemas.
          </li>
          <li>
            <strong>Sedang dikemas.</strong> Toko sedang menyiapkan paketmu.
          </li>
          <li>
            <strong>Dikirim.</strong> Paket sudah di kurir. Nomor resinya tampil
            di halaman pesanan, lengkap dengan tombol salin dan link lacak ke
            situs kurirnya.
          </li>
          <li>
            <strong>Selesai.</strong> Paket sudah sampai.
          </li>
        </ol>
        <p>
          Pesanan yang diantar toko tidak punya nomor resi. Untuk ambil di toko,
          statusnya menjadi “Siap diambil” saat pesanan sudah bisa diambil.
        </p>
        <p>
          Toko juga mengabarimu lewat WhatsApp, ke nomor penerima, saat paket
          dikirim atau siap diambil.
        </p>
      </>
    ),
  },
  {
    id: "alamat",
    title: "Alamat dan penerima",
    body: (
      <>
        <p>
          Periksa lagi nama, nomor WhatsApp, dan alamat penerima sebelum
          membayar. Nomor WhatsApp itu dipakai toko untuk mengabarimu soal
          pesanan.
        </p>
        <p>
          Kalau ada yang keliru setelah pesanan dibuat, segera kabari toko lewat
          WhatsApp sebelum paket dikirim. Selama paket belum dikirim, pesanan
          juga bisa diubah menjadi ambil di toko.
        </p>
      </>
    ),
  },
  {
    id: "tidak-sampai",
    title: "Kalau paket tidak sampai",
    body: (
      <>
        <p>
          Paket yang ditolak, tidak dibayar ongkirnya, atau tidak berhasil
          diantar kurir akan kembali ke toko. Statusnya berubah menjadi “Paket
          kembali ke toko”, dan toko menghubungimu lewat WhatsApp untuk kirim
          ulang atau pengembalian dana. Rinciannya ada di halaman{" "}
          <Link href="/pengembalian">Pembatalan dan pengembalian</Link>.
        </p>
        <p>
          Kalau paket tidak kunjung sampai, hubungi toko lewat WhatsApp dan
          sebutkan nomor pesananmu, supaya bisa kami cek ke kurirnya.
        </p>
      </>
    ),
  },
];

export default function PengirimanPage() {
  return (
    <InfoPage
      title={
        <>
          Pengiriman dan{" "}
          <em className="font-light text-gold-accent-soft">ongkir</em>.
        </>
      }
      lede="Setiap pesanan disiapkan setelah pembayaran diterima, lalu dikirim dari Karawang atau kamu ambil sendiri. Ongkir tidak pernah ikut dibayar di website ini."
      updated="7 Desember 2026"
    >
      <InfoDocument sections={SECTIONS} />
      <InfoAsk
        whatsappHref={whatsappUrl(
          "Halo Station Parfume, saya mau tanya soal pengiriman.",
        )}
        link={{ href: "/faq", label: "Lihat FAQ" }}
      />
    </InfoPage>
  );
}
