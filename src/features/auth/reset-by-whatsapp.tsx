import Link from "next/link";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp";

export function ResetByWhatsApp() {
  const href = whatsappUrl(
    "Halo Station Parfume, saya lupa kata sandi akun saya. Email akun saya: ",
  );

  return (
    <div className="flex flex-col gap-6">
      <Typography variant="body">
        Kirim pesan dengan email akunmu. Setelah kami cek, kata sandi barunya
        kami kirim lewat WhatsApp.
      </Typography>
      {href ? (
        <Button asChild size="atelier">
          <a href={href} target="_blank" rel="noopener noreferrer">
            Minta lewat WhatsApp
            <span className="sr-only"> (buka di tab baru)</span>
          </a>
        </Button>
      ) : (
        <Typography variant="body" className="text-muted-foreground">
          Hubungi kami lewat halaman{" "}
          <Link
            href="/kontak"
            className="text-foreground underline underline-offset-4 hover:text-gold-accent"
          >
            Kontak
          </Link>
          .
        </Typography>
      )}
    </div>
  );
}
