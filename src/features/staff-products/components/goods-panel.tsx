"use client";

import { useState } from "react";
import { flushSync } from "react-dom";

import Typography from "@/components/shared/typography";
import { Button } from "@/components/ui/button";

import type { NewChoiceValues } from "../api";
import { choicesNote, type GoodsChanges } from "../labels";
import type { StaffProductDetail } from "../types";
import GoodsForm from "./goods-form";
import NewChoiceForm, {
  EXISTING_CHOICE_ID,
  NEW_CHOICE_ID,
} from "./new-choice-form";
import RemoveQuestion from "./remove-question";

const CHOICE_BUTTON_ID = "barang-pilihan-buka";
const REMOVE_BUTTON_ID = "barang-hapus-buka";
const REMOVE_QUESTION_ID = "barang-hapus-tanya";

export type GoodsAction = "goods" | "choice" | "remove";

type GoodsPanelProps = {
  product: StaffProductDetail;
  saving?: GoodsAction | null;
  error?: { action: GoodsAction; message: string } | null;
  choiceNameError?: string | null;
  onSave: (changes: GoodsChanges) => void;
  onAddChoice: (values: NewChoiceValues) => void;
  onRemove: () => void;
  onFormChange?: () => void;
  onClose: () => void;
};

export default function GoodsPanel({
  product,
  saving = null,
  error = null,
  choiceNameError,
  onSave,
  onAddChoice,
  onRemove,
  onFormChange,
  onClose,
}: GoodsPanelProps) {
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState(false);
  const errorFor = (action: GoodsAction) =>
    error?.action === action ? error.message : null;
  const switchTo = (change: () => void, ...focusIds: string[]) => {
    flushSync(() => {
      change();
      onFormChange?.();
    });
    focusIds
      .map((id) => document.getElementById(id))
      .find(Boolean)
      ?.focus();
  };

  if (adding) {
    return (
      <NewChoiceForm
        product={product}
        pending={saving === "choice"}
        nameError={choiceNameError}
        errorMessage={errorFor("choice")}
        onSubmit={onAddChoice}
        onClose={() => switchTo(() => setAdding(false), CHOICE_BUTTON_ID)}
      />
    );
  }

  return (
    <div>
      <GoodsForm
        product={product}
        pending={saving === "goods"}
        errorMessage={errorFor("goods")}
        onSubmit={onSave}
        onClose={onClose}
      />
      <div className="flex flex-col gap-3 pt-5 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
        <div className="min-w-0">
          <Typography variant="label">Pilihan</Typography>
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
                setAdding(true);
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
      <div className="pt-6">
        {removing ? (
          <RemoveQuestion
            id={REMOVE_QUESTION_ID}
            question={`Hapus ${product.name}? Ini tidak bisa dibatalkan.`}
            lines={[
              "Barang ini hilang dari website, dari halaman ini, dan dari halaman Stok.",
              "Pesanan yang sudah masuk tetap utuh, begitu juga pembayaran dan riwayat stoknya.",
              "Namanya tidak bisa dipakai lagi untuk barang baru.",
            ]}
            confirmLabel="Ya, hapus barang ini"
            pending={saving === "remove"}
            errorMessage={errorFor("remove")}
            onConfirm={onRemove}
            onCancel={() =>
              switchTo(() => setRemoving(false), REMOVE_BUTTON_ID)
            }
          />
        ) : (
          <div className="flex flex-col gap-3 min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between min-[560px]:gap-6">
            <div className="min-w-0">
              <Typography variant="label">Hapus barang</Typography>
              <Typography variant="body" className="mt-1">
                Untuk barang yang tidak dijual lagi. Kalau hanya sementara,
                hilangkan centang “Dijual di website” di atas.
              </Typography>
            </div>
            <Button
              type="button"
              id={REMOVE_BUTTON_ID}
              variant="line"
              size="atelier"
              className="shrink-0"
              disabled={saving !== null}
              onClick={() =>
                switchTo(() => setRemoving(true), REMOVE_QUESTION_ID)
              }
            >
              Hapus barang
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
