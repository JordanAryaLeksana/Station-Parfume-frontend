"use client";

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
  FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { AROMAS } from "@/features/catalog/aroma";
import { AUDIENCES, OCCASION_ORDER } from "@/features/catalog/audience";

import {
  MAX_DESCRIPTION,
  MAX_INSPIRED_BY,
  MAX_PERFUME_NAME,
  textsSchema,
  type ProductTextsPatch,
  type TextsValues,
} from "../api";
import { textsDefaults, textsPatch } from "../labels";
import type { StaffProduct } from "../types";

export const TEXTS_START_ID = "produk-teks-nama";

const NOTE_FIELDS = [
  { name: "notePrimary", id: "produk-teks-aroma-1", label: "Aroma utama" },
  { name: "noteSecondary", id: "produk-teks-aroma-2", label: "Aroma kedua" },
] as const;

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
          <Field data-invalid={!!errors.description}>
            <FieldLabel htmlFor="produk-teks-deskripsi">Deskripsi</FieldLabel>
            <Textarea
              id="produk-teks-deskripsi"
              maxLength={MAX_DESCRIPTION}
              aria-invalid={!!errors.description}
              aria-describedby="produk-teks-deskripsi-hint"
              {...register("description")}
            />
            <FieldDescription id="produk-teks-deskripsi-hint">
              Kosongkan untuk memakai keterangan dari dua aromanya.
            </FieldDescription>
            {errors.description && (
              <FieldError>{errors.description.message}</FieldError>
            )}
          </Field>
          <Field data-invalid={!!errors.inspiredBy}>
            <FieldLabel htmlFor="produk-teks-inspired">Inspired by</FieldLabel>
            <Input
              id="produk-teks-inspired"
              autoComplete="off"
              maxLength={MAX_INSPIRED_BY}
              aria-invalid={!!errors.inspiredBy}
              aria-describedby="produk-teks-inspired-hint"
              {...register("inspiredBy")}
            />
            <FieldDescription id="produk-teks-inspired-hint">
              Tampil di kartu dan halaman parfum, dan ikut pencarian. Kosongkan
              kalau tidak ada.
            </FieldDescription>
            {errors.inspiredBy && (
              <FieldError>{errors.inspiredBy.message}</FieldError>
            )}
          </Field>
          <div className="grid gap-5 min-[560px]:grid-cols-2">
            {NOTE_FIELDS.map((field) => (
              <Field key={field.name} data-invalid={!!errors[field.name]}>
                <FieldLabel htmlFor={field.id}>{field.label}</FieldLabel>
                <NativeSelect
                  id={field.id}
                  aria-invalid={!!errors[field.name]}
                  {...register(field.name)}
                >
                  <option value="" disabled>
                    Pilih aroma
                  </option>
                  {AROMAS.map((aroma) => (
                    <option key={aroma.note} value={aroma.note}>
                      {aroma.label} ({aroma.indonesian})
                    </option>
                  ))}
                </NativeSelect>
                {errors[field.name] && (
                  <FieldError>{errors[field.name]?.message}</FieldError>
                )}
              </Field>
            ))}
          </div>
          <Field>
            <FieldLabel htmlFor="produk-teks-untuk">Untuk</FieldLabel>
            <NativeSelect id="produk-teks-untuk" {...register("audience")}>
              <option value="">Belum diisi</option>
              {Object.entries(AUDIENCES).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </NativeSelect>
          </Field>
          <fieldset className="min-w-0">
            <FieldLegend variant="label">Cocok untuk</FieldLegend>
            <div className="grid grid-cols-2 gap-x-4 min-[560px]:grid-cols-4">
              {OCCASION_ORDER.map((occasion) => (
                <label
                  key={occasion}
                  className="flex min-h-11 cursor-pointer items-center gap-3"
                >
                  <Checkbox value={occasion} {...register("occasions")} />
                  <Typography as="span" variant="body" className="capitalize">
                    {occasion}
                  </Typography>
                </label>
              ))}
            </div>
          </fieldset>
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
