import type { Cart, CartItem } from "@/features/cart/types";

export const abuPinusLine: CartItem = {
  id: 1,
  variant_id: 603,
  product_id: 111,
  product_name: "Abu Pinus",
  product_slug: "abu-pinus",
  grade: "regular",
  variant_name: "Abu Pinus, 30 ml, Campur",
  variant_code: "abu-pinus-30-campur",
  unit_price: 50000,
  quantity: 2,
  subtotal: 100000,
  stock: null,
  available: true,
};

export const emasAlmondLine: CartItem = {
  id: 2,
  variant_id: 650,
  product_id: 120,
  product_name: "Emas Almond",
  product_slug: "emas-almond",
  grade: "exclusive",
  variant_name: "Emas Almond, 50 ml, Murni",
  variant_code: "emas-almond-50-murni",
  unit_price: 255000,
  quantity: 1,
  subtotal: 255000,
  stock: null,
  available: true,
};

export const attarGaharuLine: CartItem = {
  id: 3,
  variant_id: 590,
  product_id: 212,
  product_name: "Attar Gaharu",
  product_slug: "attar-gaharu",
  variant_name: "Attar Gaharu",
  variant_code: "attar-gaharu",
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
