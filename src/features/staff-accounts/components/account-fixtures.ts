import type { StaffAccount } from "../types";

export const buyerWithOrders: StaffAccount = {
  id: 12,
  name: "Rani Pembeli",
  email: "rani@contoh.id",
  role: "user",
  picture: "",
  provider: "local",
  sub: null,
  created_at: "2026-11-20T03:15:00Z",
  order_count: 3,
  open_order_count: 1,
};

export const buyerNew: StaffAccount = {
  id: 14,
  name: "Dimas",
  email: "dimas@contoh.id",
  role: "user",
  picture: "",
  provider: "local",
  sub: null,
  created_at: "2026-12-08T09:40:00Z",
  order_count: 0,
  open_order_count: 0,
};

export const buyerGoogle: StaffAccount = {
  id: 13,
  name: "Sari Wulandari Kusumaningrum Prameswari",
  email: "sari.wulandari.kusumaningrum.prameswari@contoh.id",
  role: "user",
  picture: "",
  provider: "google",
  sub: "google-sub-contoh",
  created_at: "2026-12-01T12:00:00Z",
  order_count: 2,
  open_order_count: 0,
};

export const buyers: StaffAccount[] = [buyerNew, buyerGoogle, buyerWithOrders];

export const ownerAccount: StaffAccount = {
  id: 1,
  name: "Pemilik Toko",
  email: "pemilik@contoh.id",
  role: "owner",
  picture: "",
  provider: "local",
  sub: null,
  created_at: "2026-10-01T02:00:00Z",
  order_count: 0,
  open_order_count: 0,
};

export const adminAccount: StaffAccount = {
  id: 5,
  name: "Admin Toko",
  email: "admin@contoh.id",
  role: "admin",
  picture: "",
  provider: "local",
  sub: null,
  created_at: "2026-11-02T04:30:00Z",
  order_count: 0,
  open_order_count: 0,
};

export const staffAccounts: StaffAccount[] = [adminAccount, ownerAccount];
