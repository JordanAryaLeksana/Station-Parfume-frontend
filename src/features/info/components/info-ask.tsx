import Link from "next/link";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";

export default function InfoAsk({
  whatsappHref,
  link,
}: {
  whatsappHref: string | null;
  link: { href: string; label: string };
}) {
  return (
    <aside
      aria-labelledby="tanya-judul"
      className="mt-16 flex flex-col gap-8 border-t border-border pt-10 min-[980px]:mt-24 min-[980px]:flex-row min-[980px]:items-end min-[980px]:justify-between min-[980px]:pt-12"
    >
      <div>
        <Typography as="h2" id="tanya-judul" variant="title">
          Belum ketemu{" "}
          <em className="font-light text-gold-accent-soft">jawabannya</em>?
        </Typography>
        <Typography
          variant="body"
          className="mt-3 max-w-[46ch] text-muted-foreground"
        >
          {whatsappHref
            ? "Tanya langsung ke peracik kami lewat WhatsApp. Sebutkan nomor pesananmu kalau pertanyaannya soal pesanan."
            : "Jawaban lain mungkin ada di halaman berikut."}
        </Typography>
      </div>
      <div className="flex flex-wrap gap-3">
        {whatsappHref && (
          <Button asChild size="atelier">
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
              Tanya di WhatsApp
              <span className="sr-only"> (buka di tab baru)</span>
            </a>
          </Button>
        )}
        <Button asChild variant="line" size="atelier">
          <Link href={link.href}>{link.label}</Link>
        </Button>
      </div>
    </aside>
  );
}
