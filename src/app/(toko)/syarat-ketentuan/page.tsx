import type { Metadata } from "next";
import Link from "next/link";

import InfoAsk from "@/features/info/components/info-ask";
import InfoDocument from "@/features/info/components/info-document";
import InfoPage from "@/features/info/components/info-page";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Syarat dan ketentuan",
  description:
    "Ketentuan memakai website Station Parfume dan memesan di sini: akun, harga, pembayaran, pengiriman, pembatalan, dan pemakaian produk.",
  alternates: { canonical: "/syarat-ketentuan" },
};

const SECTIONS = [
  {
    id: "umum",
    title: "1. Tentang ketentuan ini",
    body: (
      <>
        <p>
          Website ini dikelola oleh Station Parfume, atelier racik parfum di
          Karawang, Jawa Barat. Dengan membuat akun atau memesan di sini, kamu
          menyetujui ketentuan di halaman ini.
        </p>
        <p>
          Tiga halaman lain menjadi bagian dari ketentuan ini:{" "}
          <Link href="/pengiriman">Pengiriman</Link>,{" "}
          <Link href="/pengembalian">Pembatalan dan pengembalian</Link>, dan{" "}
          <Link href="/kebijakan-privasi">Kebijakan privasi</Link>.
        </p>
      </>
    ),
  },
  {
    id: "akun",
    title: "2. Akun",
    body: (
      <>
        <p>
          Untuk memakai tas dan memesan, kamu perlu masuk dengan email dan kata
          sandi, atau dengan akun Google.
        </p>
        <ul>
          <li>Isi nama, email, dan data penerima dengan benar.</li>
          <li>
            Jaga kata sandimu. Pesanan yang dibuat dari akunmu dianggap dibuat
            olehmu.
          </li>
          <li>
            Kalau usiamu di bawah 18 tahun, pesanlah dengan izin orang tua atau
            walimu.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "produk",
    title: "3. Produk dan racikan",
    body: (
      <>
        <p>
          Setiap parfum diracik setelah pesanannya dibayar. Wangi, ukuran (20,
          30, atau 50 ml), dan racikannya (murni atau campur) mengikuti
          pilihanmu saat memesan.
        </p>
        <ul>
          <li>
            Semua wangi di website ini racikan Station Parfume sendiri. Nama
            parfum atau merek lain pada sebuah wangi, termasuk tulisan “Inspired
            by”, menunjukkan acuan wanginya. Station Parfume tidak berafiliasi
            dengan pemilik merek tersebut.
          </li>
          <li>
            Keterangan aroma membantu menggambarkan wanginya. Kesan wangi di
            kulit tiap orang bisa berbeda.
          </li>
          <li>
            Foto menunjukkan botol Station Parfume, dan botol itulah yang kamu
            terima. Warna di layar bisa sedikit berbeda dari aslinya. Foto botol
            parfum lain di samping tulisan “Inspired by” menunjukkan acuan
            wanginya.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "harga",
    title: "4. Harga",
    body: (
      <>
        <p>
          Harga parfum dihitung dari tarif per ml dikali ukuran, ditambah harga
          botol. Rinciannya tampil di nota racik pada halaman setiap wangi.
          Semua harga dalam Rupiah dan belum termasuk ongkir.
        </p>
        <p>
          Harga bisa berubah sewaktu-waktu. Pesanan yang sudah dibuat tetap
          memakai harga saat pesanan itu dibuat. Kalau harga berubah ketika kamu
          sedang checkout, website memberi tahu sebelum pesanan dibuat.
        </p>
      </>
    ),
  },
  {
    id: "pembayaran",
    title: "5. Pemesanan dan pembayaran",
    body: (
      <>
        <p>
          Pesanan dibuat saat kamu menekan “Bayar sekarang” di checkout.
          Pembayaran diproses oleh DOKU, dengan QRIS, virtual account, atau
          e-wallet.
        </p>
        <ul>
          <li>
            Pembayaran ditunggu paling lambat 24 jam setelah pesanan dibuat.
            Lewat dari itu, pesanan batal otomatis.
          </li>
          <li>Pesanan mulai dikerjakan setelah pembayarannya diterima.</li>
          <li>
            Satu barang bisa dipesan paling banyak 20 buah dalam satu pesanan.
            Untuk jumlah lebih banyak, hubungi toko lewat WhatsApp.
          </li>
          <li>
            Kalau pesanan yang sudah dibayar ternyata tidak bisa kami penuhi,
            dananya dikembalikan penuh.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "pengiriman",
    title: "6. Pengiriman",
    body: (
      <>
        <p>
          Website hanya menagih harga barang. Cara terima kamu pilih saat
          checkout: Wahana (gratis ongkir untuk wilayah tertentu), J&T atau JNE
          (ongkir dibayar tunai ke kurir saat paket tiba), diantar toko di
          Kabupaten Karawang, atau ambil sendiri di toko.
        </p>
        <p>
          Memilih J&T atau JNE berarti kamu setuju membayar ongkirnya ke kurir.
          Rinciannya ada di halaman <Link href="/pengiriman">Pengiriman</Link>.
        </p>
      </>
    ),
  },
  {
    id: "pembatalan",
    title: "7. Pembatalan dan pengembalian",
    body: (
      <>
        <p>
          Pesanan yang belum dibayar bisa kamu batalkan sendiri. Parfum yang
          sudah diracik tidak bisa dikembalikan karena berubah pikiran. Barang
          yang rusak atau tidak sesuai pesanan kami bereskan dengan kirim ulang
          atau pengembalian dana.
        </p>
        <p>
          Paket yang ditolak atau tidak dibayar ongkirnya kembali ke toko, lalu
          dikirim ulang setelah ongkirnya dibayar, atau dananya dikembalikan
          setelah dipotong ongkir pergi-pulang. Rinciannya ada di halaman{" "}
          <Link href="/pengembalian">Pembatalan dan pengembalian</Link>.
        </p>
      </>
    ),
  },
  {
    id: "pemakaian",
    title: "8. Pemakaian produk",
    body: (
      <ul>
        <li>Parfum hanya untuk pemakaian luar.</li>
        <li>Jauhkan dari api, mata, dan jangkauan anak-anak.</li>
        <li>
          Kalau kulitmu sensitif, coba sedikit dulu. Hentikan pemakaian kalau
          timbul iritasi.
        </li>
      </ul>
    ),
  },
  {
    id: "website",
    title: "9. Pemakaian website",
    body: (
      <>
        <p>Saat memakai website ini, kamu setuju untuk tidak:</p>
        <ul>
          <li>memakai akun orang lain atau memesan dengan data palsu;</li>
          <li>mengganggu atau mencoba membobol sistem website;</li>
          <li>
            menyalin isi website untuk tujuan komersial tanpa izin tertulis.
          </li>
        </ul>
        <p>
          Akun yang dipakai untuk hal-hal itu bisa kami tutup, dan pesanannya
          bisa kami batalkan.
        </p>
      </>
    ),
  },
  {
    id: "merek",
    title: "10. Nama, logo, dan isi website",
    body: (
      <p>
        Nama dan logo Station Parfume, juga foto dan tulisan di website ini,
        adalah milik Station Parfume. Semuanya tidak boleh dipakai ulang tanpa
        izin tertulis.
      </p>
    ),
  },
  {
    id: "tanggung-jawab",
    title: "11. Kesalahan dan gangguan",
    body: (
      <p>
        Kami berusaha menjaga website ini tetap bisa dibuka dan isinya benar,
        tetapi gangguan teknis dan salah tulis bisa terjadi. Kalau ada kesalahan
        harga atau keterangan produk, kami perbaiki secepatnya dan mengabarimu
        kalau pesananmu terdampak.
      </p>
    ),
  },
  {
    id: "perubahan",
    title: "12. Perubahan ketentuan",
    body: (
      <p>
        Ketentuan ini bisa diperbarui. Tanggal di bagian atas halaman
        menunjukkan versi terakhir. Setiap pesanan mengikuti ketentuan yang
        berlaku saat pesanan itu dibuat.
      </p>
    ),
  },
  {
    id: "hukum",
    title: "13. Hukum dan penyelesaian masalah",
    body: (
      <p>
        Ketentuan ini mengikuti hukum Republik Indonesia. Kalau ada masalah
        dengan pesananmu, hubungi kami dulu lewat WhatsApp. Kami mengutamakan
        penyelesaian dengan musyawarah.
      </p>
    ),
  },
  {
    id: "kontak",
    title: "14. Kontak",
    body: (
      <p>
        Pertanyaan tentang ketentuan ini bisa disampaikan lewat WhatsApp toko.
        Cara menghubungi kami ada di halaman <Link href="/kontak">Kontak</Link>.
      </p>
    ),
  },
];

export default function SyaratKetentuanPage() {
  return (
    <InfoPage
      title={
        <>
          Syarat dan{" "}
          <em className="font-light text-gold-accent-soft">ketentuan</em>.
        </>
      }
      lede="Ketentuan ini berlaku saat kamu memakai website Station Parfume dan memesan di sini. Kami menulisnya sesederhana mungkin supaya mudah dipahami."
      updated="7 Desember 2026"
    >
      <InfoDocument sections={SECTIONS} />
      <InfoAsk
        whatsappHref={whatsappUrl(
          "Halo Station Parfume, saya mau tanya soal syarat dan ketentuan.",
        )}
        link={{ href: "/kebijakan-privasi", label: "Baca kebijakan privasi" }}
      />
    </InfoPage>
  );
}
