"use client";

import type * as React from "react";
import { flushSync } from "react-dom";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";

import type { AdjustStockInput } from "../api";
import {
  offSaleReason,
  rowButtonId,
  variantTitle,
  type StockGroup,
} from "../labels";
import type { StockProduct, StockVariant } from "../types";
import StockAdjustForm, { QUANTITY_INPUT_ID } from "./stock-adjust-form";

export type StockDone = { variantId: number; text: string };

type StockListProps = {
  groups: StockGroup[];
  openId?: number | null;
  onToggle: (variantId: number) => void;
  pending?: boolean;
  errorMessage?: string | null;
  done?: StockDone | null;
  onSubmit: (input: AdjustStockInput) => void;
  history?: React.ReactNode;
};

export default function StockList({
  groups,
  openId = null,
  onToggle,
  pending = false,
  errorMessage,
  done,
  onSubmit,
  history,
}: StockListProps) {
  const rowProps = (product: StockProduct, variant: StockVariant) => ({
    product,
    variant,
    open: openId === variant.id,
    onToggle,
    pending,
    errorMessage,
    doneText: done?.variantId === variant.id ? done.text : null,
    onSubmit,
    history,
  });

  return (
    <div className="mt-4">
      <div aria-hidden className="flex justify-between gap-4 pr-7 pb-2">
        <Typography as="span" variant="label" className="text-muted-foreground">
          Barang
        </Typography>
        <Typography as="span" variant="label" className="text-muted-foreground">
          Stok di toko
        </Typography>
      </div>
      <ul className="border-t border-border">
        {groups.map(({ product, variants }) => {
          const total = product.variants.length;

          return (
            <li key={product.id} className="border-b border-border">
              {total === 1 && !product.variants[0].label ? (
                <StockRow {...rowProps(product, variants[0])} standalone />
              ) : (
                <>
                  <div className="flex items-baseline justify-between gap-4 pt-4 pb-2">
                    <Typography
                      as="h2"
                      variant="body"
                      className="font-semibold"
                    >
                      {product.name}
                    </Typography>
                    <Typography
                      as="span"
                      variant="caption"
                      className="shrink-0 text-muted-foreground tabular-nums"
                    >
                      {variants.length === total
                        ? `${total} pilihan`
                        : `${variants.length} dari ${total} pilihan`}
                    </Typography>
                  </div>
                  <ul className="pl-4">
                    {variants.map((variant) => (
                      <li key={variant.id} className="border-t border-border">
                        <StockRow {...rowProps(product, variant)} />
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

type StockRowProps = {
  product: StockProduct;
  variant: StockVariant;
  standalone?: boolean;
  open: boolean;
  onToggle: (variantId: number) => void;
  pending: boolean;
  errorMessage?: string | null;
  doneText: string | null;
  onSubmit: (input: AdjustStockInput) => void;
  history?: React.ReactNode;
};

function StockRow({
  product,
  variant,
  standalone = false,
  open,
  onToggle,
  pending,
  errorMessage,
  doneText,
  onSubmit,
  history,
}: StockRowProps) {
  const panelId = `stok-panel-${variant.id}`;
  const reason = offSaleReason(product, variant);

  return (
    <>
      <button
        type="button"
        id={rowButtonId(variant.id)}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => {
          flushSync(() => onToggle(variant.id));
          if (!open) {
            document.getElementById(QUANTITY_INPUT_ID)?.focus();
          }
        }}
        className="group flex w-full items-center gap-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span className="min-w-0 flex-1">
          <Typography
            as="span"
            variant="body"
            className={cn(
              "block transition-colors group-hover:text-gold-accent",
              standalone && "font-semibold",
            )}
          >
            {!standalone && <span className="sr-only">{product.name}, </span>}
            {standalone ? product.name : variant.label || variant.code}
          </Typography>
          {variant.reserved > 0 && (
            <Typography
              as="span"
              variant="caption"
              className="block text-muted-foreground tabular-nums"
            >
              <span className="sr-only">, </span>
              {variant.reserved} ditahan pesanan yang belum dibayar ·{" "}
              {variant.available} bisa dibeli
            </Typography>
          )}
          {reason && (
            <Typography
              as="span"
              variant="caption"
              className="block text-muted-foreground"
            >
              <span className="sr-only">, </span>
              {reason}
            </Typography>
          )}
        </span>
        <span className="sr-only">, stok di toko: </span>
        {variant.stock === 0 ? (
          <Typography
            as="span"
            variant="label"
            className="shrink-0 text-gold-accent"
          >
            Habis
          </Typography>
        ) : (
          <Typography as="span" variant="price" className="shrink-0">
            {variant.stock}
          </Typography>
        )}
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "size-4 shrink-0 text-muted-foreground motion-safe:transition-transform",
            open && "rotate-180",
          )}
          strokeWidth={1.5}
        />
      </button>
      {doneText && !open && (
        <Typography
          variant="caption"
          className="flex items-start gap-2 pt-1 pb-3"
        >
          <CheckIcon
            aria-hidden
            className="mt-0.5 size-3.5 shrink-0 text-gold-accent"
            strokeWidth={2}
          />
          {doneText}
        </Typography>
      )}
      {open && (
        <div id={panelId} className="pb-6">
          <StockAdjustForm
            title={`Ubah stok ${variantTitle(product, variant)}`}
            variant={variant}
            pending={pending}
            errorMessage={errorMessage}
            onSubmit={onSubmit}
            onClose={() => {
              onToggle(variant.id);
              document.getElementById(rowButtonId(variant.id))?.focus();
            }}
          />
          <div className="mt-6">{history}</div>
        </div>
      )}
    </>
  );
}
