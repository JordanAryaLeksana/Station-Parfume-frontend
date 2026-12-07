import type { Cart, CartItem } from "@/features/cart/types";

export const aignerBlackLine: CartItem = {
  id: 1,
  variant_id: 603,
  product_id: 111,
  product_name: "Aigner Black",
  product_slug: "aigner-black",
  grade: "regular",
  variant_name: "Black, 30 ml, Campur",
  variant_code: "aigner-black-30-campur",
  unit_price: 50000,
  quantity: 2,
  subtotal: 100000,
  stock: null,
  available: true,
};

export const bacaratExclusiveLine: CartItem = {
  id: 2,
  variant_id: 650,
  product_id: 120,
  product_name: "Bacarat",
  product_slug: "bacarat-exclusive",
  grade: "exclusive",
  variant_name: "Bacarat, 50 ml, Murni",
  variant_code: "exclusive-2-bacarat-50-murni",
  unit_price: 255000,
  quantity: 1,
  subtotal: 255000,
  stock: null,
  available: true,
};

export const alRehabLine: CartItem = {
  id: 3,
  variant_id: 590,
  product_id: 212,
  product_name: "AL REHAB / AL TAJH / NON ALKOHOL / PARFUM ARAB",
  product_slug: "al-rehab-al-tajh-non-alkohol-parfum-arab",
  variant_name: "AL REHAB / AL TAJH / NON ALKOHOL / PARFUM ARAB",
  variant_code: "al-rehab-al-tajh-non-alkohol-parfum-arab",
  unit_price: 20000,
  quantity: 3,
  subtotal: 60000,
  stock: 5,
  available: true,
};

export const soldOutLine: CartItem = {
  id: 4,
  variant_id: 595,
  product_id: 201,
  product_name: "Botol spray",
  product_slug: "botol-spray",
  variant_name: "Botol spray",
  variant_code: "botol-spray",
  unit_price: 5000,
  quantity: 2,
  subtotal: 10000,
  stock: 0,
  available: false,
};

export function cartOf(items: CartItem[]): Cart {
  const counted = items.filter((item) => item.available);

  return {
    id: 1,
    items,
    total_quantity: counted.reduce((sum, item) => sum + item.quantity, 0),
    total_price: counted.reduce((sum, item) => sum + item.subtotal, 0),
  };
}
