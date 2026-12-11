"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { FormBox, FormButtons } from "@/components/shared/form-box";
import Typography from "@/components/shared/typography";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { passwordSchema, type PasswordValues } from "../api";

export const PASSWORD_START_ID = "akun-sandi-baru";

type PasswordFormProps = {
  name: string;
  pending?: boolean;
  errorMessage?: string | null;
  onSubmit: (password: string) => void;
  onClose: () => void;
};

export default function PasswordForm({
  name,
  pending = false,
  errorMessage,
  onSubmit,
  onClose,
}: PasswordFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordValues>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { password: "" },
  });

  return (
    <FormBox
      title={`Kata sandi baru untuk ${name}`}
      description="Begitu disimpan, kata sandi lama tidak berlaku dan akun ini keluar dari semua perangkat. Pemilik akun masuk lagi dengan kata sandi baru."
      className="mt-0"
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) => onSubmit(values.password))}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor={PASSWORD_START_ID}>Kata sandi baru</FieldLabel>
            <Input
              id={PASSWORD_START_ID}
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={!!errors.password}
              aria-describedby="akun-sandi-baru-hint"
              {...register("password")}
            />
            <FieldDescription id="akun-sandi-baru-hint">
              Paling sedikit 8 karakter. Catat dulu sebelum menyimpan: setelah
              disimpan, kata sandi ini tidak ditampilkan lagi.
            </FieldDescription>
            {errors.password && (
              <FieldError>{errors.password.message}</FieldError>
            )}
          </Field>
          {errorMessage && (
            <Typography
              role="alert"
              variant="caption"
              className="text-destructive"
            >
              {errorMessage}
            </Typography>
          )}
          <FormButtons
            pending={pending}
            submitLabel="Simpan kata sandi"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
