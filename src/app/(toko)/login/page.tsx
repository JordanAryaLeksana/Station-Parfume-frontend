import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import Typography from "@/components/shared/typography";
import {
  AuthSwitchLink,
  KeepReturnLink,
} from "@/features/auth/keep-return-link";
import { LoginForm } from "@/features/auth/login-form";
import { googleLoginEnabled } from "@/features/auth/session";

export const metadata: Metadata = {
  title: "Masuk",
  robots: { index: false },
};

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Masuk
      </Typography>

      <Suspense fallback={<SignIn google={false} />}>
        <SignInWithGoogle />
      </Suspense>

      <Typography
        variant="body"
        className="mt-8 max-w-md text-muted-foreground"
      >
        Belum punya akun?{" "}
        <Suspense
          fallback={<AuthSwitchLink href="/daftar">Daftar</AuthSwitchLink>}
        >
          <KeepReturnLink href="/daftar" searchParams={searchParams}>
            Daftar
          </KeepReturnLink>
        </Suspense>
      </Typography>
    </div>
  );
}

function SignIn({ google }: { google: boolean }) {
  return (
    <>
      <Typography variant="body" className="mt-4 text-muted-foreground">
        {google
          ? "Pakai email dan kata sandi kamu, atau lanjut dengan Google."
          : "Pakai email dan kata sandi kamu."}
      </Typography>

      <div className="mt-10 max-w-md">
        <LoginForm google={google} />
      </div>
    </>
  );
}

async function SignInWithGoogle() {
  await connection();

  return <SignIn google={await googleLoginEnabled()} />;
}
