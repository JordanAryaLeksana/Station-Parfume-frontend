"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { FormBox, FormButtons } from "@/components/shared/form-box";
import Typography from "@/components/shared/typography";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { goodsSchema, MAX_GOODS_NAME, type GoodsValues } from "../api";
import {
  choiceKey,
  goodsChanges,
  goodsDefaults,
  type GoodsChanges,
} from "../labels";
import type { StaffProductDetail } from "../types";

export const GOODS_START_ID = "barang-nama";
export const GOODS_FORM_ID = "barang-ubah";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

type GoodsFormProps = {
  product: StaffProductDetail;
  pending?: boolean;
  errorMessage?: string | null;
  onSubmit: (changes: GoodsChanges) => void;
  onClose?: () => void;
};

export default function GoodsForm({
  product,
  pending = false,
  errorMessage,
  onSubmit,
  onClose,
}: GoodsFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GoodsValues>({
    resolver: zodResolver(goodsSchema),
    values: goodsDefaults(product),
    resetOptions: { keepDirtyValues: true },
  });

  return (
    <FormBox
      title={`Ubah ${product.name}`}
      description="Nama dan harga tampil di website. Pilihan yang tidak dicentang “Dijual di website” tidak tampil. Website mengikuti begitu disimpan."
      className="mt-0"
    >
      <form
        id={GOODS_FORM_ID}
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit(goodsChanges(product, values)),
        )}
      >
        <FieldGroup>
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor={GOODS_START_ID}>Nama</FieldLabel>
            <Input
              id={GOODS_START_ID}
              autoComplete="off"
              maxLength={MAX_GOODS_NAME}
              aria-invalid={!!errors.name}
              {...register("name")}
            />
            {errors.name && <FieldError>{errors.name.message}</FieldError>}
          </Field>
          {product.variants.length === 0 && (
            <Typography variant="caption" className="text-muted-foreground">
              Barang ini belum punya pilihan, jadi belum ada harga untuk diisi.
            </Typography>
          )}
          {product.variants.map((variant) => {
            const key = choiceKey(variant);
            const error = errors.choices?.[key]?.price;
            const priceId = `barang-harga-${variant.id}`;

            return (
              <div
                key={variant.id}
                className="grid gap-x-6 gap-y-2 min-[560px]:grid-cols-[minmax(0,1fr)_auto] min-[560px]:items-end"
              >
                <Field data-invalid={!!error}>
                  <FieldLabel htmlFor={priceId}>
                    {variant.label ? `${variant.label}, Rp` : "Harga, Rp"}
                  </FieldLabel>
                  <Input
                    id={priceId}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    autoComplete="off"
                    aria-invalid={!!error}
                    aria-describedby={error ? `${priceId}-salah` : undefined}
                    className="tabular-nums"
                    {...register(`choices.${key}.price`, {
                      setValueAs: (value: string) =>
                        value === "" ? undefined : Number(value),
                    })}
                  />
                </Field>
                {error && (
                  <FieldError
                    id={`${priceId}-salah`}
                    className="min-[560px]:col-span-2 min-[560px]:row-start-2"
                  >
                    {error.message}
                  </FieldError>
                )}
                <label className="flex min-h-12 cursor-pointer items-center gap-3 min-[560px]:col-start-2 min-[560px]:row-start-1">
                  <Checkbox {...register(`choices.${key}.sold`)} />
                  <Typography as="span" variant="body">
                    Dijual di website
                    {variant.label && (
                      <span className="sr-only">: {variant.label}</span>
                    )}
                  </Typography>
                </label>
              </div>
            );
          })}
          <Typography variant="caption" className="text-muted-foreground">
            Stok barang ini dicatat di halaman{" "}
            <Link href="/admin/stok" className={LINK}>
              Stok
            </Link>
            .
          </Typography>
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
            submitLabel="Simpan barang"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
