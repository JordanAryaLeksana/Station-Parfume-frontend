import type {
  Order,
  OrderItem,
  Payment,
  ShippingInfo,
} from "@/features/order/types";

export const shippingInfoFixture: ShippingInfo = {
  provinces: [
    "Aceh",
    "Sumatera Utara",
    "Sumatera Barat",
    "Riau",
    "Kepulauan Riau",
    "Jambi",
    "Sumatera Selatan",
    "Kepulauan Bangka Belitung",
    "Bengkulu",
    "Lampung",
    "DKI Jakarta",
    "Jawa Barat",
    "Banten",
    "Jawa Tengah",
    "DI Yogyakarta",
    "Jawa Timur",
    "Bali",
    "Nusa Tenggara Barat",
    "Nusa Tenggara Timur",
    "Kalimantan Barat",
    "Kalimantan Tengah",
    "Kalimantan Selatan",
    "Kalimantan Timur",
    "Kalimantan Utara",
    "Sulawesi Utara",
    "Gorontalo",
    "Sulawesi Tengah",
    "Sulawesi Barat",
    "Sulawesi Selatan",
    "Sulawesi Tenggara",
    "Maluku",
    "Maluku Utara",
    "Papua",
    "Papua Barat",
    "Papua Barat Daya",
    "Papua Tengah",
    "Papua Pegunungan",
    "Papua Selatan",
  ],
  options: [
    {
      courier: "wahana",
      name: "Wahana",
      payment: "free",
      needs_resi: true,
      regions: [
        { province: "DKI Jakarta" },
        { province: "Jawa Tengah" },
        { province: "Jawa Timur" },
        { province: "Jawa Barat", cities: ["bogor", "depok", "bekasi"] },
        { province: "Banten", cities: ["tangerang"] },
      ],
    },
    { courier: "jnt", name: "J&T Express", payment: "cod", needs_resi: true },
    { courier: "jne", name: "JNE", payment: "cod", needs_resi: true },
    {
      courier: "kurir_toko",
      name: "Diantar toko",
      payment: "free",
      needs_resi: false,
      regions: [{ province: "Jawa Barat", cities: ["karawang"] }],
    },
  ],
};

const orderItems: OrderItem[] = [
  {
    id: 11,
    order_id: 21,
    variant_id: 603,
    product_id: 111,
    product_name: "Abu Pinus",
    grade: "regular",
    scent_name: "Abu Pinus",
    size_label: "30 ml",
    volume_ml: 30,
    concentration: "campur",
    variant_name: "Abu Pinus, 30 ml, Campur",
    variant_code: "abu-pinus-30-campur",
    unit_price: 50000,
    price_per_ml: 1500,
    bottle_price: 5000,
    quantity: 2,
    subtotal: 100000,
    weight_gram: 0,
    track_stock: false,
    created_at: "2026-11-30T12:49:49Z",
  },
  {
    id: 12,
    order_id: 21,
    variant_id: 650,
    product_id: 120,
    product_name: "Emas Almond",
    grade: "exclusive",
    scent_name: "Emas Almond",
    size_label: "50 ml",
    volume_ml: 50,
    concentration: "murni",
    variant_name: "Emas Almond, 50 ml, Murni",
    variant_code: "emas-almond-50-murni",
    unit_price: 255000,
    price_per_ml: 5000,
    bottle_price: 5000,
    quantity: 1,
    subtotal: 255000,
    weight_gram: 0,
    track_stock: false,
    created_at: "2026-11-30T12:49:49Z",
  },
];

const paidPayment: Payment = {
  id: 31,
  order_id: 21,
  provider: "doku",
  reference_id: "SP261130A1B2C3D4P01",
  payment_method: "VIRTUAL_ACCOUNT",
  payment_channel: "VIRTUAL_ACCOUNT_BANK_MANDIRI",
  amount: 355000,
  currency: "IDR",
  status: "PAID",
  paid_at: "2026-11-30T12:56:51Z",
  created_at: "2026-11-30T12:52:06Z",
  updated_at: "2026-11-30T12:56:51Z",
};

export const unpaidOrder: Order = {
  id: 21,
  order_no: "SP261130A1B2C3D4",
  user_id: 2,
  status: "PENDING_PAYMENT",
  subtotal: 355000,
  shipping_fee: 0,
  total: 355000,
  total_quantity: 3,
  delivery_method: "courier",
  courier: "jnt",
  shipping_payment: "cod",
  cod_agreed_at: "2026-11-30T12:49:49Z",
  recipient_name: "Pilot",
  recipient_phone: "081234567890",
  shipping_province: "Jawa Barat",
  shipping_city: "Kab. Karawang",
  shipping_district: "Telukjambe Timur",
  shipping_postal: "41361",
  shipping_address: "Jl. Kertabumi No. 12, RT 03/RW 05",
  buyer_note: "Tolong dibungkus kado.",
  expires_at: "2026-12-01T12:49:49Z",
  created_at: "2026-11-30T12:49:49Z",
  updated_at: "2026-11-30T12:49:49Z",
  items: orderItems,
  payments: [],
};

export const paidOrder: Order = {
  ...unpaidOrder,
  status: "PAID",
  paid_at: "2026-11-30T12:56:51Z",
  payments: [paidPayment],
};

export const packingOrder: Order = {
  ...paidOrder,
  status: "PROCESSING",
  processed_at: "2026-12-01T02:10:00Z",
};

export const shippedCodOrder: Order = {
  ...packingOrder,
  status: "SHIPPED",
  shipped_at: "2026-12-01T06:30:00Z",
  tracking_number: "JP1234567890",
};

export const shippedByShopOrder: Order = {
  ...shippedCodOrder,
  courier: "kurir_toko",
  shipping_payment: "free",
  cod_agreed_at: undefined,
  tracking_number: undefined,
};

export const returnedOrder: Order = {
  ...shippedCodOrder,
  status: "RETURNED",
  returned_at: "2026-12-04T08:00:00Z",
};

export const completedOrder: Order = {
  ...shippedCodOrder,
  status: "COMPLETED",
  completed_at: "2026-12-03T09:15:00Z",
};

export const readyForPickupOrder: Order = {
  ...packingOrder,
  delivery_method: "pickup",
  courier: undefined,
  shipping_payment: undefined,
  cod_agreed_at: undefined,
  shipping_province: "",
  shipping_city: "",
  shipping_district: "",
  shipping_postal: "",
  shipping_address: "",
};

export const pickedUpOrder: Order = {
  ...readyForPickupOrder,
  status: "COMPLETED",
  completed_at: "2026-12-01T10:00:00Z",
};

export const cancelledOrder: Order = {
  ...unpaidOrder,
  status: "CANCELLED",
  cancelled_at: "2026-11-30T13:20:00Z",
  cancel_reason: "Salah pilih ukuran",
};

export const expiredOrder: Order = {
  ...unpaidOrder,
  status: "EXPIRED",
  cancelled_at: "2026-12-01T12:49:49Z",
};

export const refundedOrder: Order = {
  ...returnedOrder,
  status: "REFUNDED",
  refunded_at: "2026-12-05T03:00:00Z",
  refund_amount: 319000,
  payments: [{ ...paidPayment, status: "REFUNDED" }],
};
