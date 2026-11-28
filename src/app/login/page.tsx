import type { Metadata } from "next";
import Link from "next/link";

import Typography from "@/components/shared/typography";
import { LoginForm } from "@/features/auth/login-form";
import { returnQuery } from "@/features/auth/return-to";

export const metadata: Metadata = {
  title: "Masuk",
  robots: { index: false },
};

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const query = returnQuery(await searchParams);

  return (
    <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center gap-8 px-6 py-16">
      <section className="space-y-2">
        <Typography as="h1" variant="heading" size="4xl">
          Masuk
        </Typography>

        <Typography className="text-muted-foreground">
          Pakai email dan kata sandi kamu, atau lanjut dengan Google.
        </Typography>
      </section>

      <LoginForm />

      <Typography className="text-muted-foreground">
        Belum punya akun?{" "}
        <Link
          href={`/daftar${query}`}
          className="text-foreground underline underline-offset-4 hover:text-gold-accent"
        >
          Daftar
        </Link>
      </Typography>
    </div>
  );
}
