import type { Metadata } from "next";
import Link from "next/link";

import InfoAsk from "@/features/info/components/info-ask";
import InfoDocument from "@/features/info/components/info-document";
import InfoPage from "@/features/info/components/info-page";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Pembatalan dan pengembalian",
  description:
    "Kapan pesanan Station Parfume bisa dibatalkan, apa yang terjadi kalau paket kembali ke toko, dan bagaimana dana dikembalikan.",
  alternates: { canonical: "/pengembalian" },
};

const SECTIONS = [
  {
    id: "batal",
    title: "Membatalkan pesanan",
    body: (
      <>
        <p>
          <strong>Sebelum dibayar.</strong> Pesanan yang belum dibayar bisa kamu
          batalkan sendiri lewat tombol “Batalkan pesanan” di halaman
          pesanannya, di <Link href="/pesanan">Pesanan saya</Link>.
        </p>
        <p>
          <strong>Tidak dibayar dalam 24 jam.</strong> Pesanan batal otomatis
          dan statusnya menjadi “Kedaluwarsa”. Tidak ada yang ditagih. Kalau
          masih mau, pesan lagi dari halaman wanginya.
        </p>
        <p>
          <strong>Setelah dibayar.</strong> Pesanan langsung masuk antrean
          racik, jadi tidak bisa dibatalkan dari website. Kalau terpaksa batal,
          kabari toko secepatnya lewat WhatsApp. Pembatalan setelah dibayar
          hanya bisa dilakukan toko, selama parfumnya belum diracik.
        </p>
      </>
    ),
  },
  {
    id: "sudah-diracik",
    title: "Parfum yang sudah diracik",
    body: (
      <>
        <p>
          Setiap parfum diracik khusus untuk pesananmu: wangi, ukuran, dan
          racikannya mengikuti pilihanmu. Karena itu, parfum yang sudah diracik
          tidak bisa ditukar atau dikembalikan karena berubah pikiran, atau
          karena wanginya ternyata kurang cocok di selera.
        </p>
        <p>Supaya tidak salah pilih:</p>
        <ul>
          <li>baca keterangan aroma di halaman wanginya;</li>
          <li>mulai dari ukuran 20 ml untuk wangi yang belum kamu kenal;</li>
          <li>
            tanya peracik dulu lewat WhatsApp, terutama kalau kamu mencari yang
            mirip parfum favoritmu.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "bermasalah",
    title: "Barang rusak atau tidak sesuai pesanan",
    body: (
      <>
        <p>
          Kalau botolnya pecah atau bocor, atau isinya tidak sesuai pesanan
          (wangi, ukuran, racikan, atau jumlahnya), kabari toko lewat WhatsApp
          secepatnya setelah paket diterima. Sertakan:
        </p>
        <ul>
          <li>nomor pesananmu (diawali SP);</li>
          <li>foto atau video paket dan botolnya;</li>
          <li>penjelasan singkat masalahnya.</li>
        </ul>
        <p>
          Video saat membuka paket sangat membantu pengecekan. Setelah dicek,
          toko menawarkan jalan keluarnya: barang dikirim ulang atau dananya
          dikembalikan.
        </p>
      </>
    ),
  },
  {
    id: "paket-kembali",
    title: "Paket kembali ke toko",
    body: (
      <>
        <p>
          Paket kembali ke toko kalau ditolak saat diantar, ongkirnya tidak
          dibayar ke kurir, atau kurir tidak berhasil mengantarnya. Status
          pesanan berubah menjadi “Paket kembali ke toko”, dan toko
          menghubungimu lewat WhatsApp. Pilihannya ada dua:
        </p>
        <ul>
          <li>
            <strong>Dikirim ulang</strong>, setelah ongkirnya kamu bayar ke toko
            lewat WhatsApp.
          </li>
          <li>
            <strong>Dana dikembalikan</strong>, setelah dipotong ongkir
            pergi-pulang paket itu.
          </li>
        </ul>
        <p>
          Ketentuan ini sama dengan yang kamu setujui saat memilih J&T atau JNE
          di checkout.
        </p>
      </>
    ),
  },
  {
    id: "dana",
    title: "Cara dana dikembalikan",
    body: (
      <>
        <p>
          Pengembalian dana dikirim toko lewat transfer ke rekening atau
          e-wallet yang kamu sebutkan di WhatsApp. Prosesnya dikerjakan toko
          sendiri, tidak otomatis lewat DOKU. Setelah dana dikirim, status
          pesanan berubah menjadi “Dana dikembalikan”.
        </p>
        <ul>
          <li>
            <strong>Pesanan tidak bisa kami penuhi.</strong> Dananya
            dikembalikan penuh.
          </li>
          <li>
            <strong>Pembayaran ganda.</strong> Kalau pesanan yang sudah lunas
            terbayar lagi, pembayaran kedua dikembalikan penuh.
          </li>
          <li>
            <strong>Paket kembali ke toko.</strong> Dana dikembalikan setelah
            dipotong ongkir pergi-pulang.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cara",
    title: "Cara mengajukan",
    body: (
      <ol>
        <li>
          Buka <Link href="/pesanan">Pesanan saya</Link>, lalu pilih pesanan
          yang dimaksud.
        </li>
        <li>
          Tekan “Tanya soal pesanan ini lewat WhatsApp”. Nomor pesananmu sudah
          terisi di pesannya.
        </li>
        <li>Jelaskan masalahnya, lalu kirim foto atau videonya.</li>
        <li>Toko membalas dengan langkah berikutnya.</li>
      </ol>
    ),
  },
];

export default function PengembalianPage() {
  return (
    <InfoPage
      title={
        <>
          Pembatalan dan{" "}
          <em className="font-light text-gold-accent-soft">pengembalian</em>.
        </>
      }
      lede="Setiap parfum diracik khusus untuk pesananmu. Halaman ini menjelaskan kapan pesanan bisa dibatalkan, apa yang terjadi kalau paket kembali ke toko, dan bagaimana dana dikembalikan."
      updated="7 Desember 2026"
    >
      <InfoDocument sections={SECTIONS} />
      <InfoAsk
        whatsappHref={whatsappUrl(
          "Halo Station Parfume, saya mau tanya soal pembatalan atau pengembalian.",
        )}
        link={{ href: "/pengiriman", label: "Baca soal pengiriman" }}
      />
    </InfoPage>
  );
}
