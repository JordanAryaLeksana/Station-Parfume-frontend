"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { getHttpErrorDetails } from "@/lib/axios";
import { useHydrated } from "@/lib/use-hydrated";

import {
  registerSchema,
  startOAuthLogin,
  useRegister,
  type RegisterInput,
} from "./api";
import { readReturnTo, savePendingReturn } from "./return-to";
import { useFinishLogin } from "./use-finish-login";

function registerErrorMessage(error: unknown): string {
  const { status } = getHttpErrorDetails(error);

  if (status === 409) {
    return "Email ini sudah terdaftar. Silakan masuk.";
  }
  if (status === 400) {
    return "Periksa lagi nama, email, dan kata sandi kamu.";
  }
  if (status === 429) {
    return "Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.";
  }
  return "Gagal mendaftar. Coba lagi sebentar lagi.";
}

export function RegisterForm({ google }: { google: boolean }) {
  const finishLogin = useFinishLogin();
  const hydrated = useHydrated();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const signUp = useRegister({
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
        onSubmit={handleSubmit((values) => signUp.mutate(values))}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="register-name">Nama</FieldLabel>

            <Input
              id="register-name"
              autoComplete="name"
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "register-name-error" : undefined}
              {...register("name")}
            />

            {errors.name && (
              <FieldError id="register-name-error">
                {errors.name.message}
              </FieldError>
            )}
          </Field>

          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="register-email">Email</FieldLabel>

            <Input
              id="register-email"
              type="email"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={
                errors.email ? "register-email-error" : undefined
              }
              {...register("email")}
            />

            {errors.email && (
              <FieldError id="register-email-error">
                {errors.email.message}
              </FieldError>
            )}
          </Field>

          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor="register-password">Kata sandi</FieldLabel>

            <Input
              id="register-password"
              type="password"
              autoComplete="new-password"
              aria-invalid={!!errors.password}
              aria-describedby={
                errors.password
                  ? "register-password-error"
                  : "register-password-hint"
              }
              {...register("password")}
            />

            {errors.password ? (
              <FieldError id="register-password-error">
                {errors.password.message}
              </FieldError>
            ) : (
              <FieldDescription id="register-password-hint">
                Minimal 8 karakter.
              </FieldDescription>
            )}
          </Field>

          <Button
            type="submit"
            size="atelier"
            disabled={!hydrated || signUp.isPending}
            className={hydrated ? undefined : "disabled:opacity-100"}
          >
            {signUp.isPending ? "Memproses…" : "Daftar"}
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

      {signUp.isError && (
        <p role="alert" className="text-sm text-destructive">
          {registerErrorMessage(signUp.error)}
        </p>
      )}
    </section>
  );
}
