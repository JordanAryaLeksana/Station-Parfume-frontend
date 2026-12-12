"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRightIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";
import { Checkbox } from "@/components/ui/checkbox";
import { BLEND_ORDER, BLENDS } from "@/features/catalog/blends";
import { formatRupiah } from "@/lib/format";
import { rowClickIgnored } from "@/lib/row-click";

import {
  offSaleReason,
  perfumeHref,
  perfumeName,
  rateOf,
  scentRatesText,
} from "../labels";
import type { PerfumeRow } from "../types";

const LINK = "underline underline-offset-4 hover:text-gold-accent";

export type ProductSelection = {
  ids: number[];
  disabled?: boolean;
  onToggle: (scentId: number) => void;
  onContinue: () => void;
};

type ProductListProps = {
  rows: PerfumeRow[];
  selection?: ProductSelection | null;
};

export default function ProductList({ rows, selection }: ProductListProps) {
  const router = useRouter();

  return (
    <div className="mt-4">
      <ul className="border-t border-border min-[720px]:hidden">
        {rows.map((row) => (
          <li key={row.scent.id} className="border-b border-border">
            {selection ? (
              <label className="flex cursor-pointer items-center gap-3 py-3">
                <Checkbox
                  checked={selection.ids.includes(row.scent.id)}
                  disabled={selection.disabled}
                  onChange={() => selection.onToggle(row.scent.id)}
                />
                <RowText row={row} />
              </label>
            ) : (
              <Link
                href={perfumeHref(row)}
                className="group flex items-center gap-3 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <RowText row={row} />
                <ChevronRightIcon
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground"
                  strokeWidth={1.5}
                />
              </Link>
            )}
          </li>
        ))}
      </ul>

      <table className="hidden w-full border-collapse min-[720px]:table">
        <caption className="sr-only">
          {selection
            ? "Parfum, centang yang tarifnya mau diubah"
            : "Parfum, buka satu untuk mengubahnya"}
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="py-3 pr-4 text-left align-bottom">
              <Typography
                as="span"
                variant="label"
                className="text-muted-foreground"
              >
                Parfum
              </Typography>
            </th>
            {BLEND_ORDER.map((concentration) => (
              <th
                key={concentration}
                scope="col"
                className="w-36 py-3 pr-4 text-right align-bottom"
              >
                <Typography
                  as="span"
                  variant="label"
                  className="text-muted-foreground"
                >
                  {BLENDS[concentration].name} per ml
                </Typography>
              </th>
            ))}
            <th scope="col" className="w-28 py-3 text-left align-bottom">
              <Typography
                as="span"
                variant="label"
                className="text-muted-foreground"
              >
                Bibit
              </Typography>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const { scent } = row;
            const reason = offSaleReason(row);
            const name = (
              <Typography
                as="span"
                variant="body"
                className="block font-semibold transition-colors group-hover:text-gold-accent"
              >
                {perfumeName(row)}
              </Typography>
            );

            return (
              <tr
                key={scent.id}
                onClick={(event) => {
                  if (rowClickIgnored(event)) {
                    return;
                  }
                  if (selection) {
                    if (!selection.disabled) {
                      selection.onToggle(scent.id);
                    }
                    return;
                  }
                  router.push(perfumeHref(row));
                }}
                className="group cursor-pointer border-b border-border transition-colors duration-200 hover:bg-muted/50"
              >
                <td className="py-3 pr-4 align-top">
                  {selection ? (
                    <label className="flex cursor-pointer items-start gap-3">
                      <Checkbox
                        checked={selection.ids.includes(scent.id)}
                        disabled={selection.disabled}
                        onChange={() => selection.onToggle(scent.id)}
                        className="mt-0.5"
                      />
                      {name}
                    </label>
                  ) : (
                    <Link
                      href={perfumeHref(row)}
                      className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {name}
                    </Link>
                  )}
                  {reason && (
                    <Typography
                      as="span"
                      variant="caption"
                      className={cn(
                        "block text-muted-foreground",
                        selection && "pl-8",
                      )}
                    >
                      {reason}
                    </Typography>
                  )}
                </td>
                {BLEND_ORDER.map((concentration) => {
                  const rate = rateOf(scent, concentration);

                  return (
                    <td
                      key={concentration}
                      className="py-3 pr-4 text-right align-top"
                    >
                      <Typography
                        as="span"
                        variant="caption"
                        className={cn(
                          "tabular-nums",
                          rate === null && "text-muted-foreground",
                        )}
                      >
                        {rate === null ? "Belum ada" : formatRupiah(rate)}
                      </Typography>
                    </td>
                  );
                })}
                <td className="py-3 align-top">
                  {scent.out_of_stock ? (
                    <Typography
                      as="span"
                      variant="label"
                      className="text-gold-accent"
                    >
                      Habis
                    </Typography>
                  ) : (
                    <Typography
                      as="span"
                      variant="caption"
                      className="text-muted-foreground"
                    >
                      Tersedia
                    </Typography>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {selection && (
        <div className="sticky bottom-[var(--staff-bar,0px)] z-10 -mt-px flex items-center justify-between gap-4 border-y border-border bg-background py-3">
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
