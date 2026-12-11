import {
  paidOrder,
  readyForPickupOrder,
  returnedOrder,
  shippedCodOrder,
  unpaidOrder,
} from "@/features/order/components/order-fixtures";
import type { Order } from "@/features/order/types";

import type { OrderEvent, StaffOrder, StaffPayment } from "../types";

const buyer = { id: 2, name: "Pilot", email: "pembeli@contoh.id" };

const paidPayment: StaffPayment = {
  id: 31,
  reference_id: "SP261130A1B2C3D4P01",
  status: "PAID",
  amount: 355000,
  payment_method: "VIRTUAL_ACCOUNT",
  payment_channel: "VIRTUAL_ACCOUNT_BANK_MANDIRI",
  paid_at: "2026-11-30T12:56:51Z",
  created_at: "2026-11-30T12:52:06Z",
};

const created: OrderEvent = {
  id: 1,
  order_id: 21,
  action: "created",
  status_to: "PENDING_PAYMENT",
  actor_user_id: 2,
  created_at: "2026-11-30T12:49:49Z",
};

const paid: OrderEvent = {
  id: 2,
  order_id: 21,
  action: "paid",
  status_from: "PENDING_PAYMENT",
  status_to: "PAID",
  created_at: "2026-11-30T12:56:51Z",
};

const processed: OrderEvent = {
  id: 3,
  order_id: 21,
  action: "processed",
  status_from: "PAID",
  status_to: "PROCESSING",
  actor_user_id: 1,
  created_at: "2026-12-01T02:10:00Z",
};

const shipped: OrderEvent = {
  id: 4,
  order_id: 21,
  action: "shipped",
  status_from: "PROCESSING",
  status_to: "SHIPPED",
  actor_user_id: 1,
  data: {
    courier: "jnt",
    shipping_payment: "cod",
    tracking_number: "JP1234567890",
  },
  created_at: "2026-12-01T06:30:00Z",
};

const returned: OrderEvent = {
  id: 5,
  order_id: 21,
  action: "returned",
  status_from: "SHIPPED",
  status_to: "RETURNED",
  actor_user_id: 1,
  note: "COD ditolak, pembeli tidak mau bayar ongkir",
  created_at: "2026-12-04T08:00:00Z",
};

function staff(
  order: Order,
  extra: Pick<StaffOrder, "actions"> & Partial<StaffOrder>,
): StaffOrder {
  const { payments, ...rest } = order;

  return {
    ...rest,
    buyer,
    payments: payments?.length ? [paidPayment] : [],
    events: [created],
    ...extra,
  };
}

export const staffUnpaid = staff(unpaidOrder, {
  actions: ["cancel"],
  payments: [
    {
      ...paidPayment,
      status: "PENDING",
      paid_at: undefined,
      payment_method: undefined,
      payment_channel: undefined,
    },
  ],
});

export const staffPaid = staff(paidOrder, {
  actions: ["process", "ship", "to_pickup", "refund"],
  events: [created, paid],
});

export const staffPaidForWarehouse = staff(paidOrder, {
  actions: ["process", "ship", "to_pickup"],
  events: [created, paid],
});

export const staffShipped = staff(shippedCodOrder, {
  actions: ["update_shipping", "return", "complete", "refund"],
  events: [created, paid, processed, shipped],
});

export const staffReturned = staff(returnedOrder, {
  actions: ["ship", "refund"],
  events: [created, paid, processed, shipped, returned],
});

export const staffReadyForPickup = staff(readyForPickupOrder, {
  actions: ["complete", "refund"],
  events: [created, paid, processed],
});

export const staffForCs = staff(shippedCodOrder, {
  actions: [],
  events: [created, paid, processed, shipped],
});

export const staffBuyerDeleted = staff(shippedCodOrder, {
  actions: ["update_shipping", "return", "complete", "refund"],
  events: [created, paid, processed, shipped],
  buyer: { id: 2, name: "Akun dihapus", email: "" },
});

export const staffDuplicatePayment = staff(paidOrder, {
  actions: ["process", "ship", "to_pickup", "refund"],
  payments: [
    paidPayment,
    {
      ...paidPayment,
      id: 32,
      reference_id: "SP261130A1B2C3D4P02",
      status: "FAILED",
      payment_channel: "QRIS",
      payment_method: "QRIS",
      failure_reason:
        "pembayaran ganda: pesanan sudah lunas, dana perlu dikembalikan manual",
      paid_at: undefined,
      created_at: "2026-11-30T13:05:00Z",
    },
  ],
  events: [
    created,
    paid,
    {
      id: 6,
      order_id: 21,
      action: "duplicate_payment",
      note: "pembayaran ganda: pesanan sudah lunas, dana perlu dikembalikan manual",
      data: { reference_id: "SP261130A1B2C3D4P02", amount: 355000 },
      created_at: "2026-11-30T13:06:00Z",
    },
  ],
});

export const staffList: StaffOrder[] = [
  staffPaid,
  { ...staffReadyForPickup, id: 22, order_no: "SP261130B7C8D9E0" },
  { ...staffShipped, id: 23, order_no: "SP261129F1A2B3C4" },
  { ...staffReturned, id: 24, order_no: "SP261128D5E6F7A8" },
];
