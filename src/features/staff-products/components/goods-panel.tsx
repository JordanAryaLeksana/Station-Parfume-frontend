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

const CHOICE_BUTTON_ID = "barang-pilihan-buka";

type GoodsPanelProps = {
  product: StaffProductDetail;
  saving?: "goods" | "choice" | null;
  errorMessage?: string | null;
  choiceNameError?: string | null;
  onSave: (changes: GoodsChanges) => void;
  onAddChoice: (values: NewChoiceValues) => void;
  onFormChange?: () => void;
  onClose: () => void;
};

export default function GoodsPanel({
  product,
  saving = null,
  errorMessage,
  choiceNameError,
  onSave,
  onAddChoice,
  onFormChange,
  onClose,
}: GoodsPanelProps) {
  const [adding, setAdding] = useState(false);

  if (adding) {
    return (
      <NewChoiceForm
        product={product}
        pending={saving === "choice"}
        nameError={choiceNameError}
        errorMessage={errorMessage}
        onSubmit={onAddChoice}
        onClose={() => {
          flushSync(() => {
            setAdding(false);
            onFormChange?.();
          });
          document.getElementById(CHOICE_BUTTON_ID)?.focus();
        }}
      />
    );
  }

  return (
    <div>
      <GoodsForm
        product={product}
        pending={saving === "goods"}
        errorMessage={errorMessage}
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
          onClick={() => {
            flushSync(() => {
              setAdding(true);
              onFormChange?.();
            });
            (
              document.getElementById(EXISTING_CHOICE_ID) ??
              document.getElementById(NEW_CHOICE_ID)
            )?.focus();
          }}
        >
          Tambah pilihan
        </Button>
      </div>
    </div>
  );
}
