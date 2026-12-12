"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRightIcon } from "lucide-react";

import Typography from "@/components/shared/typography";
import { rowClickIgnored } from "@/lib/row-click";

import {
  goodsCaption,
  goodsHref,
  goodsOffSale,
  goodsPriceText,
  hasChoices,
} from "../labels";
import type { StaffProductDetail } from "../types";

export default function GoodsList({ goods }: { goods: StaffProductDetail[] }) {
  const router = useRouter();

  return (
    <div className="mt-4">
      <ul className="border-t border-border min-[720px]:hidden">
        {goods.map((product) => {
          const reason = goodsOffSale(product);

          return (
            <li key={product.id} className="border-b border-border">
              <Link
                href={goodsHref(product)}
                className="group flex items-center gap-3 py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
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
                <ChevronRightIcon
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground"
                  strokeWidth={1.5}
                />
              </Link>
            </li>
          );
        })}
      </ul>

      <table className="hidden w-full border-collapse min-[720px]:table">
        <caption className="sr-only">
          Barang jadi, buka satu untuk mengubahnya
        </caption>
        <thead>
          <tr className="border-b border-border">
            <th scope="col" className="py-3 pr-4 text-left align-bottom">
              <Typography
                as="span"
                variant="label"
                className="text-muted-foreground"
              >
                Barang
              </Typography>
            </th>
            <th scope="col" className="w-28 py-3 pr-4 text-right align-bottom">
              <Typography
                as="span"
                variant="label"
                className="text-muted-foreground"
              >
                Pilihan
              </Typography>
            </th>
            <th scope="col" className="w-56 py-3 text-right align-bottom">
              <Typography
                as="span"
                variant="label"
                className="text-muted-foreground"
              >
                Harga
              </Typography>
            </th>
          </tr>
        </thead>
        <tbody>
          {goods.map((product) => {
            const reason = goodsOffSale(product);

            return (
              <tr
                key={product.id}
                onClick={(event) => {
                  if (!rowClickIgnored(event)) {
                    router.push(goodsHref(product));
                  }
                }}
                className="group cursor-pointer border-b border-border transition-colors duration-200 hover:bg-muted/50"
              >
                <td className="py-3 pr-4 align-top">
                  <Link
                    href={goodsHref(product)}
                    className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <Typography
                      as="span"
                      variant="body"
                      className="block font-semibold transition-colors group-hover:text-gold-accent"
                    >
                      {product.name}
                    </Typography>
                  </Link>
                  {reason && (
                    <Typography
                      as="span"
                      variant="caption"
                      className="block text-muted-foreground"
                    >
                      {reason}
                    </Typography>
                  )}
                </td>
                <td className="py-3 pr-4 text-right align-top">
                  <Typography
                    as="span"
                    variant="caption"
                    className="text-muted-foreground tabular-nums"
                  >
                    {hasChoices(product)
                      ? product.variants.length
                      : "Tanpa pilihan"}
                  </Typography>
                </td>
                <td className="py-3 text-right align-top">
                  <Typography
                    as="span"
                    variant="caption"
                    className="tabular-nums"
                  >
                    {goodsPriceText(product)}
                  </Typography>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
