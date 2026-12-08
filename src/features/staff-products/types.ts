import type {
  Concentration,
  Grade,
  Scent,
  Size,
} from "@/features/catalog/types";

export type ProductStatus = "draft" | "active" | "archived";

export type StaffProduct = {
  id: number;
  kind: "perfume" | "general";
  code: string;
  name: string;
  slug: string;
  grade?: Grade;
  status: ProductStatus;
  sort_order: number;
  scents?: Scent[];
};

export type StaffVariant = {
  id: number;
  scent_id?: number;
  size_id?: number;
  size?: Size;
  concentration?: Concentration;
  code: string;
  price: number | null;
  list_price: number | null;
  is_active: boolean;
  sort_order: number;
};

export type StaffProductDetail = StaffProduct & {
  sizes?: Size[];
  variants: StaffVariant[];
};

export type PerfumeRow = {
  product: StaffProduct;
  scent: Scent;
};

export type Rates = {
  murni: number;
  campur: number;
};

export type RateTier = {
  murni: number | null;
  campur: number | null;
  scentIds: number[];
};
