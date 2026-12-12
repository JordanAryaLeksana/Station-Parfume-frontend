"use client";

import type * as React from "react";
import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";

import { FormBox, FormButtons } from "@/components/shared/form-box";
import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { BLEND_ORDER } from "@/features/catalog/blends";
import { getProductPhotos } from "@/features/catalog/product-photos";

import {
  rateSchema,
  type ProductTextsPatch,
  type RateValues,
  type SpecialPriceChange,
} from "../api";
import {
  blendLabel,
  listText,
  offSaleReason,
  perfumeName,
  perfumePriceLines,
  productTitle,
  specialLines,
  specialPriceNames,
  textsSummary,
  type SpecialPriceLine,
} from "../labels";
import type { PerfumeRow, Rates, StaffProductDetail } from "../types";
import PricePreview from "./price-preview";
import RemoveQuestion from "./remove-question";
import SpecialPriceForm, { SPECIAL_START_ID } from "./special-price-form";
import TextsForm, { TEXTS_START_ID } from "./texts-form";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const REMOVE_BUTTON_ID = "produk-hapus-buka";
const REMOVE_QUESTION_ID = "produk-hapus-tanya";

export const AVAILABILITY_BUTTON_ID = "produk-bibit";
export const SHOWN_BUTTON_ID = "produk-tampil";
export const RATES_FORM_ID = "produk-tarif";
export const SPECIAL_BUTTON_ID = "produk-khusus-buka";
export const TEXTS_BUTTON_ID = "produk-teks-buka";

export type PerfumeAction =
  "availability" | "shown" | "rates" | "special" | "texts" | "remove";

export type PerfumeForm = "special" | "texts";

export type PerfumeOutcome = {
  action: PerfumeAction;
  text: string;
  failed?: boolean;
};

type PerfumeDetailProps = {
  row: PerfumeRow;
  detail?: StaffProductDetail;
  detailFailed?: boolean;
  onRetryDetail?: () => void;
  openForm?: PerfumeForm | null;
  onOpenForm?: (form: PerfumeForm | null) => void;
  saving?: PerfumeAction | null;
  outcome?: PerfumeOutcome | null;
  onAvailability: (outOfStock: boolean) => void;
  onShown: (shown: boolean) => void;
  onRates: (rates: Rates) => void;
  onSpecialPrices: (
    changes: SpecialPriceChange[],
    lines: SpecialPriceLine[],
  ) => void;
  onTexts: (patch: ProductTextsPatch) => void;
  onRemove: () => void;
};

