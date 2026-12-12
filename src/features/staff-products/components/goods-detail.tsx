"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import Link from "next/link";
import { CheckIcon } from "lucide-react";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";

import type { NewChoiceValues } from "../api";
import { choicesNote, goodsOffSale, type GoodsChanges } from "../labels";
import type { StaffProductDetail } from "../types";
import GoodsForm from "./goods-form";
import NewChoiceForm, {
  EXISTING_CHOICE_ID,
  NEW_CHOICE_ID,
} from "./new-choice-form";
import RemoveQuestion from "./remove-question";

const LINK = "underline underline-offset-4 hover:text-gold-accent";
const REMOVE_BUTTON_ID = "barang-hapus-buka";
const REMOVE_QUESTION_ID = "barang-hapus-tanya";

export const CHOICE_BUTTON_ID = "barang-pilihan-buka";

export type GoodsAction = "goods" | "choice" | "remove";

export type GoodsOutcome = {
  action: GoodsAction;
  text: string;
  failed?: boolean;
};

type GoodsDetailProps = {
  product: StaffProductDetail;
  addingChoice?: boolean;
  onAddingChoice?: (adding: boolean) => void;
  saving?: GoodsAction | null;
  outcome?: GoodsOutcome | null;
  choiceNameError?: string | null;
  onSave: (changes: GoodsChanges) => void;
  onAddChoice: (values: NewChoiceValues) => void;
  onRemove: () => void;
};

export default function GoodsDetail({
  product,
  addingChoice = false,
  onAddingChoice,
  saving = null,
  outcome = null,
  choiceNameError,
  onSave,
  onAddChoice,
  onRemove,
}: GoodsDetailProps) {
  const [removing, setRemoving] = useState(false);
  const reason = goodsOffSale(product);
  const failed = (action: GoodsAction) =>
    outcome?.action === action && outcome.failed ? outcome.text : null;
  const saved = (action: GoodsAction) =>
    outcome?.action === action && !outcome.failed ? (
      <Typography variant="caption" className="mt-3 flex items-start gap-2">
        <CheckIcon
          aria-hidden
          className="mt-0.5 size-3.5 shrink-0 text-gold-accent"
          strokeWidth={2}
        />
        {outcome.text}
      </Typography>
    ) : null;
  const switchTo = (change: () => void, ...focusIds: string[]) => {
    flushSync(change);
    focusIds
      .map((id) => document.getElementById(id))
      .find(Boolean)
      ?.focus();
  };

  return (
    <div className="mt-8 grid gap-10 [grid-template-areas:'status'_'main'_'end'] min-[1180px]:grid-cols-[minmax(0,1fr)_22rem] min-[1180px]:grid-rows-[auto_1fr] min-[1180px]:gap-x-14 min-[1180px]:[grid-template-areas:'main_status'_'main_end']">
      <section
        aria-labelledby="barang-website-judul"
        className="border border-border bg-card p-5 [grid-area:status]"
      >
        <Typography as="h2" id="barang-website-judul" variant="label">
          Di website
        </Typography>
        <Typography variant="body" className="mt-1">
          {reason
            ? `${reason}.`
            : "Dijual. Pembeli bisa membeli semua pilihannya."}
        </Typography>
        {product.status === "active" && (
          <Typography
            variant="caption"
            className="mt-5 border-t border-border pt-5 text-muted-foreground"
          >
            <Link href={`/produk/${product.slug}`} className={LINK}>
              Lihat halamannya di website
            </Link>
          </Typography>
        )}
      </section>

      <div className="flex min-w-0 flex-col gap-10 [grid-area:main]">
        {addingChoice ? (
          <NewChoiceForm
            product={product}
            pending={saving === "choice"}
            nameError={choiceNameError}
            errorMessage={failed("choice")}
            onSubmit={onAddChoice}
            onClose={() =>
              switchTo(() => onAddingChoice?.(false), CHOICE_BUTTON_ID)
            }
          />
        ) : (
          <>
            <div>
              <GoodsForm
                product={product}
                pending={saving === "goods"}
                errorMessage={failed("goods")}
                onSubmit={onSave}
              />
              {saved("goods")}
            </div>
            <section
              aria-labelledby="barang-pilihan-judul"
              className="border-t border-border pt-6"
            >
              <div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
                <div className="min-w-0">
                  <Typography as="h2" id="barang-pilihan-judul" variant="label">
                    Pilihan
                  </Typography>
                  <Typography variant="body" className="mt-1">
                    {choicesNote(product)}
                  </Typography>
                </div>
                <Button
                  type="button"
                  id={CHOICE_BUTTON_ID}
                  variant="line"
                  size="atelier"
                  className="shrink-0"
                  disabled={saving !== null}
                  onClick={() =>
                    switchTo(
                      () => {
                        onAddingChoice?.(true);
                        setRemoving(false);
                      },
                      EXISTING_CHOICE_ID,
                      NEW_CHOICE_ID,
                    )
                  }
                >
                  Tambah pilihan
                </Button>
              </div>
              {saved("choice")}
            </section>
          </>
        )}
      </div>

      <section
        aria-labelledby={removing ? undefined : "barang-hapus-judul"}
        className="border-t border-border pt-6 [grid-area:end] min-[1180px]:self-start"
      >
        {removing ? (
          <RemoveQuestion
            id={REMOVE_QUESTION_ID}
            question={`Hapus ${product.name}? Ini tidak bisa dibatalkan.`}
            lines={[
              "Barang ini hilang dari website, dari halaman Produk, dan dari halaman Stok.",
              "Pesanan yang sudah masuk tetap utuh, begitu juga pembayaran dan riwayat stoknya.",
              "Namanya tidak bisa dipakai lagi untuk barang baru.",
            ]}
            confirmLabel="Ya, hapus barang ini"
            pending={saving === "remove"}
            errorMessage={failed("remove")}
            onConfirm={onRemove}
            onCancel={() =>
              switchTo(() => setRemoving(false), REMOVE_BUTTON_ID)
            }
          />
        ) : (
          <>
            <Typography as="h2" id="barang-hapus-judul" variant="label">
              Hapus barang
            </Typography>
            <Typography variant="body" className="mt-1">
              Untuk barang yang tidak dijual lagi. Kalau hanya sementara,
              hilangkan centang “Dijual di website” pada pilihannya.
            </Typography>
            <Button
              type="button"
              id={REMOVE_BUTTON_ID}
              variant="line"
              size="atelier"
              className="mt-4 w-full min-[560px]:w-auto min-[1180px]:w-full"
              disabled={saving !== null}
              onClick={() =>
                switchTo(() => setRemoving(true), REMOVE_QUESTION_ID)
              }
            >
              Hapus barang
            </Button>
          </>
        )}
      </section>
    </div>
  );
}
