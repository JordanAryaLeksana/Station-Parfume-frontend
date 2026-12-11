"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";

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
import type { Size } from "@/features/catalog/types";

import {
  bottlePriceSchema,
  type BottlePriceChange,
  type BottlePriceValues,
} from "../api";
import { bottlePriceLines, tierText } from "../labels";
import type { RateTier } from "../types";
import PricePreview from "./price-preview";

export const BOTTLE_START_ID = "produk-botol-mulai";

function fieldKey(size: Size): string {
  return `s${size.id}`;
}

type BottlePriceFormProps = {
  sizes: Size[];
  exampleTier?: RateTier | null;
  pending?: boolean;
  errorMessage?: string | null;
  onSubmit: (changes: BottlePriceChange[]) => void;
  onClose: () => void;
};

export default function BottlePriceForm({
  sizes,
  exampleTier,
  pending = false,
  errorMessage,
  onSubmit,
  onClose,
}: BottlePriceFormProps) {
  const shown = sizes
    .filter((size) => size.is_active)
    .sort((a, b) => a.volume_ml - b.volume_ml);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BottlePriceValues>({
    resolver: zodResolver(bottlePriceSchema),
    defaultValues: {
      prices: Object.fromEntries(
        shown.map((size) => [fieldKey(size), size.bottle_price]),
      ),
    },
  });
  const typed = useWatch({ control, name: "prices" });
  const lines = exampleTier
    ? bottlePriceLines(
        shown,
        exampleTier,
        Object.fromEntries(
          shown.map((size) => [size.id, typed?.[fieldKey(size)]]),
        ),
      )
    : [];
  const changed = lines.some((line) =>
    Object.values(line.cells).some((cell) => cell.now !== cell.next),
  );

  return (
    <FormBox
      title="Ubah harga botol"
      description="Mengubah harga botol mengubah harga semua parfum di ukuran itu, kecuali yang memakai harga khusus. Website mengikuti begitu disimpan."
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit(
            shown.flatMap((size) => {
              const bottlePrice = values.prices[fieldKey(size)];

              return bottlePrice === size.bottle_price
                ? []
                : [{ sizeId: size.id, bottlePrice }];
            }),
          ),
        )}
      >
        <FieldGroup>
          <div className="grid gap-5 min-[560px]:grid-cols-3">
            {shown.map((size, index) => {
              const key = fieldKey(size);
              const id =
                index === 0 ? BOTTLE_START_ID : `produk-botol-${size.id}`;
              const error = errors.prices?.[key];

              return (
                <Field key={size.id} data-invalid={!!error}>
                  <FieldLabel htmlFor={id}>Botol {size.label}, Rp</FieldLabel>
                  <Input
                    id={id}
                    type="number"
                    inputMode="numeric"
                    min={0}
                    step={1}
                    autoComplete="off"
                    disabled={pending}
                    aria-invalid={!!error}
                    aria-describedby={
                      size.is_default ? undefined : `${id}-hint`
                    }
                    className="tabular-nums"
                    {...register(`prices.${key}`, {
                      setValueAs: (value: string) =>
                        value === "" ? undefined : Number(value),
                    })}
                  />
                  {!size.is_default && (
                    <FieldDescription id={`${id}-hint`}>
                      Hanya dijual untuk parfum tertentu.
                    </FieldDescription>
                  )}
                  {error && <FieldError>{error.message}</FieldError>}
                </Field>
              );
            })}
          </div>
          {exampleTier && lines.length > 0 && (
            <PricePreview
              title={
                changed
                  ? "Contoh harga setelah disimpan"
                  : "Contoh harga sekarang"
              }
              note={`Untuk parfum bertarif ${tierText(exampleTier)}, kelompok tarif terbanyak (${exampleTier.scentIds.length} parfum).`}
              emptyText="belum ada harga"
              lines={lines}
            />
          )}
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
            submitLabel="Simpan harga botol"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
