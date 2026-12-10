import type {
  Audience,
  Concentration,
  Grade,
  Occasion,
  Scent,
  Size,
} from "@/features/catalog/types";

export type ProductStatus = "draft" | "active" | "archived";

export type StaffProduct = {
  id: number;
  category_id: number;
  kind: "perfume" | "general";
  code: string;
  name: string;
  slug: string;
  description: string;
  grade?: Grade;
  inspired_by?: string;
  audience?: Audience;
  occasions?: Occasion[];
  note_primary?: string;
  note_secondary?: string;
  status: ProductStatus;
  sort_order: number;
  seed_managed: boolean;
  track_stock: boolean;
  scents?: Scent[];
};

export type StaffVariant = {
  id: number;
  scent_id?: number;
  size_id?: number;
  size?: Size;
  concentration?: Concentration;
  label?: string;
  code: string;
  price: number | null;
  list_price: number | null;
  is_active: boolean;
  sellable: boolean;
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
