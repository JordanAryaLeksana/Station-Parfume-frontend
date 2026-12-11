"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { cn } from "cn";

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
import { BLEND_ORDER } from "@/features/catalog/blends";
import { CHOICE } from "@/features/catalog/components/purchase-parts";
import { GRADE_LABELS, GRADES } from "@/features/catalog/filters";
import type { Grade, Size } from "@/features/catalog/types";

import {
  MAX_PERFUME_NAME,
  newPerfumeSchema,
  type NewPerfumeValues,
} from "../api";
import { blendLabel, commonPriceLines, isRate } from "../labels";
import PerfumeFactFields from "./perfume-fact-fields";
import PricePreview from "./price-preview";

export const NEW_PERFUME_START_ID = "produk-baru-nama";

type NewPerfumeFormProps = {
  sizes?: Size[];
  commonRates?: Partial<Record<Grade, string>>;
  pending?: boolean;
  nameError?: string | null;
  errorMessage?: string | null;
  onSubmit: (values: NewPerfumeValues) => void;
  onClose: () => void;
};

export default function NewPerfumeForm({
  sizes,
  commonRates,
  pending = false,
  nameError,
  errorMessage,
  onSubmit,
  onClose,
}: NewPerfumeFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<NewPerfumeValues>({
    resolver: zodResolver(newPerfumeSchema),
    defaultValues: {
      name: "",
      grade: "regular",
      description: "",
      inspiredBy: "",
      notePrimary: "",
      noteSecondary: "",
      audience: "",
      occasions: [],
      shown: true,
    },
  });
  const typed = useWatch({ control });
  const nameMessage = errors.name?.message ?? nameError;
  const commonRate = commonRates?.[typed.grade ?? "regular"];
  const lines =
    isRate(typed.campur) || isRate(typed.murni)
      ? commonPriceLines(sizes ?? [], typed)
      : [];

  return (
    <FormBox
      title="Tambah parfum"
      description="Parfum baru langsung punya semua ukuran botol, Campur dan Murni. Fotonya memakai foto botol Station Parfume sampai poster dengan namanya dibuat."
    >
      <form noValidate onSubmit={handleSubmit((values) => onSubmit(values))}>
        <FieldGroup>
          <Field data-invalid={!!nameMessage}>
            <FieldLabel htmlFor={NEW_PERFUME_START_ID}>Nama</FieldLabel>
            <Input
              id={NEW_PERFUME_START_ID}
              autoComplete="off"
              maxLength={MAX_PERFUME_NAME}
              aria-invalid={!!nameMessage}
              aria-describedby="produk-baru-nama-hint"
              {...register("name")}
            />
            <FieldDescription id="produk-baru-nama-hint">
              Alamat halamannya dibuat dari nama ini dan tidak ikut berubah
              kalau namanya nanti diganti.
            </FieldDescription>
            {nameMessage && <FieldError>{nameMessage}</FieldError>}
          </Field>
          <fieldset className="min-w-0">
            <FieldLegend variant="label">Grade</FieldLegend>
            <div className="grid grid-cols-2 gap-2 min-[560px]:max-w-sm">
              {GRADES.map((grade) => (
                <label key={grade} className="cursor-pointer">
                  <input
                    type="radio"
                    value={grade}
                    className="peer sr-only"
                    {...register("grade")}
                  />
                  <span
                    className={cn(
                      CHOICE,
                      "flex min-h-12 items-center justify-center px-2 py-2 text-center",
                    )}
                  >
                    <Typography
                      as="span"
                      variant="caption"
                      className="font-semibold"
                    >
                      {GRADE_LABELS[grade]}
                    </Typography>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <div className="grid gap-5 min-[560px]:grid-cols-2">
              {BLEND_ORDER.map((concentration) => (
                <Field
                  key={concentration}
                  data-invalid={!!errors[concentration]}
                >
                  <FieldLabel htmlFor={`produk-baru-${concentration}`}>
                    {blendLabel(concentration)}, Rp per ml
                  </FieldLabel>
                  <Input
                    id={`produk-baru-${concentration}`}
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    autoComplete="off"
                    aria-invalid={!!errors[concentration]}
                    className="tabular-nums"
                    {...register(concentration, { valueAsNumber: true })}
                  />
                  {errors[concentration] && (
                    <FieldError>{errors[concentration].message}</FieldError>
                  )}
                </Field>
              ))}
            </div>
            {commonRate && (
              <Typography
                variant="caption"
                className="mt-3 text-muted-foreground tabular-nums"
              >
                Kebanyakan parfum {GRADE_LABELS[typed.grade ?? "regular"]}{" "}
                memakai {commonRate}.
              </Typography>
            )}
          </div>
          {lines.length > 0 && (
            <PricePreview
              title="Harga di website"
              note="Tarif × ml + harga botol."
              emptyText="belum diisi"
              lines={lines}
            />
          )}
          <PerfumeFactFields
            idPrefix="produk-baru"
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
          <div>
            <label className="flex min-h-11 cursor-pointer items-center gap-3">
              <Checkbox
                aria-describedby="produk-baru-tampil-hint"
                {...register("shown")}
              />
              <Typography as="span" variant="body">
                Tampilkan di website sekarang
              </Typography>
            </label>
            <Typography
              id="produk-baru-tampil-hint"
              variant="caption"
              className="text-muted-foreground"
            >
              Kalau tidak dicentang, parfum ini tersimpan dulu dan bisa
              ditampilkan nanti dari barisnya di daftar.
            </Typography>
          </div>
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
            submitLabel="Tambah parfum"
            onClose={onClose}
          />
        </FieldGroup>
      </form>
    </FormBox>
  );
}
