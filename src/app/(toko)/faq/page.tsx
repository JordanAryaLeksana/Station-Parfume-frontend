import type * as React from "react";
import type { Metadata } from "next";
import Link from "next/link";

import { InfoSection } from "@/features/catalog/components/product-info";
import InfoAsk from "@/features/info/components/info-ask";
import InfoDocument from "@/features/info/components/info-document";
import InfoPage from "@/features/info/components/info-page";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Jawaban untuk pertanyaan yang sering masuk ke Station Parfume: murni atau campur, cara harga dihitung, pembayaran, ongkir, pembatalan, dan souvenir.",
  alternates: { canonical: "/faq" },
};

const similarHref = whatsappUrl(
  "Halo Station Parfume, saya cari wangi yang mirip dengan: ",
);
const souvenirHref = whatsappUrl(
  "Halo Station Parfume, saya mau tanya souvenir pernikahan atau pesanan jumlah banyak.",
);

function WhatsAppLink({
  href,
  children,
}: {
  href: string | null;
  children: React.ReactNode;
}) {
  if (!href) return null;

  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span className="sr-only"> (WhatsApp, tab baru)</span>
    </a>
  );
}

type Question = { question: string; answer: React.ReactNode };

const GROUPS: { id: string; title: string; questions: Question[] }[] = [
  {
    id: "racikan",
    title: "Wangi dan racikan",
    questions: [
      {
        question: "Apa beda murni dan campur?",
        answer: (
          <p>
            Murni (bibit) adalah minyak wangi tanpa campuran: lebih pekat, cukup
            dioles sedikit. Campur (parfum) adalah bibit yang dicampur pelarut
            parfum: lebih ringan dan siap disemprot.
          </p>
        ),
      },
      {
        question: "Ukuran apa saja yang tersedia?",
        answer: (
          <p>
            Tiga ukuran: 20, 30, dan 50 ml. Ukuran dan racikannya kamu pilih di
            halaman setiap wangi, dan harganya langsung menyesuaikan.
          </p>
        ),
      },
      {
        question: "Apa beda Regular dan Exclusive?",
        answer: (
          <p>
            Setiap wangi masuk salah satu dari dua grade itu, dan tarif per
            ml-nya mengikuti gradenya. Wangi Regular dan Exclusive bisa bernama
            sama, tetapi keduanya racikan yang berbeda. Tarif setiap wangi
            tertulis di halamannya.
          </p>
        ),
      },
      {
        question: "Apa arti “Inspired by” di foto wangi?",
        answer: (
          <p>
            Itu parfum yang menjadi acuan wanginya. Wanginya kami racik sendiri
            setelah kamu memesan, dan kamu menerimanya dalam botol Station
            Parfume.
          </p>
        ),
      },
      {
        question: "Bisa cari yang mirip dengan parfum favoritku?",
        answer: (
          <p>
            Bisa. Ketik nama parfum favoritmu di kotak cari{" "}
            <Link href="/koleksi">koleksi</Link>: banyak wangi kami memakai nama
            parfum yang menginspirasinya. Kalau belum ketemu, sebutkan ke
            peracik kami, kami carikan yang paling mirip lalu mengirim nomor dan
            link-nya.{" "}
            <WhatsAppLink href={similarHref}>Tanya di WhatsApp</WhatsAppLink>
          </p>
        ),
      },
      {
        question: "Nomor di setiap wangi itu apa?",
        answer: (
          <p>
            Itu nomor atelier, nomor tetap setiap racikan, misalnya “No. 134”.
            Sebutkan nomornya saat bertanya ke peracik, supaya tidak tertukar
            dengan wangi lain yang namanya mirip.
          </p>
        ),
      },
    ],
  },
  {
    id: "pembayaran",
    title: "Harga dan pembayaran",
    questions: [
      {
        question: "Bagaimana harganya dihitung?",
        answer: (
          <p>
            Tarif per ml dikali ukuran, ditambah harga botol. Rinciannya tampil
            di nota racik pada halaman setiap wangi, sebelum kamu memasukkannya
            ke tas. Ongkir tidak termasuk dan tidak dibayar di website.
          </p>
        ),
      },
      {
        question: "Pembayarannya lewat apa?",
        answer: (
          <p>
            QRIS, virtual account, atau e-wallet, lewat DOKU. Kamu diarahkan ke
            halaman DOKU setelah menekan “Bayar sekarang” di checkout.
          </p>
        ),
      },
      {
        question: "Berapa lama batas waktu bayarnya?",
        answer: (
          <p>
            24 jam setelah pesanan dibuat. Lewat dari itu, pesanan batal
            otomatis dan tidak ada yang ditagih. Kalau masih mau, pesan lagi
            dari halaman wanginya.
          </p>
        ),
      },
      {
        question: "Sudah bayar, tapi statusnya belum berubah?",
        answer: (
          <p>
            Status pembayaran dicek otomatis saat kamu kembali dari halaman
            DOKU. Kalau setelah beberapa menit pesananmu masih “Menunggu
            pembayaran”, jangan membayar lagi. Hubungi toko lewat WhatsApp dan
            sebutkan nomor pesananmu.
          </p>
        ),
      },
      {
        question: "Harus punya akun untuk memesan?",
        answer: (
          <p>
            Ya. Kamu perlu <Link href="/login">masuk</Link> dulu sebelum memakai
            tas, dengan email dan kata sandi atau akun Google. Dari akunmu, kamu
            bisa melihat status dan nomor resi setiap pesanan.
          </p>
        ),
      },
    ],
  },
  {
    id: "pengiriman",
    title: "Pengiriman",
    questions: [
      {
        question: "Berapa ongkos kirimnya?",
        answer: (
          <p>
            Ongkir tidak ikut dibayar di website. Cara kirimnya kamu pilih saat
            checkout: Wahana gratis ongkir untuk Jabodetabek, Jawa Tengah, dan
            Jawa Timur; J&T atau JNE ke seluruh Indonesia, ongkirnya dibayar
            tunai ke kurir saat paket tiba; di Karawang bisa diantar toko,
            gratis; atau ambil sendiri di toko. Selengkapnya di halaman{" "}
            <Link href="/pengiriman">Pengiriman</Link>.
          </p>
        ),
      },
      {
        question: "Kapan parfumku diracik dan dikirim?",
        answer: (
          <p>
            Botolmu diracik setelah pembayaran diterima, lalu dikemas dan
            dikirim dari Karawang. Lama pengerjaan bisa ditanyakan ke peracik di
            WhatsApp.
          </p>
        ),
      },
      {
        question: "Bagaimana cara melacak pesananku?",
        answer: (
          <p>
            Buka <Link href="/pesanan">Pesanan saya</Link>. Setelah paket
            diserahkan ke kurir, nomor resinya tampil di halaman pesanan,
            lengkap dengan link lacak ke situs kurirnya. Pesanan yang diantar
            toko tidak punya nomor resi.
          </p>
        ),
      },
      {
        question: "Bisa ambil pesanan sendiri di toko?",
        answer: (
          <p>
            Bisa, gratis. Pilih Ambil di toko saat checkout. Alamat dan jam
            ambilnya kami kirim lewat WhatsApp setelah pembayaran diterima.
          </p>
        ),
      },
    ],
  },
  {
    id: "pengembalian",
    title: "Pembatalan dan pengembalian",
    questions: [
      {
        question: "Bisa membatalkan pesanan?",
        answer: (
          <p>
            Selama belum dibayar, pesanan bisa kamu batalkan sendiri dari
            halaman pesanannya. Setelah dibayar, pesanan langsung masuk antrean
            racik, jadi kabari toko secepatnya lewat WhatsApp kalau terpaksa
            batal.
          </p>
        ),
      },
      {
        question: "Wanginya kurang cocok, bisa ditukar?",
        answer: (
          <p>
            Parfum diracik khusus untuk pesananmu, jadi yang sudah diracik tidak
            bisa ditukar atau dikembalikan karena berubah pikiran. Kalau belum
            yakin, mulai dari ukuran 20 ml atau tanya peracik dulu.
          </p>
        ),
      },
      {
        question: "Paketku rusak atau isinya salah, bagaimana?",
        answer: (
          <p>
            Kabari toko lewat WhatsApp secepatnya setelah paket diterima.
            Sertakan nomor pesanan dan foto atau video paketnya. Setelah dicek,
            barang dikirim ulang atau dananya dikembalikan.
          </p>
        ),
      },
      {
        question: "Bagaimana kalau paketku kembali ke toko?",
        answer: (
          <p>
            Paket yang ditolak atau tidak dibayar ongkirnya kembali ke toko.
            Toko menghubungimu lewat WhatsApp: paket dikirim ulang setelah
            ongkirnya dibayar, atau dananya dikembalikan setelah dipotong ongkir
            pergi-pulang. Selengkapnya di halaman{" "}
            <Link href="/pengembalian">Pembatalan dan pengembalian</Link>.
          </p>
        ),
      },
    ],
  },
  {
    id: "souvenir",
    title: "Souvenir dan jumlah banyak",
    questions: [
      {
        question: "Bisa pesan souvenir pernikahan?",
        answer: (
          <p>
            Bisa. Pilihannya ada di{" "}
            <Link href="/koleksi?kind=general">Mobil & souvenir</Link>. Untuk
            jumlah dan waktu pengerjaannya, tanya dulu di WhatsApp.{" "}
            <WhatsAppLink href={souvenirHref}>Tanya souvenir</WhatsAppLink>
          </p>
        ),
      },
      {
        question: "Bisa pesan dalam jumlah banyak?",
        answer: (
          <p>
            Lewat website, satu barang bisa dipesan paling banyak 20 buah dalam
            satu pesanan. Untuk jumlah lebih banyak, hubungi toko lewat WhatsApp
            supaya pengerjaannya bisa diatur.
          </p>
        ),
      },
    ],
  },
];

const SECTIONS = GROUPS.map((group) => ({
  id: group.id,
  title: group.title,
  body: (
    <div className="border-t border-border *:last:border-b-0">
      {group.questions.map((item) => (
        <InfoSection key={item.question} title={item.question}>
          {item.answer}
        </InfoSection>
      ))}
    </div>
  ),
}));

export default function FaqPage() {
  return (
    <InfoPage
      title={
        <>
          Yang sering{" "}
          <em className="font-light text-gold-accent-soft">ditanyakan</em>.
        </>
      }
      lede="Jawaban singkat untuk pertanyaan yang paling sering masuk, dari cara memilih racikan sampai pengembalian dana."
    >
      <InfoDocument sections={SECTIONS} />
      <InfoAsk
        whatsappHref={whatsappUrl(
          "Halo Station Parfume, saya mau tanya soal parfum.",
        )}
        link={{ href: "/kontak", label: "Halaman kontak" }}
      />
    </InfoPage>
  );
}
