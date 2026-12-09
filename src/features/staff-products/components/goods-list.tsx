"use client";

import type * as React from "react";
import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { cn } from "cn";

import Typography from "@/components/shared/typography";

import { goodsCaption, goodsOffSale, goodsRowButtonId } from "../labels";
import type { StaffProductDetail } from "../types";

export type GoodsDone = { productId: number; text: string };

type GoodsListProps = {
  goods: StaffProductDetail[];
  openId?: number | null;
  onToggle: (productId: number) => void;
  done?: GoodsDone | null;
  panel?: React.ReactNode;
};

export default function GoodsList({
  goods,
  openId = null,
  onToggle,
  done,
  panel,
}: GoodsListProps) {
  return (
    <ul className="mt-4 border-t border-border">
      {goods.map((product) => {
        const open = openId === product.id;
        const panelId = `barang-panel-${product.id}`;
        const reason = goodsOffSale(product);

        return (
          <li key={product.id} className="border-b border-border">
            <button
              type="button"
              id={goodsRowButtonId(product.id)}
              aria-expanded={open}
              aria-controls={open ? panelId : undefined}
              onClick={() => onToggle(product.id)}
              className="group flex w-full items-center gap-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <span className="min-w-0 flex-1">
                <Typography
                  as="span"
                  variant="body"
                  className="block font-semibold transition-colors group-hover:text-gold-accent"
                >
                  {product.name}
                </Typography>
                <Typography
                  as="span"
                  variant="caption"
                  className="block text-muted-foreground tabular-nums"
                >
                  <span className="sr-only">, </span>
                  {goodsCaption(product)}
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
              <ChevronDownIcon
                aria-hidden
                className={cn(
                  "size-4 shrink-0 text-muted-foreground motion-safe:transition-transform",
                  open && "rotate-180",
                )}
                strokeWidth={1.5}
              />
            </button>
            {done?.productId === product.id && !open && (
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
          </li>
        );
      })}
    </ul>
  );
}