export default function PerfumeDetail({
  row,
  detail,
  detailFailed = false,
  onRetryDetail,
  openForm = null,
  onOpenForm,
  saving = null,
  outcome = null,
  onAvailability,
  onShown,
  onRates,
  onSpecialPrices,
  onTexts,
  onRemove,
}: PerfumeDetailProps) {
  const { product, scent } = row;
  const name = perfumeName(row);
  const reason = offSaleReason(row);
  const shown = product.status === "active";
  const [removing, setRemoving] = useState(false);
  const scentNames = (product.scents ?? []).map((item) => item.name);
  const facts = textsSummary(product);
  const special = detail ? specialLines(detail, scent) : [];
  const specialNames = specialPriceNames(special);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RateValues>({
    resolver: zodResolver(rateSchema),
    values: {
      campur: scent.price_per_ml_campur ?? Number.NaN,
      murni: scent.price_per_ml_murni ?? Number.NaN,
    },
  });
  const typed = useWatch({ control });
  const openTo = (form: PerfumeForm | null, focusId: string) => {
    flushSync(() => onOpenForm?.(form));
    document.getElementById(focusId)?.focus();
  };
  const outcomeOf = (action: PerfumeAction) =>
    outcome?.action === action ? <Outcome outcome={outcome} /> : null;

  return (
    <fieldset disabled={saving !== null} className="mt-8 min-w-0">
      <legend className="sr-only">{name}</legend>
      <div className="grid gap-10 [grid-template-areas:'status'_'main'_'end'] min-[1180px]:grid-cols-[minmax(0,1fr)_22rem] min-[1180px]:grid-rows-[auto_1fr] min-[1180px]:gap-x-14 min-[1180px]:[grid-template-areas:'main_status'_'main_end']">
        <div className="flex flex-col gap-6 border border-border bg-card p-5 [grid-area:status]">
          <section aria-labelledby="produk-bibit-judul">
            <Typography as="h2" id="produk-bibit-judul" variant="label">
              Bibit
            </Typography>
            <Typography variant="body" className="mt-1">
              {reason
                ? `${scent.out_of_stock ? "Habis" : "Tersedia"}. ${reason}.`
                : scent.out_of_stock
                  ? "Habis. Parfum ini tetap tampil di website dengan tanda “Stok habis” dan tidak bisa dibeli."
                  : "Tersedia. Parfum ini bisa dibeli di website."}
            </Typography>
            <Button
              type="button"
              id={AVAILABILITY_BUTTON_ID}
              variant="line"
              size="atelier"
              className="mt-4 w-full min-[560px]:w-auto min-[1180px]:w-full"
              onClick={() => onAvailability(!scent.out_of_stock)}
            >
              {saving === "availability"
                ? "Menyimpan…"
                : scent.out_of_stock
                  ? "Bibit sudah ada lagi"
                  : "Tandai bibit habis"}
            </Button>
            {outcomeOf("availability")}
          </section>
          {product.seed_managed === false && (
            <section
              aria-labelledby="produk-tampil-judul"
              className="border-t border-border pt-6"
            >
              <Typography as="h2" id="produk-tampil-judul" variant="label">
                Tampil di website
              </Typography>
              <Typography variant="body" className="mt-1">
                {shown
                  ? "Ya. Pembeli melihat parfum ini di katalog."
                  : "Tidak. Pembeli tidak melihat parfum ini."}
              </Typography>
              <Button
                type="button"
                id={SHOWN_BUTTON_ID}
                variant="line"
                size="atelier"
                className="mt-4 w-full min-[560px]:w-auto min-[1180px]:w-full"
                onClick={() => onShown(!shown)}
              >
                {saving === "shown"
                  ? "Menyimpan…"
                  : shown
                    ? "Sembunyikan dari website"
                    : "Tampilkan di website"}
              </Button>
              {outcomeOf("shown")}
            </section>
          )}
          {shown && (
            <Typography
              variant="caption"
              className="border-t border-border pt-5 text-muted-foreground"
            >
              <Link href={`/produk/${product.slug}`} className={LINK}>
                Lihat halamannya di website
              </Link>
            </Typography>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-10 [grid-area:main]">
          <FormBox
            title="Tarif per ml"
            description="Harga tiap ukuran dihitung dari tarif × ml + harga botol. Website mengikuti begitu disimpan."
            className="mt-0"
          >
            <form
              id={RATES_FORM_ID}
              noValidate
              onSubmit={handleSubmit((values) => onRates(values))}
            >
              <FieldGroup>
                <div className="grid gap-5 min-[560px]:grid-cols-2">
                  {BLEND_ORDER.map((concentration) => (
                    <Field
                      key={concentration}
                      data-invalid={!!errors[concentration]}
                    >
                      <FieldLabel htmlFor={`produk-tarif-${concentration}`}>
                        {blendLabel(concentration)}, Rp per ml
                      </FieldLabel>
                      <Input
                        id={`produk-tarif-${concentration}`}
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
                {detail ? (
                  <PerfumePrices
                    detail={detail}
                    scentId={scent.id}
                    rates={typed}
                  />
                ) : detailFailed ? (
                  <Typography
                    variant="caption"
                    className="text-muted-foreground"
                  >
                    Harga tiap ukuran gagal dimuat.{" "}
                    <button
                      type="button"
                      onClick={onRetryDetail}
                      className={LINK}
                    >
                      Coba lagi
                    </button>
                  </Typography>
                ) : (
                  <Typography
                    role="status"
                    variant="caption"
                    className="text-muted-foreground"
                  >
                    Memuat harga tiap ukuran…
                  </Typography>
                )}
                <FormButtons
                  pending={saving === "rates"}
                  submitLabel="Simpan tarif"
                />
                {outcomeOf("rates")}
              </FieldGroup>
            </form>
          </FormBox>

          {openForm === "special" ? (
            <SpecialPriceForm
              name={name}
              lines={special}
              pending={saving === "special"}
              errorMessage={
                outcome?.action === "special" && outcome.failed
                  ? outcome.text
                  : null
              }
              onSubmit={(changes) => onSpecialPrices(changes, special)}
              onClose={() => openTo(null, SPECIAL_BUTTON_ID)}
            />
          ) : (
            special.length > 0 && (
              <section
                aria-labelledby="produk-khusus-judul"
                className="border-t border-border pt-6"
              >
                <div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
                  <div>
                    <Typography
                      as="h2"
                      id="produk-khusus-judul"
                      variant="label"
                    >
                      Harga khusus
                    </Typography>
                    <Typography variant="body" className="mt-1">
                      {specialNames.length === 0
                        ? "Belum ada. Semua ukuran memakai harga normal."
                        : `Dipakai di ${listText(specialNames)}.`}
                    </Typography>
                  </div>
                  <Button
                    type="button"
                    id={SPECIAL_BUTTON_ID}
                    variant="line"
                    size="atelier"
                    className="shrink-0"
                    onClick={() => openTo("special", SPECIAL_START_ID)}
                  >
                    Atur harga khusus
                  </Button>
                </div>
                {outcomeOf("special")}
              </section>
            )
          )}

          {openForm === "texts" ? (
            <TextsForm
              name={name}
              product={product}
              pending={saving === "texts"}
              errorMessage={
                outcome?.action === "texts" && outcome.failed
                  ? outcome.text
                  : null
              }
              onSubmit={onTexts}
              onClose={() => openTo(null, TEXTS_BUTTON_ID)}
            />
          ) : (
            <section
              aria-labelledby="produk-teks-judul"
              className="border-t border-border pt-6"
            >
              <div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
                <div className="min-w-0">
                  <Typography as="h2" id="produk-teks-judul" variant="label">
                    Nama dan keterangan
                  </Typography>
                  <Typography variant="body" className="mt-1">
                    {facts || "Belum diisi."}
                  </Typography>
                </div>
                <Button
                  type="button"
                  id={TEXTS_BUTTON_ID}
                  variant="line"
                  size="atelier"
                  className="shrink-0"
                  onClick={() => openTo("texts", TEXTS_START_ID)}
                >
                  Ubah keterangan
                </Button>
              </div>
              {outcomeOf("texts")}
            </section>
          )}
        </div>

        <div className="flex flex-col gap-6 [grid-area:end] min-[1180px]:self-start">
          {!getProductPhotos(product.slug) && (
            <Typography variant="caption" className="text-muted-foreground">
              Poster dengan nama parfum ini belum dibuat, jadi fotonya di
              website foto botol Station Parfume.
            </Typography>
          )}
          <section
            aria-labelledby={removing ? undefined : "produk-hapus-judul"}
            className="border-t border-border pt-6"
          >
            {removing ? (
              <RemoveQuestion
                id={REMOVE_QUESTION_ID}
                question={`Hapus ${productTitle(product)}? Ini tidak bisa dibatalkan.`}
                lines={[
                  "Parfum ini hilang dari website dan dari halaman Produk.",
                  ...(scentNames.length > 1
                    ? [
                        `Semua wangiannya ikut terhapus: ${listText(scentNames)}.`,
                      ]
                    : []),
                  "Pesanan yang sudah masuk tetap utuh, begitu juga pembayarannya.",
                  "Namanya tidak bisa dipakai lagi untuk parfum baru.",
                ]}
                confirmLabel="Ya, hapus parfum ini"
                pending={saving === "remove"}
                errorMessage={
                  outcome?.action === "remove" && outcome.failed
                    ? outcome.text
                    : null
                }
                onConfirm={onRemove}
                onCancel={() => {
                  flushSync(() => setRemoving(false));
                  document.getElementById(REMOVE_BUTTON_ID)?.focus();
                }}
              />
            ) : (
              <>
                <Typography as="h2" id="produk-hapus-judul" variant="label">
                  Hapus parfum
                </Typography>
                <Typography variant="body" className="mt-1">
                  {product.seed_managed === false
                    ? "Untuk parfum yang tidak dijual lagi. Kalau hanya sementara, pakai “Sembunyikan dari website”."
                    : "Untuk parfum yang tidak dijual lagi. Kalau bibitnya hanya habis sementara, pakai “Tandai bibit habis”."}
                </Typography>
                <Button
                  type="button"
                  id={REMOVE_BUTTON_ID}
                  variant="line"
                  size="atelier"
                  className="mt-4 w-full min-[560px]:w-auto min-[1180px]:w-full"
                  onClick={() => {
                    flushSync(() => setRemoving(true));
                    document.getElementById(REMOVE_QUESTION_ID)?.focus();
                  }}
                >
                  Hapus parfum
                </Button>
              </>
            )}
          </section>
        </div>
      </div>
    </fieldset>
  );
}

function Outcome({ outcome }: { outcome: PerfumeOutcome }) {
  return outcome.failed ? (
    <Typography
      role="alert"
      variant="caption"
      className="mt-3 text-destructive"
    >
      {outcome.text}
    </Typography>
  ) : (
    <Typography variant="caption" className="mt-3 flex items-start gap-2">
      <CheckIcon
        aria-hidden
        className="mt-0.5 size-3.5 shrink-0 text-gold-accent"
        strokeWidth={2}
      />
      {outcome.text}
    </Typography>
  );
}

function PerfumePrices({
  detail,
  scentId,
  rates,
}: {
  detail: StaffProductDetail;
  scentId: number;
  rates: { murni?: unknown; campur?: unknown };
}) {
  const lines = perfumePriceLines(detail, scentId, rates);

  if (lines.length === 0) {
    return (
      <Typography variant="caption" className="text-muted-foreground">
        Parfum ini belum punya ukuran yang dijual, jadi belum ada harga untuk
        ditampilkan.
      </Typography>
    );
  }

  const changed = lines.some((line) =>
    Object.values(line.cells).some(
      (cell) => cell.now !== null && cell.now !== cell.next,
    ),
  );
  const special = lines.some((line) =>
    Object.values(line.cells).some((cell) => cell.special),
  );

  return (
    <PricePreview
      title={changed ? "Harga di website setelah disimpan" : "Harga di website"}
      note={
        special
          ? "Ukuran dengan harga khusus tidak ikut berubah saat tarif diganti."
          : undefined
      }
      emptyText="belum ada harga"
      lines={lines}
    />
  );
}
