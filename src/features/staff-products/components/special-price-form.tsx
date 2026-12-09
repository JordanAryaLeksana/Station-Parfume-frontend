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
import { BLEND_ORDER, BLENDS } from "@/features/catalog/blends";
import { formatRupiah } from "@/lib/format";

import {
  specialPriceSchema,
  type SpecialPriceChange,
  type SpecialPriceValues,
} from "../api";
import type { SpecialPriceCell, SpecialPriceLine } from "../labels";

export const SPECIAL_START_ID = "produk-khusus-mulai";

function fieldKey(cell: SpecialPriceCell): string {
  return `v${cell.variantId}`;
}

type SpecialPriceFormProps = {
  name: string;
  lines: SpecialPriceLine[];
  pending?: boolean;
  errorMessage?: string | null;
  onSubmit: (changes: SpecialPriceChange[]) => void;
  onClose: () => void;
};

export default function SpecialPriceForm({
  name,
  lines,
  pending = false,
  errorMessage,
  onSubmit,
  onClose,
}: SpecialPriceFormProps) {
  const cells = lines.flatMap((line) =>
    BLEND_ORDER.flatMap((concentration) => line.cells[concentration] ?? []),
  );
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SpecialPriceValues>({
    resolver: zodResolver(specialPriceSchema),
    defaultValues: {
      prices: Object.fromEntries(
        cells.map((cell) => [fieldKey(cell), cell.special ?? undefined]),
      ),
    },
  });

  return (
    <FormBox
      title={`Harga khusus ${name}`}
      description="Harga khusus menggantikan harga normal (tarif × ml + harga botol) untuk satu ukuran. Kosongkan supaya kembali ke harga normal. Website mengikuti begitu disimpan."
      className="mt-0"
    >
      <form
        noValidate
        onSubmit={handleSubmit((values) =>
          onSubmit(
            cells.flatMap((cell) => {
              const price = values.prices[fieldKey(cell)] ?? null;

              return price === cell.special
                ? []
                : [{ variantId: cell.variantId, price }];
            }),
          ),
        )}
      >
        <FieldGroup>
          {lines.map((line) => (
            <fieldset key={line.size.id} className="min-w-0">
              <Typography
                as="legend"
                variant="label"
                className="text-muted-foreground"
              >
                {line.size.label}
              </Typography>
              <div className="mt-3 grid grid-cols-2 gap-4">
                {BLEND_ORDER.map((concentration) => {
                  const cell = line.cells[concentration];
                  const blend = BLENDS[concentration].name;

                  if (!cell) {
                    return (
                      <Typography
                        key={concentration}
                        variant="caption"
                        className="text-muted-foreground"
                      >
                        {blend} tidak dijual di ukuran ini.
                      </Typography>
                    );
                  }

                  const key = fieldKey(cell);
                  const id =
                    cell === cells[0]
                      ? SPECIAL_START_ID
                      : `produk-khusus-${cell.variantId}`;
                  const error = errors.prices?.[key];

                  return (
                    <Field key={concentration} data-invalid={!!error}>
                      <FieldLabel htmlFor={id}>{blend}, Rp</FieldLabel>
                      <Input
                        id={id}
                        type="number"
                        inputMode="numeric"
                        min={1}
                        step={1}
                        autoComplete="off"
                        disabled={pending}
                        aria-invalid={!!error}
                        aria-describedby={`${id}-hint`}
                        className="tabular-nums"
                        {...register(`prices.${key}`, {
                          setValueAs: (value: string) =>
                            value === "" ? undefined : Number(value),
                        })}
                      />
                      <FieldDescription
                        id={`${id}-hint`}
                        className="tabular-nums"
                      >
                        {cell.formula === null
                          ? "Belum ada tarif."
                          : `Normal ${formatRupiah(cell.formula)}`}
                      </FieldDescription>
                      {error && <FieldError>{error.message}</FieldError>}
                    </Field>
                  );
                })}
              </div>
            </fieldset>
          ))}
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
            submitLabel="Simpan harga khusus"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
