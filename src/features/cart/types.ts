import type { Grade } from "@/features/catalog/types";

export type CartItem = {
  id: number;
  variant_id: number;
  product_id: number;
  product_name: string;
  product_slug: string;
  grade?: Grade;
  variant_name: string;
  variant_code: string;
  image_url?: string;
  unit_price: number;
  compare_at_price?: number;
  quantity: number;
  subtotal: number;
  stock: number | null;
  available: boolean;
};

export type Cart = {
  id: number;
  items: CartItem[];
  total_quantity: number;
  total_price: number;
};
