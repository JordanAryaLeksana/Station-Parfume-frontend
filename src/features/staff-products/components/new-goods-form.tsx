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
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import type { Category } from "@/features/catalog/types";

import { MAX_GOODS_NAME, newGoodsSchema, type NewGoodsValues } from "../api";

export const NEW_GOODS_START_ID = "barang-baru-nama";

type NewGoodsFormProps = {
  categories: Pick<Category, "id" | "name">[];
  pending?: boolean;
  nameError?: string | null;
  errorMessage?: string | null;
  onSubmit: (values: NewGoodsValues) => void;
  onClose: () => void;
};

export default function NewGoodsForm({
  categories,
  pending = false,
  nameError,
  errorMessage,
  onSubmit,
  onClose,
}: NewGoodsFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<NewGoodsValues>({
    resolver: zodResolver(newGoodsSchema),
    defaultValues: { name: "", categoryId: "", sold: true },
  });
  const nameMessage = errors.name?.message ?? nameError;

  return (
    <FormBox
      title="Tambah barang"
      description="Barang dibuat dengan satu harga dan satu stok. Sampai fotonya ditambahkan ke website, kartunya menampilkan nama kategorinya."
    >
      <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
        <FieldGroup>
          <Field data-invalid={!!nameMessage}>
            <FieldLabel htmlFor={NEW_GOODS_START_ID}>Nama</FieldLabel>
            <Input
              id={NEW_GOODS_START_ID}
              autoComplete="off"
              maxLength={MAX_GOODS_NAME}
              aria-invalid={!!nameMessage}
              aria-describedby="barang-baru-nama-hint"
              {...register("name")}
            />
            <FieldDescription id="barang-baru-nama-hint">
              Alamat halamannya dibuat dari nama ini dan tidak ikut berubah
              kalau namanya nanti diganti.
            </FieldDescription>
            {nameMessage && <FieldError>{nameMessage}</FieldError>}
          </Field>
          <Field data-invalid={!!errors.categoryId}>
            <FieldLabel htmlFor="barang-baru-kategori">Kategori</FieldLabel>
            <NativeSelect
              id="barang-baru-kategori"
              aria-invalid={!!errors.categoryId}
              {...register("categoryId")}
            >
              <option value="" disabled>
                Pilih kategori
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </NativeSelect>
            {errors.categoryId && (
              <FieldError>{errors.categoryId.message}</FieldError>
            )}
          </Field>
          <div className="grid gap-5 min-[560px]:grid-cols-2">
            <Field data-invalid={!!errors.price}>
              <FieldLabel htmlFor="barang-baru-harga">Harga, Rp</FieldLabel>
              <Input
                id="barang-baru-harga"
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
            <Field data-invalid={!!errors.stock}>
              <FieldLabel htmlFor="barang-baru-stok">Stok awal</FieldLabel>
              <Input
                id="barang-baru-stok"
                type="number"
                inputMode="numeric"
                min={0}
                step={1}
                autoComplete="off"
                aria-invalid={!!errors.stock}
                aria-describedby="barang-baru-stok-hint"
                className="tabular-nums"
                {...register("stock", { valueAsNumber: true })}
              />
              <FieldDescription id="barang-baru-stok-hint">
                Jumlah yang ada di toko sekarang. Tercatat di riwayat stok.
              </FieldDescription>
              {errors.stock && <FieldError>{errors.stock.message}</FieldError>}
            </Field>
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
            submitLabel="Tambah barang"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
