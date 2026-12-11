"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { flushSync } from "react-dom";
import { useForm } from "react-hook-form";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getHttpErrorDetails } from "@/lib/axios";
import { useHydrated } from "@/lib/use-hydrated";

import {
  forgotPasswordSchema,
  useRequestPasswordReset,
  type ForgotPasswordInput,
} from "./api";
import { ResetByWhatsApp } from "./reset-by-whatsapp";

const EMAIL_ID = "lupa-email";

function focusNode(node: HTMLElement | null) {
  node?.focus();
}

function forgotErrorMessage(error: unknown): string {
  const { status } = getHttpErrorDetails(error);

  if (status === 400) {
    return "Masukkan alamat email yang benar.";
  }
  if (status === 429) {
    return "Terlalu banyak permintaan. Tunggu beberapa menit, lalu coba lagi.";
  }
  return "Tautan gagal dikirim. Coba lagi sebentar lagi.";
}

export function ForgotPasswordForm() {
  const hydrated = useHydrated();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const request = useRequestPasswordReset();
  const [sentTo, setSentTo] = useState<string | null>(null);

  if (getHttpErrorDetails(request.error).status === 503) {
    return (
      <div ref={focusNode} tabIndex={-1} className="space-y-6 outline-none">
        <Typography role="alert" variant="body" className="text-destructive">
          Pengiriman email sedang tidak aktif.
        </Typography>
        <ResetByWhatsApp />
      </div>
    );
  }

  if (sentTo !== null) {
    return (
      <div
        ref={focusNode}
        role="status"
        tabIndex={-1}
        className="flex flex-col gap-6 outline-none"
      >
        <Typography variant="body">
          Kalau {sentTo} terdaftar, tautan untuk membuat kata sandi baru sudah
          dikirim ke email itu. Tautannya berlaku 30 menit.
        </Typography>
        <Typography variant="body" className="text-muted-foreground">
          Belum masuk? Periksa folder spam. Tautan baru bisa diminta 2 menit
          setelah yang sebelumnya. Akun staf tidak dikirimi tautan: minta
          pemilik toko membuat kata sandi baru.
        </Typography>
        <Button
          type="button"
          variant="line"
          size="atelier"
          onClick={() => {
            flushSync(() => setSentTo(null));
            document.getElementById(EMAIL_ID)?.focus();
          }}
        >
          Kirim lagi
        </Button>
      </div>
    );
  }

  return (
    <section className="space-y-5">
      <form
        noValidate
        method="post"
        onSubmit={handleSubmit((values) =>
          request.mutate(values, { onSuccess: () => setSentTo(values.email) }),
        )}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor={EMAIL_ID}>Email</FieldLabel>

            <Input
              id={EMAIL_ID}
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? `${EMAIL_ID}-error` : undefined}
              {...register("email")}
            />

            {errors.email && (
              <FieldError id={`${EMAIL_ID}-error`}>
                {errors.email.message}
              </FieldError>
            )}
          </Field>

          <Button
            type="submit"
            size="atelier"
            disabled={!hydrated || request.isPending}
            className={hydrated ? undefined : "disabled:opacity-100"}
          >
            {request.isPending ? "Mengirim…" : "Kirim tautan"}
          </Button>
        </FieldGroup>
      </form>

      {request.isError && (
        <p role="alert" className="text-sm text-destructive">
          {forgotErrorMessage(request.error)}
        </p>
      )}
    </section>
  );
}
