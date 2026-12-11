export type StaffAccount = {
  id: number;
  name: string;
  email: string;
  role: string;
  picture: string;
  provider: "local" | "google";
  sub: string | null;
  created_at: string;
  order_count: number;
  open_order_count: number;
};
