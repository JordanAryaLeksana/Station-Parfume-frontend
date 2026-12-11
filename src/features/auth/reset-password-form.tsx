"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getHttpErrorDetails } from "@/lib/axios";
import { useHydrated } from "@/lib/use-hydrated";

import {
  resetPasswordSchema,
  useResetPassword,
  type ResetPasswordInput,
} from "./api";

const PASSWORD_ID = "kata-sandi-baru";

function readToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }

  return new URLSearchParams(window.location.hash.slice(1)).get("token");
}

function focusNode(node: HTMLElement | null) {
  node?.focus();
}

function resetErrorMessage(error: unknown): string {
  const { status } = getHttpErrorDetails(error);

  if (status === 400) {
    return "Kata sandi harus 8 sampai 72 karakter.";
  }
  if (status === 429) {
    return "Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.";
  }
  return "Kata sandi gagal disimpan. Coba lagi sebentar lagi.";
}

export function ResetPasswordForm() {
  const hydrated = useHydrated();
  const [token] = useState(readToken);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
    },
  });

  const save = useResetPassword();

  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  if (!hydrated) {
    return (
      <Typography
        role="status"
        variant="body"
        className="text-muted-foreground"
      >
        Memuat…
      </Typography>
    );
  }

  const spent = getHttpErrorDetails(save.error).status === 410;

  if (!token || spent) {
    return (
      <div
        ref={spent ? focusNode : undefined}
        tabIndex={-1}
        className="flex flex-col gap-6 outline-none"
      >
        <Typography variant="body" role={spent ? "alert" : undefined}>
          {spent
            ? "Tautan ini sudah tidak berlaku atau sudah dipakai. Minta tautan baru, lalu buka tautan terbaru di email."
            : "Tautan ini tidak lengkap. Buka lagi tautan di email, atau minta tautan baru."}
        </Typography>
        <Button asChild variant="line" size="atelier">
          <Link href="/lupa-password">Minta tautan baru</Link>
        </Button>
      </div>
    );
  }

  if (save.isSuccess) {
    return (
      <div
        ref={focusNode}
        role="status"
        tabIndex={-1}
        className="flex flex-col gap-6 outline-none"
      >
        <Typography variant="body">
          Kata sandi baru sudah tersimpan. Semua perangkat yang masih masuk ke
          akun ini sudah dikeluarkan.
        </Typography>
        <Button asChild size="atelier">
          <Link href="/login">Masuk</Link>
        </Button>
      </div>
    );
  }

  return (
    <section className="space-y-5">
      <form
        noValidate
        method="post"
        onSubmit={handleSubmit(({ password }) =>
          save.mutate({ token, password }),
        )}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor={PASSWORD_ID}>Kata sandi baru</FieldLabel>

            <Input
              id={PASSWORD_ID}
              type="password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              aria-describedby={
                errors.password ? `${PASSWORD_ID}-error` : `${PASSWORD_ID}-hint`
              }
              {...register("password")}
            />

            {errors.password ? (
              <FieldError id={`${PASSWORD_ID}-error`}>
                {errors.password.message}
              </FieldError>
            ) : (
              <FieldDescription id={`${PASSWORD_ID}-hint`}>
                Minimal 8 karakter.
              </FieldDescription>
            )}
          </Field>

          <Button type="submit" size="atelier" disabled={save.isPending}>
            {save.isPending ? "Menyimpan…" : "Simpan kata sandi"}
          </Button>
        </FieldGroup>
      </form>

      {save.isError && (
        <p role="alert" className="text-sm text-destructive">
          {resetErrorMessage(save.error)}
        </p>
      )}
    </section>
  );
}
