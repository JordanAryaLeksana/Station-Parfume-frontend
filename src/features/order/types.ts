import type { Concentration, Grade } from "@/features/catalog/types";

export type OrderStatus =
  | "PENDING_PAYMENT"
  | "PAID"
  | "PROCESSING"
  | "SHIPPED"
  | "RETURNED"
  | "COMPLETED"
  | "CANCELLED"
  | "EXPIRED"
  | "REFUNDED";

export type DeliveryMethod = "courier" | "pickup";

export type ShippingPayment = "cod" | "free" | "paid";

export type PaymentStatus =
  "PENDING" | "PAID" | "EXPIRED" | "CANCELLED" | "FAILED" | "REFUNDED";

export type OrderItem = {
  id: number;
  order_id: number;
  variant_id?: number;
  product_id?: number;
  product_name: string;
  grade?: Grade;
  scent_name?: string;
  size_label?: string;
  volume_ml?: number;
  concentration?: Concentration;
  variant_label?: string;
  variant_name?: string;
  variant_code: string;
  image_url?: string;
  unit_price: number;
  price_per_ml?: number;
  bottle_price?: number;
  quantity: number;
  subtotal: number;
  weight_gram: number;
  track_stock: boolean;
  created_at: string;
};

export type Payment = {
  id: number;
  order_id: number;
  provider: string;
  reference_id: string;
  checkout_url?: string;
  payment_method?: string;
  payment_channel?: string;
  amount: number;
  currency: "IDR";
  status: PaymentStatus;
  expires_at?: string;
  paid_at?: string;
  created_at: string;
  updated_at: string;
};

export type Order = {
  id: number;
  order_no: string;
  user_id: number;
  status: OrderStatus;
  subtotal: number;
  shipping_fee: number;
  total: number;
  total_quantity: number;
  delivery_method: DeliveryMethod;
  courier?: string;
  shipping_payment?: ShippingPayment;
  cod_agreed_at?: string;
  tracking_number?: string;
  recipient_name: string;
  recipient_phone: string;
  shipping_province: string;
  shipping_city: string;
  shipping_district: string;
  shipping_postal: string;
  shipping_address: string;
  buyer_note?: string;
  paid_at?: string;
  processed_at?: string;
  shipped_at?: string;
  returned_at?: string;
  completed_at?: string;
  cancelled_at?: string;
  cancel_reason?: string;
  refunded_at?: string;
  refund_amount?: number;
  expires_at?: string;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
  payments?: Payment[];
};

export type PaymentSession = {
  id: number;
  order_id: number;
  provider: string;
  reference_id: string;
  status: PaymentStatus;
  checkout_url: string | null;
  amount: number;
  currency: "IDR";
  expires_at?: string;
  paid_at?: string;
  created_at: string;
};

export type ShippingRegion = {
  province: string;
  cities?: string[];
};

export type ShippingOption = {
  courier: string;
  name: string;
  payment: "cod" | "free";
  needs_resi: boolean;
  regions?: ShippingRegion[];
};

export type ShippingInfo = {
  provinces: string[];
  options: ShippingOption[];
};
