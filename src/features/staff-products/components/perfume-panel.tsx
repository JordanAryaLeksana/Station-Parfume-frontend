"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { zodResolver } from "@hookform/resolvers/zod";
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
const SPECIAL_BUTTON_ID = "produk-khusus-buka";
const TEXTS_BUTTON_ID = "produk-teks-buka";
const REMOVE_BUTTON_ID = "produk-hapus-buka";
const REMOVE_QUESTION_ID = "produk-hapus-tanya";

export type PanelAction =
  "availability" | "shown" | "rates" | "special" | "texts" | "remove";

type PerfumePanelProps = {
  row: PerfumeRow;
  detail?: StaffProductDetail;
  detailFailed?: boolean;
  onRetryDetail?: () => void;
  saving?: PanelAction | null;
  error?: { action: PanelAction; message: string } | null;
  onAvailability: (outOfStock: boolean) => void;
  onShown: (shown: boolean) => void;
  onRates: (rates: Rates) => void;
  onSpecialPrices: (
    changes: SpecialPriceChange[],
    lines: SpecialPriceLine[],
  ) => void;
  onTexts: (patch: ProductTextsPatch) => void;
  onRemove: () => void;
  onClose: () => void;
};

export default function PerfumePanel({
  row,
  detail,
  detailFailed = false,
  onRetryDetail,
  saving = null,
  error,
  onAvailability,
  onShown,
  onRates,
  onSpecialPrices,
  onTexts,
  onRemove,
  onClose,
}: PerfumePanelProps) {
  const { product, scent } = row;
  const name = perfumeName(row);
  const reason = offSaleReason(row);
  const shown = product.status === "active";
  const [form, setForm] = useState<"rates" | "special" | "texts">("rates");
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
    defaultValues: {
      campur: scent.price_per_ml_campur ?? undefined,
      murni: scent.price_per_ml_murni ?? undefined,
    },
  });
  const typed = useWatch({ control });

  return (
    <fieldset disabled={saving !== null} className="min-w-0">
      <legend className="sr-only">{name}</legend>
      <div>
        <div className="flex flex-col gap-3 pt-1 pb-5 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
          <div>
            <Typography variant="label">Bibit</Typography>
            <Typography variant="body" className="mt-1">
              {reason
                ? `${scent.out_of_stock ? "Habis" : "Tersedia"}. ${reason}.`
                : scent.out_of_stock
                  ? "Habis. Parfum ini tetap tampil di website dengan tanda “Stok habis” dan tidak bisa dibeli."
                  : "Tersedia. Parfum ini bisa dibeli di website."}
            </Typography>
            {error?.action === "availability" && (
              <Typography
                role="alert"
                variant="caption"
                className="mt-2 text-destructive"
              >
                {error.message}
              </Typography>
            )}
          </div>
          <Button
            type="button"
            variant="line"
            size="atelier"
            className="shrink-0"
            onClick={() => onAvailability(!scent.out_of_stock)}
          >
            {saving === "availability"
              ? "Menyimpan…"
              : scent.out_of_stock
                ? "Bibit sudah ada lagi"
                : "Tandai bibit habis"}
          </Button>
        </div>
        {product.seed_managed === false && (
          <div className="flex flex-col gap-3 pb-5 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
            <div>
              <Typography variant="label">Tampil di website</Typography>
              <Typography variant="body" className="mt-1">
                {shown
                  ? "Ya. Pembeli melihat parfum ini di katalog."
                  : "Tidak. Pembeli tidak melihat parfum ini."}
              </Typography>
              {error?.action === "shown" && (
                <Typography
                  role="alert"
                  variant="caption"
                  className="mt-2 text-destructive"
                >
                  {error.message}
                </Typography>
              )}
            </div>
            <Button
              type="button"
              variant="line"
              size="atelier"
              className="shrink-0"
              onClick={() => onShown(!shown)}
            >
              {saving === "shown"
                ? "Menyimpan…"
                : shown
                  ? "Sembunyikan dari website"
                  : "Tampilkan di website"}
            </Button>
          </div>
        )}
        {form === "special" ? (
          <SpecialPriceForm
            name={name}
            lines={special}
            pending={saving === "special"}
            errorMessage={error?.action === "special" ? error.message : null}
            onSubmit={(changes) => onSpecialPrices(changes, special)}
            onClose={() => {
              flushSync(() => setForm("rates"));
              document.getElementById(SPECIAL_BUTTON_ID)?.focus();
            }}
          />
        ) : form === "texts" ? (
          <TextsForm
            name={name}
            product={product}
            pending={saving === "texts"}
            errorMessage={error?.action === "texts" ? error.message : null}
            onSubmit={onTexts}
            onClose={() => {
              flushSync(() => setForm("rates"));
              document.getElementById(TEXTS_BUTTON_ID)?.focus();
            }}
          />
        ) : (
          <>
            <FormBox
              title={`Tarif per ml ${name}`}
              description="Harga tiap ukuran dihitung dari tarif × ml + harga botol. Website mengikuti begitu disimpan."
              className="mt-0"
            >
              <form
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
                          <FieldError>
                            {errors[concentration].message}
                          </FieldError>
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
                  {error?.action === "rates" && (
                    <Typography
                      role="alert"
                      variant="caption"
                      className="text-destructive"
                    >
                      {error.message}
                    </Typography>
                  )}
                  <FormButtons
                    pending={saving === "rates"}
                    submitLabel="Simpan tarif"
                    onClose={onClose}
                  />
                </FieldGroup>
              </form>
            </FormBox>
            {special.length > 0 && (
              <div className="flex flex-col gap-3 pt-5 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
                <div>
                  <Typography variant="label">Harga khusus</Typography>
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
                  onClick={() => {
                    flushSync(() => setForm("special"));
                    document.getElementById(SPECIAL_START_ID)?.focus();
                  }}
                >
                  Atur harga khusus
                </Button>
              </div>
            )}
            <div className="flex flex-col gap-3 pt-5 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
              <div className="min-w-0">
                <Typography variant="label">Nama dan keterangan</Typography>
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
                onClick={() => {
                  flushSync(() => setForm("texts"));
                  document.getElementById(TEXTS_START_ID)?.focus();
                }}
              >
                Ubah keterangan
              </Button>
            </div>
            {!getProductPhotos(product.slug) && (
              <Typography
                variant="caption"
                className="pt-5 text-muted-foreground"
              >
                Poster dengan nama parfum ini belum dibuat, jadi fotonya di
                website foto botol Station Parfume.
              </Typography>
            )}
            <div className="pt-6">
              {removing ? (
                <RemoveQuestion
                  id={REMOVE_QUESTION_ID}
                  question={`Hapus ${productTitle(product)}? Ini tidak bisa dibatalkan.`}
                  lines={[
                    "Parfum ini hilang dari website dan dari halaman ini.",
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
                    error?.action === "remove" ? error.message : null
                  }
                  onConfirm={onRemove}
                  onCancel={() => {
                    flushSync(() => setRemoving(false));
                    document.getElementById(REMOVE_BUTTON_ID)?.focus();
                  }}
                />
              ) : (
                <div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
                  <div className="min-w-0">
                    <Typography variant="label">Hapus parfum</Typography>
                    <Typography variant="body" className="mt-1">
                      {product.seed_managed === false
                        ? "Untuk parfum yang tidak dijual lagi. Kalau hanya sementara, pakai “Sembunyikan dari website” di atas."
                        : "Untuk parfum yang tidak dijual lagi. Kalau bibitnya hanya habis sementara, pakai “Tandai bibit habis” di atas."}
                    </Typography>
                  </div>
                  <Button
                    type="button"
                    id={REMOVE_BUTTON_ID}
                    variant="line"
                    size="atelier"
                    className="shrink-0"
                    onClick={() => {
                      flushSync(() => setRemoving(true));
                      document.getElementById(REMOVE_QUESTION_ID)?.focus();
                    }}
                  >
                    Hapus parfum
                  </Button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </fieldset>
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
