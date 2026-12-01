import type { Order, OrderStatus, PaymentStatus } from "@/features/order/types";

export type StaffAction =
  | "process"
  | "ship"
  | "update_shipping"
  | "return"
  | "complete"
  | "cancel"
  | "refund"
  | "to_pickup";

export type StaffBuyer = {
  id: number;
  name: string;
  email: string;
  phone?: string;
};

export type StaffPayment = {
  id: number;
  reference_id: string;
  status: PaymentStatus;
  amount: number;
  payment_method?: string;
  payment_channel?: string;
  failure_reason?: string;
  paid_at?: string;
  created_at: string;
};

export type OrderEvent = {
  id: number;
  order_id: number;
  action: string;
  status_from?: OrderStatus;
  status_to?: OrderStatus;
  actor_user_id?: number;
  note?: string;
  data?: Record<string, unknown>;
  created_at: string;
};

export type StaffOrder = Omit<Order, "payments"> & {
  buyer: StaffBuyer;
  payments?: StaffPayment[];
  events?: OrderEvent[];
  actions: StaffAction[];
};

export type StaffOrderPage = {
  orders: StaffOrder[];
  total: number;
};

export type OrderCounts = Partial<Record<OrderStatus, number>>;
