"use client";

import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { cn } from "cn";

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
import { CHOICE } from "@/features/catalog/components/purchase-parts";

import {
  adjustSchema,
  stockAfter,
  type AdjustStockInput,
  type AdjustValues,
} from "../api";
import { KIND_COPY, KINDS } from "../labels";
import type { StockChangeKind, StockVariant } from "../types";

export const QUANTITY_INPUT_ID = "stok-jumlah";

type StockAdjustFormProps = {
  title: string;
  variant: StockVariant;
  pending: boolean;
  errorMessage?: string | null;
  onSubmit: (input: AdjustStockInput) => void;
  onClose: () => void;
};

export default function StockAdjustForm({
  title,
  variant,
  pending,
  errorMessage,
  onSubmit,
  onClose,
}: StockAdjustFormProps) {
  const schema = useMemo(() => adjustSchema(variant.stock), [variant.stock]);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<AdjustValues>({
    resolver: zodResolver(schema),
    defaultValues: { kind: "in", note: "" },
  });
  const kind = useWatch({ control, name: "kind" });
  const quantity = useWatch({ control, name: "quantity" });

  return (
    <FormBox
      title={title}
      description="Website mengikuti dalam beberapa menit. Setiap perubahan tercatat di riwayat di bawah."
      className="mt-1"
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit({
            variantId: variant.id,
            kind: values.kind,
            quantity: values.quantity,
            note: values.note,
          }),
        )}
      >
        <FieldGroup>
          <fieldset className="min-w-0">
            <legend className="sr-only">Jenis perubahan</legend>
            <div className="grid grid-cols-3 gap-2">
              {KINDS.map((option) => (
                <label key={option} className="cursor-pointer">
                  <input
                    type="radio"
                    value={option}
                    className="peer sr-only"
                    {...register("kind", { deps: ["quantity"] })}
                  />
                  <span
                    className={cn(
                      CHOICE,
                      "flex h-full min-h-12 items-center justify-center px-2 py-2 text-center",
                    )}
                  >
                    <Typography
                      as="span"
                      variant="caption"
                      className="w-min leading-tight font-semibold min-[560px]:w-auto"
                    >
                      {KIND_COPY[option].label}
                    </Typography>
                  </span>
                </label>
              ))}
            </div>
            <Typography
              variant="caption"
              className="mt-3 text-muted-foreground"
            >
              {KIND_COPY[kind].hint}
            </Typography>
          </fieldset>
          <Field data-invalid={!!errors.quantity}>
            <FieldLabel htmlFor={QUANTITY_INPUT_ID}>
              {KIND_COPY[kind].quantityLabel}
            </FieldLabel>
            <Input
              id={QUANTITY_INPUT_ID}
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              autoComplete="off"
              aria-invalid={!!errors.quantity}
              aria-describedby="stok-jumlah-hint"
              className="max-w-40 tabular-nums"
              {...register("quantity", { valueAsNumber: true })}
            />
            <FieldDescription id="stok-jumlah-hint" className="tabular-nums">
              {previewText(variant.stock, kind, quantity)}
            </FieldDescription>
            {errors.quantity && (
              <FieldError>{errors.quantity.message}</FieldError>
            )}
          </Field>
          <Field data-invalid={!!errors.note}>
            <FieldLabel htmlFor="stok-catatan">
              Catatan (boleh kosong)
            </FieldLabel>
            <Input
              id="stok-catatan"
              autoComplete="off"
              aria-invalid={!!errors.note}
              placeholder="Contoh: kiriman dari pemasok"
              {...register("note")}
            />
            {errors.note && <FieldError>{errors.note.message}</FieldError>}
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
            submitLabel="Simpan stok"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}

function previewText(
  stock: number,
  kind: StockChangeKind,
  quantity: number | undefined,
): string {
  if (quantity === undefined || !Number.isInteger(quantity) || quantity < 0) {
    return `Stok tercatat ${stock}.`;
  }

  const after = stockAfter(stock, kind, quantity);

  if (after < 0) {
    return `Stok tercatat ${stock}.`;
  }
  if (after === stock) {
    return kind === "count"
      ? `Sama dengan stok tercatat (${stock}), jadi tidak ada yang berubah.`
      : `Stok tercatat ${stock}.`;
  }
  if (kind === "count") {
    return `Stok tercatat ${stock}, jadi ${after} (${
      after > stock ? `lebih ${after - stock}` : `kurang ${stock - after}`
    }).`;
  }

  return `Stok tercatat ${stock}, jadi ${after}.`;
}
