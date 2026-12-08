"use client";

import type * as React from "react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Checkbox } from "@/components/ui/checkbox";

import {
  offSaleReason,
  perfumeName,
  rowButtonId,
  scentRatesText,
} from "../labels";
import type { PerfumeRow } from "../types";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export type ProductDone = { scentId: number; text: string };

export type ProductSelection = {
  ids: number[];
  disabled?: boolean;
  onToggle: (scentId: number) => void;
  onContinue: () => void;
};

type ProductListProps = {
  rows: PerfumeRow[];
  openId?: number | null;
  onToggle: (scentId: number) => void;
  done?: ProductDone | null;
  panel?: React.ReactNode;
  selection?: ProductSelection | null;
};

export default function ProductList({
  rows,
  openId = null,
  onToggle,
  done,
  panel,
  selection,
}: ProductListProps) {
  return (
    <div className="mt-4">
      <ul className="border-t border-border">
        {rows.map((row) => {
          const { scent } = row;
          const open = openId === scent.id;
          const panelId = `produk-panel-${scent.id}`;

          return (
            <li key={scent.id} className="border-b border-border">
              {selection ? (
                <label className="flex cursor-pointer items-center gap-3 py-3">
                  <Checkbox
                    checked={selection.ids.includes(scent.id)}
                    disabled={selection.disabled}
                    onChange={() => selection.onToggle(scent.id)}
                  />
                  <RowText row={row} />
                </label>
              ) : (
                <>
                  <button
                    type="button"
                    id={rowButtonId(scent.id)}
                    aria-expanded={open}
                    aria-controls={open ? panelId : undefined}
                    onClick={() => onToggle(scent.id)}
                    className="group flex w-full items-center gap-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <RowText row={row} />
                    <ChevronDownIcon
                      aria-hidden
                      className={cn(
                        "size-4 shrink-0 text-muted-foreground motion-safe:transition-transform",
                        open && "rotate-180",
                      )}
                      strokeWidth={1.5}
                    />
                  </button>
                  {done?.scentId === scent.id && !open && (
                    <Typography
                      variant="caption"
                      className="flex items-start gap-2 pt-1 pb-3"
                    >
                      <CheckIcon
                        aria-hidden
                        className="mt-0.5 size-3.5 shrink-0 text-gold-accent"
                        strokeWidth={2}
                      />
                      {done.text}
                    </Typography>
                  )}
                  {open && (
                    <div id={panelId} className="pb-6">
                      {panel}
                    </div>
                  )}
                </>
              )}
            </li>
          );
        })}
      </ul>
      {selection && (
        <div className="sticky bottom-0 z-10 -mt-px flex items-center justify-between gap-4 border-y border-border bg-background py-3">
          <Typography as="span" variant="caption" className="tabular-nums">
            {selection.ids.length} parfum dicentang
          </Typography>
          <button
            type="button"
            onClick={selection.onContinue}
            className={cn(LINK, "text-sm")}
          >
            Isi tarif baru
          </button>
        </div>
      )}
    </div>
  );
}

function RowText({ row }: { row: PerfumeRow }) {
  const reason = offSaleReason(row);

  return (
    <span className="min-w-0 flex-1">
      <span className="flex items-baseline justify-between gap-3">
        <Typography
          as="span"
          variant="body"
          className="font-semibold transition-colors group-hover:text-gold-accent"
        >
          {perfumeName(row)}
        </Typography>
        {row.scent.out_of_stock && (
          <Typography
            as="span"
            variant="label"
            className="shrink-0 text-gold-accent"
          >
            <span className="sr-only">, </span>
            Bibit habis
          </Typography>
        )}
      </span>
      <Typography
        as="span"
        variant="caption"
        className="block text-muted-foreground tabular-nums"
      >
        <span className="sr-only">, </span>
        {scentRatesText(row.scent)}
      </Typography>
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
  );
}
