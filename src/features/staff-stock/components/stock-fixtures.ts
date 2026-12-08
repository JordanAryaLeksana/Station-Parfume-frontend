import { groupStock } from "../labels";
import type { StockMovement, StockProduct, StockVariant } from "../types";

function variant(
  id: number,
  productId: number,
  stock: number,
  rest: Partial<StockVariant> = {},
): StockVariant {
  return {
    id,
    product_id: productId,
    code: `SKU-${id}`,
    price: 10000,
    stock,
    reserved: 0,
    available: stock,
    is_active: true,
    sellable: true,
    sort_order: id,
    ...rest,
  };
}

export const stockProducts: StockProduct[] = [
  {
    id: 101,
    kind: "general",
    code: "botol-spray",
    name: "Botol spray",
    slug: "botol-spray",
    track_stock: true,
    status: "active",
    sort_order: 1,
    variants: [variant(1, 101, 240, { price: 5000 })],
  },
  {
    id: 102,
    kind: "general",
    code: "souvenir-parfum",
    name: "SOUVENIR PARFUM",
    slug: "souvenir-parfum",
    track_stock: true,
    status: "active",
    sort_order: 2,
    variants: [
      variant(2, 102, 0, {
        label: "Pakai foto",
        price: null,
        is_active: false,
        sellable: false,
      }),
      variant(3, 102, 0, {
        label: "Ga pakai foto",
        price: null,
        is_active: false,
        sellable: false,
      }),
    ],
  },
  {
    id: 103,
    kind: "general",
    code: "parfum-mobil",
    name: "PARFUM MOBIL",
    slug: "parfum-mobil",
    track_stock: true,
    status: "active",
    sort_order: 3,
    variants: [
      variant(4, 103, 12, { label: "Jeruk", reserved: 2, available: 10 }),
      variant(5, 103, 0, { label: "Chocolate" }),
      variant(6, 103, 7, { label: "Lemon" }),
      variant(7, 103, 0, { label: "Mangga" }),
      variant(8, 103, 3, { label: "Capucino" }),
    ],
  },
  {
    id: 104,
    kind: "general",
    code: "reed-diffuser",
    name: "Reed Diffuser pengharum ruangan",
    slug: "reed-diffuser-pengharum-ruangan",
    track_stock: true,
    status: "draft",
    sort_order: 4,
    variants: [variant(9, 104, 6, { price: 55000, sellable: false })],
  },
];

export const stockGroups = groupStock(stockProducts, {
  search: "",
  onlyOut: false,
});

export const stockGroupsOut = groupStock(stockProducts, {
  search: "",
  onlyOut: true,
});

export const stockMovements: StockMovement[] = [
  {
    id: 58,
    variant_id: 4,
    delta: -1,
    stock_after: 12,
    reason: "sale",
    order_id: 21,
    created_at: "2026-12-07T08:14:00Z",
  },
  {
    id: 51,
    variant_id: 4,
    delta: -2,
    stock_after: 13,
    reason: "adjustment",
    user_id: 1,
    note: "Dua botol bocor di rak",
    created_at: "2026-12-05T03:40:00Z",
  },
  {
    id: 44,
    variant_id: 4,
    delta: 10,
    stock_after: 15,
    reason: "restock",
    user_id: 1,
    note: "Kiriman dari pemasok",
    created_at: "2026-12-03T02:05:00Z",
  },
  {
    id: 37,
    variant_id: 4,
    delta: 1,
    stock_after: 5,
    reason: "return",
    order_id: 17,
    user_id: 3,
    created_at: "2026-12-01T09:30:00Z",
  },
  {
    id: 30,
    variant_id: 4,
    delta: 4,
    stock_after: 4,
    reason: "opname",
    user_id: 3,
    created_at: "2026-11-30T01:00:00Z",
  },
];
