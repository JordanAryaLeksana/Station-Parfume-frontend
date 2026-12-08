"use client";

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
import { BLEND_ORDER } from "@/features/catalog/blends";
import type { Size } from "@/features/catalog/types";

import { bulkRateSchema, type BulkRateValues } from "../api";
import { blendLabel, commonPriceLines, isRate, tierText } from "../labels";
import type { Rates, RateTier } from "../types";
import PricePreview from "./price-preview";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const NAMES_SHOWN = 6;

export const BULK_START_ID = "produk-banyak-mulai";
export const BULK_RATE_INPUT_ID = "produk-banyak-campur";

type BulkRateFormProps = {
  tiers: RateTier[];
  selectedIds: number[];
  selectedNames: string[];
  sizes?: Size[];
  pending?: boolean;
  progress?: number | null;
  errorMessage?: string | null;
  onToggleTier: (tier: RateTier) => void;
  onClear: () => void;
  onSubmit: (rates: Partial<Rates>) => void;
  onClose: () => void;
};

export default function BulkRateForm({
  tiers,
  selectedIds,
  selectedNames,
  sizes,
  pending = false,
  progress,
  errorMessage,
  onToggleTier,
  onClear,
  onSubmit,
  onClose,
}: BulkRateFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<BulkRateValues>({ resolver: zodResolver(bulkRateSchema) });
  const typed = useWatch({ control });
  const count = selectedIds.length;
  const lines =
    isRate(typed.campur) || isRate(typed.murni)
      ? commonPriceLines(sizes ?? [], typed)
      : [];

  return (
    <FormBox
      title="Ubah tarif banyak sekaligus"
      description="Centang parfum di daftar, atau pilih satu kelompok tarif di bawah. Semua yang dicentang mendapat tarif yang sama."
    >
      <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
        <FieldGroup>
          <fieldset disabled={pending} className="min-w-0">
            <Typography
              as="legend"
              variant="label"
              className="text-muted-foreground"
            >
              Pilih cepat menurut tarif sekarang
            </Typography>
            {tiers.length === 0 ? (
              <Typography
                id={BULK_START_ID}
                tabIndex={-1}
                variant="caption"
                className="mt-3 text-muted-foreground"
              >
                Belum ada parfum yang punya tarif. Centang parfumnya langsung di
                daftar.
              </Typography>
            ) : (
              <div className="mt-3 flex flex-wrap gap-2">
                {tiers.map((tier, index) => {
                  const picked = tier.scentIds.every((id) =>
                    selectedIds.includes(id),
                  );

                  return (
                    <button
                      key={`${tier.murni}/${tier.campur}`}
                      id={index === 0 ? BULK_START_ID : undefined}
                      type="button"
                      aria-pressed={picked}
                      onClick={() => onToggleTier(tier)}
                      className={cn(
                        "flex flex-col border px-3.5 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-50",
                        picked
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-input bg-background hover:border-foreground",
                      )}
                    >
                      <Typography
                        as="span"
                        variant="caption"
                        className="font-semibold text-balance tabular-nums"
                      >
                        {tierText(tier)}
                      </Typography>
                      <Typography
                        as="span"
                        variant="caption"
                        className="tabular-nums opacity-75"
                      >
                        {tier.scentIds.length} parfum
                      </Typography>
                    </button>
                  );
                })}
              </div>
            )}
          </fieldset>
          <div>
            <Typography variant="body" className="font-semibold tabular-nums">
              {count === 0
                ? "Belum ada parfum yang dicentang"
                : `${count} parfum dicentang`}
            </Typography>
            {count > 0 && (
              <Typography
                variant="caption"
                className="mt-1 text-muted-foreground"
              >
                {selectedNames.slice(0, NAMES_SHOWN).join(", ")}
                {count > NAMES_SHOWN &&
                  `, dan ${count - NAMES_SHOWN} lainnya`}.{" "}
                <button
                  type="button"
                  disabled={pending}
                  onClick={onClear}
                  className={cn(LINK, "text-foreground")}
                >
                  Hapus semua centang
                </button>
              </Typography>
            )}
          </div>
          <div className="grid gap-5 min-[560px]:grid-cols-2">
            {BLEND_ORDER.map((concentration) => (
              <Field key={concentration} data-invalid={!!errors[concentration]}>
                <FieldLabel htmlFor={`produk-banyak-${concentration}`}>
                  {blendLabel(concentration)} baru, Rp per ml
                </FieldLabel>
                <Input
                  id={`produk-banyak-${concentration}`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  autoComplete="off"
                  disabled={pending}
                  aria-invalid={!!errors[concentration]}
                  aria-describedby={`produk-banyak-${concentration}-hint`}
                  className="tabular-nums"
                  {...register(concentration, {
                    setValueAs: (value: string) =>
                      value === "" ? undefined : Number(value),
                  })}
                />
                <FieldDescription id={`produk-banyak-${concentration}-hint`}>
                  Kosongkan kalau tidak diubah.
                </FieldDescription>
                {errors[concentration] && (
                  <FieldError>{errors[concentration].message}</FieldError>
                )}
              </Field>
            ))}
          </div>
          {lines.length > 0 && (
            <PricePreview
              title="Harga dengan tarif baru"
              note="Untuk ukuran yang dijual di semua parfum. Ukuran dengan harga khusus tidak ikut berubah."
              emptyText="tidak berubah"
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
          {pending && progress != null && (
            <Typography
              role="status"
              variant="caption"
              className="text-muted-foreground tabular-nums"
            >
              Menyimpan {progress} dari {count}…
            </Typography>
          )}
          <FormButtons
            pending={pending}
            submitLabel={
              count > 0 ? `Simpan untuk ${count} parfum` : "Simpan tarif"
            }
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
