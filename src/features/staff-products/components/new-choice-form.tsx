"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { FormBox, FormButtons } from "@/components/shared/form-box";
import Typography from "@/components/shared/typography";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { formatRupiah } from "@/lib/format";

import {
  MAX_CHOICE_LABEL,
  newChoiceSchema,
  type NewChoiceValues,
} from "../api";
import { choiceLabels, unnamedChoice } from "../labels";
import type { StaffProductDetail } from "../types";

export const EXISTING_CHOICE_ID = "pilihan-lama-nama";
export const NEW_CHOICE_ID = "pilihan-baru-nama";

type NewChoiceFormProps = {
  product: StaffProductDetail;
  pending?: boolean;
  nameError?: string | null;
  errorMessage?: string | null;
  onSubmit: (values: NewChoiceValues) => void;
  onClose: () => void;
};

export default function NewChoiceForm({
  product,
  pending = false,
  nameError,
  errorMessage,
  onSubmit,
  onClose,
}: NewChoiceFormProps) {
  const unnamed = unnamedChoice(product);
  const [schema] = useState(() => newChoiceSchema(choiceLabels(product)));
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewChoiceValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      label: "",
      sold: true,
      ...(unnamed && { existingLabel: "" }),
    },
  });
  const labelMessage = errors.label?.message ?? nameError;

  return (
    <FormBox
      title={`Pilihan baru untuk ${product.name}`}
      description={
        unnamed
          ? "Pilihan yang sudah ada diberi nama juga, supaya pembeli bisa memilih di antara keduanya. Website mengikuti begitu disimpan."
          : "Pilihan baru tampil paling akhir di halaman barang. Website mengikuti begitu disimpan."
      }
      className="mt-0"
    >
      <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
        <FieldGroup>
          {unnamed && (
            <Field data-invalid={!!errors.existingLabel}>
              <FieldLabel htmlFor={EXISTING_CHOICE_ID}>
                Nama pilihan yang sudah ada
              </FieldLabel>
              <Input
                id={EXISTING_CHOICE_ID}
                autoComplete="off"
                maxLength={MAX_CHOICE_LABEL}
                aria-invalid={!!errors.existingLabel}
                aria-describedby="pilihan-lama-nama-hint"
                {...register("existingLabel")}
              />
              <FieldDescription id="pilihan-lama-nama-hint">
                {unnamed.price === null
                  ? "Sekarang tanpa nama dan belum ada harganya."
                  : `Sekarang tanpa nama, harganya ${formatRupiah(unnamed.price)}.`}
              </FieldDescription>
              {errors.existingLabel && (
                <FieldError>{errors.existingLabel.message}</FieldError>
              )}
            </Field>
          )}
          <Field data-invalid={!!labelMessage}>
            <FieldLabel htmlFor={NEW_CHOICE_ID}>
              {unnamed ? "Nama pilihan baru" : "Nama pilihan"}
            </FieldLabel>
            <Input
              id={NEW_CHOICE_ID}
              autoComplete="off"
              maxLength={MAX_CHOICE_LABEL}
              aria-invalid={!!labelMessage}
              aria-describedby="pilihan-baru-nama-hint"
              {...register("label")}
            />
            <FieldDescription id="pilihan-baru-nama-hint">
              Pembeli memilihnya di halaman barang, misalnya “Lemon” atau “Isi
              3”.
            </FieldDescription>
            {labelMessage && <FieldError>{labelMessage}</FieldError>}
          </Field>
          <div className="grid gap-5 min-[560px]:grid-cols-2">
            <Field data-invalid={!!errors.price}>
              <FieldLabel htmlFor="pilihan-baru-harga">Harga, Rp</FieldLabel>
              <Input
                id="pilihan-baru-harga"
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                autoComplete="off"
                aria-invalid={!!errors.price}
                className="tabular-nums"
                {...register("price", {
                  setValueAs: (value: string) =>
                    value === "" ? undefined : Number(value),
                })}
              />
              {errors.price && <FieldError>{errors.price.message}</FieldError>}
            </Field>
            {product.track_stock && (
              <Field data-invalid={!!errors.stock}>
                <FieldLabel htmlFor="pilihan-baru-stok">Stok awal</FieldLabel>
                <Input
                  id="pilihan-baru-stok"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  autoComplete="off"
                  aria-invalid={!!errors.stock}
                  aria-describedby="pilihan-baru-stok-hint"
                  className="tabular-nums"
                  {...register("stock", { valueAsNumber: true })}
                />
                <FieldDescription id="pilihan-baru-stok-hint">
                  Jumlah yang ada di toko sekarang. Tercatat di riwayat stok.
                </FieldDescription>
                {errors.stock && (
                  <FieldError>{errors.stock.message}</FieldError>
                )}
              </Field>
            )}
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-3">
            <Checkbox {...register("sold", { deps: ["price"] })} />
            <Typography as="span" variant="body">
              Dijual di website
            </Typography>
          </label>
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
            submitLabel="Tambah pilihan"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
