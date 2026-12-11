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

import { newStaffSchema, type NewStaffValues } from "../api";

export const NEW_STAFF_START_ID = "akun-staf-nama";

type NewStaffFormProps = {
  pending?: boolean;
  errorMessage?: string | null;
  onSubmit: (values: NewStaffValues) => void;
  onClose: () => void;
};

export default function NewStaffForm({
  pending = false,
  errorMessage,
  onSubmit,
  onClose,
}: NewStaffFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewStaffValues>({
    resolver: zodResolver(newStaffSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  return (
    <FormBox
      title="Tambah admin"
      description="Admin bisa mengurus pesanan, stok, produk, dan akun pembeli. Akun staf hanya bisa dikelola pemilik."
    >
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup>
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor={NEW_STAFF_START_ID}>Nama</FieldLabel>
            <Input
              id={NEW_STAFF_START_ID}
              autoComplete="off"
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </Field>
          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor="akun-staf-email">Email</FieldLabel>
            <Input
              id="akun-staf-email"
              type="email"
              inputMode="email"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              aria-invalid={!!errors.email}
              aria-describedby="akun-staf-email-hint"
              {...register("email")}
            />
            <FieldDescription id="akun-staf-email-hint">
              Dipakai untuk masuk ke halaman staf.
            </FieldDescription>
            {errors.email && <FieldError>{errors.email.message}</FieldError>}
          </Field>
          <Field data-invalid={!!errors.password}>
            <FieldLabel htmlFor="akun-staf-sandi">Kata sandi</FieldLabel>
            <Input
              id="akun-staf-sandi"
              type="text"
              autoComplete="off"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={!!errors.password}
              aria-describedby="akun-staf-sandi-hint"
              {...register("password")}
            />
            <FieldDescription id="akun-staf-sandi-hint">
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
            submitLabel="Tambah admin"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
