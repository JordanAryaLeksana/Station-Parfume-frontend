import type { UseFormRegisterReturn } from "react-hook-form";

import Typography from "@/components/shared/typography";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { AROMAS } from "@/features/catalog/aroma";
import { AUDIENCES, OCCASION_ORDER } from "@/features/catalog/audience";

import { MAX_DESCRIPTION, MAX_INSPIRED_BY } from "../api";

const NOTE_FIELDS = [
  { name: "notePrimary", suffix: "aroma-1", label: "Aroma utama" },
  { name: "noteSecondary", suffix: "aroma-2", label: "Aroma kedua" },
] as const;

type FactName =
  | "description"
  | "inspiredBy"
  | "notePrimary"
  | "noteSecondary"
  | "audience"
  | "occasions";

type PerfumeFactFieldsProps = {
  idPrefix: string;
  fields: Record<FactName, UseFormRegisterReturn>;
  errors: Partial<Record<FactName, { message?: string }>>;
};

export default function PerfumeFactFields({
  idPrefix,
  fields,
  errors,
}: PerfumeFactFieldsProps) {
  return (
    <>
      <Field data-invalid={!!errors.description}>
        <FieldLabel htmlFor={`${idPrefix}-deskripsi`}>Deskripsi</FieldLabel>
        <Textarea
          id={`${idPrefix}-deskripsi`}
          maxLength={MAX_DESCRIPTION}
          aria-invalid={!!errors.description}
          aria-describedby={`${idPrefix}-deskripsi-hint`}
          {...fields.description}
        />
        <FieldDescription id={`${idPrefix}-deskripsi-hint`}>
          Kosongkan untuk memakai keterangan dari dua aromanya.
        </FieldDescription>
        {errors.description && (
          <FieldError>{errors.description.message}</FieldError>
        )}
      </Field>
      <Field data-invalid={!!errors.inspiredBy}>
        <FieldLabel htmlFor={`${idPrefix}-inspired`}>Inspired by</FieldLabel>
        <Input
          id={`${idPrefix}-inspired`}
          autoComplete="off"
          maxLength={MAX_INSPIRED_BY}
          aria-invalid={!!errors.inspiredBy}
          aria-describedby={`${idPrefix}-inspired-hint`}
          {...fields.inspiredBy}
        />
        <FieldDescription id={`${idPrefix}-inspired-hint`}>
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
            <FieldLabel htmlFor={`${idPrefix}-${field.suffix}`}>
              {field.label}
            </FieldLabel>
            <NativeSelect
              id={`${idPrefix}-${field.suffix}`}
              aria-invalid={!!errors[field.name]}
              {...fields[field.name]}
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
        <FieldLabel htmlFor={`${idPrefix}-untuk`}>Untuk</FieldLabel>
        <NativeSelect id={`${idPrefix}-untuk`} {...fields.audience}>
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
              <Checkbox value={occasion} {...fields.occasions} />
              <Typography as="span" variant="body" className="capitalize">
                {occasion}
              </Typography>
            </label>
          ))}
        </div>
      </fieldset>
    </>
  );
}
