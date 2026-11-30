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
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Masuk
      </Typography>
      <Typography variant="body" className="mt-4 text-muted-foreground">
        Pakai email dan kata sandi kamu, atau lanjut dengan Google.
      </Typography>

      <div className="mt-10 max-w-md">
        <LoginForm />

        <Typography variant="body" className="mt-8 text-muted-foreground">
          Belum punya akun?{" "}
          <Link
            href={`/daftar${query}`}
            className="text-foreground underline underline-offset-4 hover:text-gold-accent"
          >
            Daftar
          </Link>
        </Typography>
      </div>
    </div>
  );
}
