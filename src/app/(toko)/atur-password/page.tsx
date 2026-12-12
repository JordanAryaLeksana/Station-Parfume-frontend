import type { Metadata } from "next";

import Typography from "@/components/shared/typography";
import { ResetPasswordForm } from "@/features/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Kata sandi baru",
  robots: { index: false },
};

export default function AturPasswordPage() {
  return (
    <div className="mx-auto w-full max-w-330 px-5 pt-8 pb-24 min-[980px]:px-10 min-[980px]:pt-12 min-[980px]:pb-32">
      <Typography as="h1" variant="headline">
        Kata sandi baru
      </Typography>
      <Typography variant="body" className="mt-4 text-muted-foreground">
        Buat kata sandi baru untuk akunmu, lalu masuk dengan kata sandi itu.
      </Typography>

      <div className="mt-10 max-w-md">
        <ResetPasswordForm />
      </div>
    </div>
  );
}
