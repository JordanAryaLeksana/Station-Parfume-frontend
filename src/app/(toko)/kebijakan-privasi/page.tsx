import type { Metadata } from "next";
import Link from "next/link";

import InfoAsk from "@/features/info/components/info-ask";
import InfoDocument from "@/features/info/components/info-document";
import InfoFacts from "@/features/info/components/info-facts";
import InfoPage from "@/features/info/components/info-page";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Kebijakan privasi",
  description:
    "Data apa yang disimpan website Station Parfume, untuk apa data itu dipakai, dengan siapa dibagikan, dan pilihan yang kamu punya.",
  alternates: { canonical: "/kebijakan-privasi" },
};

const SECTIONS = [
  {
    id: "data",
    title: "1. Data yang kami simpan",
    body: (
      <>
        <p>
          Kami hanya menyimpan data yang diperlukan untuk akunmu dan untuk
          mengerjakan pesananmu.
        </p>
        <InfoFacts
          items={[
            {
              term: "Akun",
              value:
                "Nama, alamat email, dan kata sandi. Kata sandi disimpan dalam bentuk teracak, jadi tidak bisa kami baca. Kalau kamu masuk dengan Google, kami menerima nama, email, dan foto profil dari akun Google-mu.",
            },
            {
              term: "Pesanan",
              value:
                "Nama penerima, nomor WhatsApp penerima, alamat pengiriman, catatan untuk toko, isi pesanan, dan riwayat statusnya.",
            },
            {
              term: "Pembayaran",
              value:
                "Jumlah, metode, nomor referensi, dan status pembayaran, beserta notifikasi yang dikirim DOKU. PIN dan kata sandi bank atau e-wallet kamu isi di halaman DOKU atau di aplikasi pembayaranmu, dan tidak pernah sampai ke kami.",
            },
            {
              term: "Tas",
              value: "Barang yang kamu masukkan ke tas, tersimpan di akunmu.",
            },
            {
              term: "Teknis",
              value:
                "Alamat IP, yang tercatat di log server dan dipakai untuk membatasi permintaan yang berlebihan.",
            },
          ]}
        />
        <p>
          Pesan yang kamu kirim lewat WhatsApp tersimpan di WhatsApp toko, di
          luar website ini.
        </p>
      </>
    ),
  },
  {
    id: "tujuan",
    title: "2. Untuk apa data dipakai",
    body: (
      <>
        <ul>
          <li>Membuat akunmu dan menjaga kamu tetap masuk.</li>
          <li>Meracik, mengemas, dan mengirim pesananmu.</li>
          <li>
            Menghubungimu soal pesanan, misalnya mengabari nomor resi lewat
            WhatsApp.
          </li>
          <li>Mencatat transaksi toko.</li>
          <li>Menjaga keamanan website.</li>
        </ul>
        <p>
          Kami tidak menjual datamu, dan tidak memakainya untuk iklan atau
          pelacakan.
        </p>
      </>
    ),
  },
  {
    id: "pihak-lain",
    title: "3. Dengan siapa data dibagikan",
    body: (
      <>
        <p>Data hanya dibagikan seperlunya, untuk menyelesaikan pesananmu.</p>
        <InfoFacts
          items={[
            {
              term: "DOKU",
              value:
                "Penyedia pembayaran. Menerima nama dan email akunmu, nomor pesanan, isi pesanan, dan jumlah yang dibayar.",
            },
            {
              term: "Kurir",
              value:
                "Wahana, J&T, atau JNE, sesuai pilihanmu. Menerima nama, nomor HP, dan alamat penerima yang tertulis di paket.",
            },
            {
              term: "Google",
              value:
                "Hanya kalau kamu memilih masuk dengan Google. Google memberi tahu kami nama, email, dan foto profilmu.",
            },
            {
              term: "WhatsApp",
              value:
                "Saat kamu menekan tombol WhatsApp, percakapan berlangsung di aplikasi WhatsApp dan mengikuti kebijakan WhatsApp.",
            },
            {
              term: "Server",
              value:
                "Penyedia server tempat website dan datanya dijalankan, sebagai tempat penyimpanan.",
            },
          ]}
        />
        <p>
          Di luar itu, data hanya diberikan kalau diwajibkan oleh hukum yang
          berlaku.
        </p>
      </>
    ),
  },
  {
    id: "cookie",
    title: "4. Cookie dan penyimpanan di perangkat",
    body: (
      <>
        <ul>
          <li>
            <strong>Satu cookie sesi.</strong> Menjaga kamu tetap masuk. Cookie
            ini tidak bisa dibaca skrip di halaman, berlaku sekitar 24 jam, dan
            dihapus saat kamu keluar.
          </li>
          <li>
            <strong>Pilihan mode terang atau gelap.</strong> Disimpan di
            browsermu supaya tampilan tidak berubah di kunjungan berikutnya.
          </li>
          <li>
            <strong>Catatan sementara saat masuk.</strong> Supaya kamu kembali
            ke halaman yang tadi dibuka. Hilang saat tab ditutup.
          </li>
        </ul>
        <p>
          Website ini tidak memasang cookie iklan, pelacak, atau alat analitik
          pihak ketiga. Halaman DOKU dan WhatsApp memakai cookie mereka sendiri.
        </p>
      </>
    ),
  },
  {
    id: "lama-simpan",
    title: "5. Berapa lama data disimpan",
    body: (
      <p>
        Data akun disimpan selama akunmu masih ada. Data pesanan dan pembayaran
        disimpan sebagai catatan transaksi toko, selama diperlukan untuk
        pembukuan dan kewajiban hukum.
      </p>
    ),
  },
  {
    id: "keamanan",
    title: "6. Keamanan",
    body: (
      <>
        <ul>
          <li>Kata sandi disimpan dalam bentuk teracak.</li>
          <li>
            Tanda masukmu disimpan di cookie yang tidak bisa dibaca skrip, bukan
            di penyimpanan browser.
          </li>
          <li>Data pesanan hanya bisa dibuka olehmu dan oleh staf toko.</li>
        </ul>
        <p>
          Tidak ada sistem yang sepenuhnya aman. Kalau terjadi kebocoran yang
          menyangkut datamu, kami akan memberi tahu kamu.
        </p>
      </>
    ),
  },
  {
    id: "hak",
    title: "7. Hakmu atas datamu",
    body: (
      <>
        <p>
          Sesuai Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data
          Pribadi, kamu berhak:
        </p>
        <ul>
          <li>menanyakan data apa yang kami simpan tentangmu;</li>
          <li>meminta data yang keliru diperbaiki;</li>
          <li>meminta akunmu ditutup dan datamu dihapus.</li>
        </ul>
        <p>
          Sampaikan permintaanmu lewat WhatsApp toko, dan sebutkan email akunmu.
          Catatan pesanan dan pembayaran yang wajib kami simpan tetap disimpan
          seperlunya.
        </p>
      </>
    ),
  },
  {
    id: "perubahan",
    title: "8. Perubahan kebijakan",
    body: (
      <p>
        Kebijakan ini bisa diperbarui, misalnya kalau ada fitur baru. Tanggal di
        bagian atas halaman menunjukkan versi terakhir.
      </p>
    ),
  },
  {
    id: "kontak",
    title: "9. Kontak",
    body: (
      <p>
        Pertanyaan soal privasi bisa disampaikan lewat WhatsApp toko. Cara
        menghubungi kami ada di halaman <Link href="/kontak">Kontak</Link>.
      </p>
    ),
  },
];

export default function KebijakanPrivasiPage() {
  return (
    <InfoPage
      title={
        <>
          Kebijakan{" "}
          <em className="font-light text-gold-accent-soft">privasi</em>.
        </>
      }
      lede="Halaman ini menjelaskan data apa yang kami simpan saat kamu memakai website Station Parfume, untuk apa data itu dipakai, dan pilihan yang kamu punya."
      updated="7 Desember 2026"
    >
      <InfoDocument sections={SECTIONS} />
      <InfoAsk
        whatsappHref={whatsappUrl(
          "Halo Station Parfume, saya mau tanya soal data pribadi saya.",
        )}
        link={{ href: "/syarat-ketentuan", label: "Baca syarat dan ketentuan" }}
      />
    </InfoPage>
  );
}
