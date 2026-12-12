"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getHttpErrorDetails } from "@/lib/axios";
import { useHydrated } from "@/lib/use-hydrated";

import { loginSchema, startOAuthLogin, useLogin, type LoginInput } from "./api";
import { readReturnTo, savePendingReturn } from "./return-to";
import { useFinishLogin } from "./use-finish-login";

function loginErrorMessage(error: unknown): string {
  const { status } = getHttpErrorDetails(error);

  if (status === 401) {
    return "Email atau kata sandi salah.";
  }
  if (status === 429) {
    return "Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.";
  }
  return "Gagal masuk. Coba lagi sebentar lagi.";
}

export function LoginForm({ google }: { google: boolean }) {
  const finishLogin = useFinishLogin();
  const hydrated = useHydrated();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const login = useLogin({
    mutationConfig: {
      onSuccess: async (session) => {
        reset();
        await finishLogin(readReturnTo(window.location.search), session);
      },
    },
  });

  function continueWithGoogle() {
    savePendingReturn(readReturnTo(window.location.search));
    startOAuthLogin("google");
  }

  return (
    <section className="space-y-5">
      <form
        noValidate
        method="post"
        onSubmit={handleSubmit((values) => login.mutate(values))}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="login-email">Email</FieldLabel>

            <Input
              id="login-email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              {...register("email")}
            />

            {errors.email && (
              <FieldError id="login-email-error">
                {errors.email.message}
              </FieldError>
            )}
          </Field>

          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor="login-password">Kata sandi</FieldLabel>

            <Input
              id="login-password"
              type="password"
              autoComplete="current-password"
              aria-invalid={!!errors.password}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              {...register("password")}
            />

            {errors.password && (
              <FieldError id="login-password-error">
                {errors.password.message}
              </FieldError>
            )}
          </Field>

          <p className="text-sm">
            <Link
              href="/lupa-password"
              className="text-foreground underline underline-offset-4 hover:text-gold-accent"
            >
              Lupa kata sandi?
            </Link>
          </p>

          <Button
            type="submit"
            size="atelier"
            disabled={!hydrated || login.isPending}
            className={hydrated ? undefined : "disabled:opacity-100"}
          >
            {login.isPending ? "Memproses…" : "Masuk"}
          </Button>

          {google && (
            <>
              <FieldSeparator>atau</FieldSeparator>

              <Button
                type="button"
                variant="line"
                size="atelier"
                onClick={continueWithGoogle}
              >
                Lanjut dengan Google
              </Button>
            </>
          )}
        </FieldGroup>
      </form>

      {login.isError && (
        <p role="alert" className="text-sm text-destructive">
          {loginErrorMessage(login.error)}
        </p>
      )}
    </section>
  );
}
