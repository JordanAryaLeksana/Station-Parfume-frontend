import type { Metadata } from "next";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { RegisterForm } from "@/features/auth/register-form";
import { returnQuery } from "@/features/auth/return-to";

export const metadata: Metadata = {
  title: "Daftar",
  robots: { index: false },
};

export default async function DaftarPage({
  searchParams,
}: PageProps<"/daftar">) {
  const query = returnQuery(await searchParams);

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-8 px-6 py-16">
      <section className="space-y-2">
        <Typography as="h1" variant="heading" size="4xl">
          Daftar
        </Typography>

        <Typography className="text-muted-foreground">
          Buat akun untuk menyimpan isi tas dan memesan.
        </Typography>
      </section>

      <RegisterForm />

      <Typography className="text-muted-foreground">
        Sudah punya akun?{" "}
        <Link
          href={`/login${query}`}
          className="text-foreground underline underline-offset-4 hover:text-gold-accent"
        >
          Masuk
        </Link>
      </Typography>
    </div>
  );
}
