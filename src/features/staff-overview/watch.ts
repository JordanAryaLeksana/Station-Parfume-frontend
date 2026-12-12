import {
  perfumeHref,
  perfumeName,
  perfumeRows,
} from "@/features/staff-products/labels";
import type { StaffProduct } from "@/features/staff-products/types";
import { variantTitle } from "@/features/staff-stock/labels";
import type { StockProduct } from "@/features/staff-stock/types";

export const LOW_STOCK = 3;

export type WatchedItem = {
  id: number;
  name: string;
  href?: string;
};

export type WatchedGoods = WatchedItem & {
  stock: number;
};

export function lowStock(products: StockProduct[]): WatchedGoods[] {
  return products
    .filter((product) => product.status === "active")
    .flatMap((product) =>
      product.variants
        .filter((variant) => variant.is_active && variant.stock <= LOW_STOCK)
        .map((variant) => ({
          id: variant.id,
          name: variantTitle(product, variant),
          stock: variant.stock,
        })),
    )
    .sort(
      (first, second) =>
        first.stock - second.stock || first.name.localeCompare(second.name),
    );
}

export function perfumesOut(products: StaffProduct[]): WatchedItem[] {
  return perfumeRows(products)
    .filter(
      (row) =>
        row.product.status === "active" &&
        row.scent.is_active &&
        row.scent.out_of_stock,
    )
    .map((row) => ({
      id: row.scent.id,
      name: perfumeName(row),
      href: perfumeHref(row),
    }))
    .sort((first, second) => first.name.localeCompare(second.name));
}
