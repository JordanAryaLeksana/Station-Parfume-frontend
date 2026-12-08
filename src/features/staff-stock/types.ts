export type ProductStatus = "draft" | "active" | "archived";

export type StockVariant = {
  id: number;
  product_id: number;
  label?: string;
  code: string;
  price: number | null;
  stock: number;
  reserved: number;
  available: number;
  is_active: boolean;
  sellable: boolean;
  sort_order: number;
};

export type StockProductSummary = {
  id: number;
  kind: "perfume" | "general";
  code: string;
  name: string;
  slug: string;
  track_stock: boolean;
  status: ProductStatus;
  sort_order: number;
};

export type StockProduct = StockProductSummary & {
  variants: StockVariant[];
};

export type StockLevel = {
  variant_id: number;
  stock: number;
  reserved: number;
  available: number;
};

export type MovementReason =
  "initial" | "restock" | "sale" | "return" | "adjustment" | "opname";

export type StockMovement = {
  id: number;
  variant_id: number;
  delta: number;
  stock_after: number;
  reason: MovementReason;
  order_id?: number;
  user_id?: number;
  note?: string;
  created_at: string;
};

export type StockChangeKind = "in" | "out" | "count";
