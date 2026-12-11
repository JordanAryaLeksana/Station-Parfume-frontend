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

import {
  MAX_PERFUME_NAME,
  textsSchema,
  type ProductTextsPatch,
  type TextsValues,
} from "../api";
import { textsDefaults, textsPatch } from "../labels";
import type { StaffProduct } from "../types";
import PerfumeFactFields from "./perfume-fact-fields";

export const TEXTS_START_ID = "produk-teks-nama";

type TextsFormProps = {
  name: string;
  product: StaffProduct;
  pending?: boolean;
  errorMessage?: string | null;
  onSubmit: (patch: ProductTextsPatch) => void;
  onClose: () => void;
};

export default function TextsForm({
  name,
  product,
  pending = false,
  errorMessage,
  onSubmit,
  onClose,
}: TextsFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TextsValues>({
    resolver: zodResolver(textsSchema),
    defaultValues: textsDefaults(product),
  });

  return (
    <FormBox
      title={`Keterangan ${name}`}
      description="Yang tampil di kartu dan halaman parfum ini. Website mengikuti begitu disimpan."
      className="mt-0"
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit(textsPatch(product, values)),
        )}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor={TEXTS_START_ID}>Nama</FieldLabel>
            <Input
              id={TEXTS_START_ID}
              autoComplete="off"
              maxLength={MAX_PERFUME_NAME}
              aria-invalid={!!errors.name}
              aria-describedby="produk-teks-nama-hint"
              {...register("name")}
            />
            <FieldDescription id="produk-teks-nama-hint">
              Alamat halaman tidak berubah. Poster parfum tetap memakai nama
              lama sampai dibuat ulang.
            </FieldDescription>
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </Field>
          <PerfumeFactFields
            idPrefix="produk-teks"
            fields={{
              description: register("description"),
              inspiredBy: register("inspiredBy"),
              notePrimary: register("notePrimary"),
              noteSecondary: register("noteSecondary"),
              audience: register("audience"),
              occasions: register("occasions"),
            }}
            errors={errors}
          />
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
            submitLabel="Simpan keterangan"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
