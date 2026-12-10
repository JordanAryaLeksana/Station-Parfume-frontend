import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";

import Typography from "@/components/shared/typography";
import { ForgotPasswordForm } from "@/features/auth/forgot-password-form";
import { AuthSwitchLink } from "@/features/auth/keep-return-link";
import { ResetByWhatsApp } from "@/features/auth/reset-by-whatsapp";
import { passwordResetByEmail } from "@/features/auth/session";

export const metadata: Metadata = {
  title: "Lupa kata sandi",
  robots: { index: false },
};

export default function LupaPasswordPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Lupa kata sandi
      </Typography>

      <Suspense
        fallback={
          <Typography
            role="status"
            variant="body"
            className="mt-4 text-muted-foreground"
          >
            Memuat…
          </Typography>
        }
      >
        <ForgotPassword />
      </Suspense>

      <Typography
        variant="body"
        className="mt-8 max-w-md text-muted-foreground"
      >
        Sudah ingat kata sandimu?{" "}
        <AuthSwitchLink href="/login">Masuk</AuthSwitchLink>
      </Typography>
    </div>
  );
}

async function ForgotPassword() {
  await connection();
  const byEmail = await passwordResetByEmail();

  return (
    <>
      <Typography variant="body" className="mt-4 text-muted-foreground">
        {byEmail
          ? "Tulis email akunmu. Kami kirim tautan untuk membuat kata sandi baru. Akun yang masuk dengan Google tidak memakai kata sandi."
          : "Untuk sementara, kata sandi baru dibuatkan oleh tim kami lewat WhatsApp. Akun yang masuk dengan Google tidak memakai kata sandi."}
      </Typography>
      <div className="mt-10 max-w-md">
        {byEmail ? <ForgotPasswordForm /> : <ResetByWhatsApp />}
      </div>
    </>
  );
}
