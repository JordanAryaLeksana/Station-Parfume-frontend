import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import Logo from "@/components/shared/logo";
import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { AROMAS } from "@/features/catalog/aroma";
import { ATELIER_PHOTO } from "@/features/catalog/aroma-photos";
import { HOME_PHOTOS } from "@/features/home/photos";
import InfoPage from "@/features/info/components/info-page";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Cerita kami",
  description:
    "Station Parfume adalah atelier racik parfum di Karawang, meracik sejak 2010. Setiap botol diracik per ml setelah dipesan, murni atau campur.",
  alternates: { canonical: "/tentang" },
};

const PRINCIPLES = [
  {
    title: "Diracik setelah dipesan",
    body: "Botolmu baru diracik setelah pembayaran diterima. Tidak ada yang diambil dari stok lama.",
  },
  {
    title: "Harga dihitung terbuka",
    body: "Tarif per ml dikali ukuran, ditambah harga botol. Rinciannya tampil di nota racik sebelum kamu membayar.",
  },
  {
    title: "Kamu yang memilih",
    body: "Ada tiga ukuran, yaitu 20, 30, dan 50 ml, dan dua racikan: murni (bibit) yang pekat, atau campur (parfum) yang siap disemprot.",
  },
  {
    title: "Terbuka soal acuan wangi",
    body: "Banyak wangi kami terinspirasi dari parfum yang sudah dikenal, dan itu kami tulis terang-terangan: “Inspired by”. Isinya kami racik sendiri setelah kamu memesan.",
  },
];

export default function TentangPage() {
  const photo = HOME_PHOTOS.mejaRacik ?? ATELIER_PHOTO.src;
  const askHref = whatsappUrl(
    "Halo Station Parfume, saya mau tanya soal wangi.",
  );

  return (
    <InfoPage
      title={
        <>
          Atelier racik dari{" "}
          <em className="font-light text-gold-accent-soft">Karawang</em>.
        </>
      }
      lede="Station Parfume meracik parfum sejak 2010. Setiap botol baru diracik setelah kamu memesan, dengan wangi, ukuran, dan racikan yang kamu pilih sendiri."
    >
      <section
        aria-labelledby="pesanan-judul"
        className="mt-14 grid items-center gap-12 min-[980px]:mt-20 min-[980px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] min-[980px]:gap-20"
      >
        <figure className="mx-auto w-full max-w-md min-[980px]:mx-0">
          <div className="bg-white p-3 pb-8 ring-1 ring-border dark:bg-cream dark:ring-0">
            <Image
              src={photo}
              alt="Botol-botol Station Parfume di atas nampan kayu, dengan bunga kamboja, kayu manis, bunga lawang, dan blueberry"
              sizes="(min-width: 980px) 448px, 100vw"
              placeholder="blur"
              className="aspect-4/5 w-full object-cover"
            />
          </div>
          <Typography
            as="figcaption"
            variant="caption"
            className="mt-3 text-muted-foreground"
          >
            Meja racik Station Parfume, Karawang.
          </Typography>
        </figure>

        <div>
          <Typography as="h2" id="pesanan-judul" variant="title">
            Diracik per{" "}
            <em className="font-light text-gold-accent-soft">pesanan</em>.
          </Typography>
          <Typography variant="body" className="mt-5 text-muted-foreground">
            Station Parfume adalah atelier racik: tempat parfum ditakar dan
            diracik untuk setiap pesanan. Kami meracik dari Karawang, Jawa
            Barat, sejak 2010.
          </Typography>
          <Typography variant="body" className="mt-4 text-muted-foreground">
            Kamu memilih wanginya, menakar ukurannya, lalu menentukan
            racikannya. Setelah pesananmu dibayar, peracik menakar bibitnya per
            ml, meraciknya, lalu mengemas botolnya untukmu.
          </Typography>
          <Logo variant="badge" tone="auto" className="mt-10 w-40" />
        </div>
      </section>

      <section
        aria-labelledby="cara-judul"
        className="mt-21.5 min-[980px]:mt-32.5"
      >
        <Typography as="h2" id="cara-judul" variant="headline">
          Cara kami{" "}
          <em className="font-light text-gold-accent-soft">meracik</em>.
        </Typography>
        <dl className="mt-10 border-t border-border">
          {PRINCIPLES.map((principle) => (
            <div
              key={principle.title}
              className="grid gap-2 border-b border-border py-6 min-[980px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] min-[980px]:gap-20 min-[980px]:py-8"
            >
              <Typography as="dt" variant="title">
                {principle.title}
              </Typography>
              <Typography
                as="dd"
                variant="body"
                className="text-muted-foreground"
              >
                {principle.body}
              </Typography>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="aroma-judul"
        className="mt-21.5 min-[980px]:mt-32.5"
      >
        <div className="grid gap-5 min-[980px]:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] min-[980px]:items-end min-[980px]:gap-20">
          <Typography as="h2" id="aroma-judul" variant="headline">
            Yang kami{" "}
            <em className="font-light text-gold-accent-soft">racik</em>.
          </Typography>
          <Typography variant="body" className="text-muted-foreground">
            Koleksi wangi kami terbagi ke {AROMAS.length} keluarga aroma, dalam
            dua grade: Regular dan Exclusive. Selain parfum, ada parfum mobil,
            souvenir pernikahan, reed diffuser, dan botol.
          </Typography>
        </div>
        <ul className="mt-10 grid grid-cols-2 border-t border-border min-[640px]:grid-cols-3 min-[980px]:grid-cols-4">
          {AROMAS.map((aroma) => (
            <li key={aroma.note} className="border-b border-border">
              <Link
                href={`/koleksi?note=${aroma.note}`}
                className="group flex flex-wrap items-baseline gap-x-2 py-4 pr-4 transition-colors hover:text-gold-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Typography as="span" variant="subtitle">
                  {aroma.label}
                </Typography>
                <Typography
                  as="span"
                  variant="accent"
                  className="text-muted-foreground group-hover:text-gold-accent"
                >
                  {aroma.indonesian}
                </Typography>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button asChild size="atelier">
            <Link href="/koleksi">Lihat semua wangi</Link>
          </Button>
          <Button asChild variant="line" size="atelier">
            <Link href="/koleksi?kind=general">Mobil & souvenir</Link>
          </Button>
        </div>
      </section>

      <section
        aria-labelledby="tanya-judul"
        className="mt-21.5 flex flex-col gap-8 border-t border-border pt-10 min-[980px]:mt-32.5 min-[980px]:flex-row min-[980px]:items-end min-[980px]:justify-between min-[980px]:pt-12"
      >
        <div>
          <Typography as="h2" id="tanya-judul" variant="title">
            Belum tahu mau wangi yang{" "}
            <em className="font-light text-gold-accent-soft">mana</em>?
          </Typography>
          <Typography
            variant="body"
            className="mt-3 max-w-[46ch] text-muted-foreground"
          >
            Ceritakan wangi yang kamu suka, atau sebutkan parfum favoritmu.
            Peracik kami bantu carikan racikan yang paling dekat.
          </Typography>
        </div>
        <div className="flex flex-wrap gap-3">
          {askHref && (
            <Button asChild size="atelier">
              <a href={askHref} target="_blank" rel="noopener noreferrer">
                Tanya peracik
                <span className="sr-only"> (WhatsApp, tab baru)</span>
              </a>
            </Button>
          )}
          <Button asChild variant="line" size="atelier">
            <Link href="/kontak">Halaman kontak</Link>
          </Button>
        </div>
      </section>
    </InfoPage>
  );
}
