import type { StaffAccount } from "./types";

const ROLE_LABELS: Record<string, string> = {
  owner: "Pemilik",
  admin: "Admin",
  warehouse: "Gudang",
  cs: "CS",
  user: "Pembeli",
};

export function roleLabel(role: string): string {
  return ROLE_LABELS[role] ?? role;
}

export function accountRowButtonId(accountId: number): string {
  return `akun-baris-${accountId}`;
}

export function ordersText(account: StaffAccount): string {
  if (account.order_count === 0) {
    return "Belum pernah memesan";
  }

  const total = `${account.order_count} pesanan`;

  return account.open_order_count > 0
    ? `${total}, ${account.open_order_count} belum selesai`
    : total;
}

export function signInText(account: StaffAccount): string {
  return account.provider === "google" ? "Google" : "Email dan kata sandi";
}
