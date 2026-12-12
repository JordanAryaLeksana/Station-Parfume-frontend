import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import Typography from "@/components/shared/typography";
import {
  AuthSwitchLink,
  KeepReturnLink,
} from "@/features/auth/keep-return-link";
import { RegisterForm } from "@/features/auth/register-form";
import { googleLoginEnabled } from "@/features/auth/session";

export const metadata: Metadata = {
  title: "Daftar",
  robots: { index: false },
};

export default function DaftarPage({ searchParams }: PageProps<"/daftar">) {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Daftar
      </Typography>
      <Typography variant="body" className="mt-4 text-muted-foreground">
        Buat akun untuk menyimpan isi tas dan memesan.
      </Typography>

      <div className="mt-10 max-w-md">
        <Suspense fallback={<RegisterForm google={false} />}>
          <RegisterWithGoogle />
        </Suspense>

        <Typography variant="body" className="mt-8 text-muted-foreground">
          Sudah punya akun?{" "}
          <Suspense
            fallback={<AuthSwitchLink href="/login">Masuk</AuthSwitchLink>}
          >
            <KeepReturnLink href="/login" searchParams={searchParams}>
              Masuk
            </KeepReturnLink>
          </Suspense>
        </Typography>
      </div>
    </div>
  );
}

async function RegisterWithGoogle() {
  await connection();

  return <RegisterForm google={await googleLoginEnabled()} />;
}
