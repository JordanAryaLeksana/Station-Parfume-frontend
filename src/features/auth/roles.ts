export const STAFF_ROLES = ["owner", "admin", "warehouse", "cs"];
export const MANAGER_ROLES = ["owner", "admin"];

export function isStaff(role?: string | null): boolean {
  return Boolean(role && STAFF_ROLES.includes(role));
}

export function isManager(role?: string | null): boolean {
  return Boolean(role && MANAGER_ROLES.includes(role));
}

export type StaffArea = {
  href: string;
  label: string;
  roles: string[];
};

export const STAFF_AREAS: StaffArea[] = [
  { href: "/admin", label: "Ringkasan", roles: STAFF_ROLES },
  { href: "/admin/pesanan", label: "Pesanan", roles: STAFF_ROLES },
  { href: "/admin/produk", label: "Produk", roles: MANAGER_ROLES },
  { href: "/admin/stok", label: "Stok", roles: MANAGER_ROLES },
  { href: "/admin/akun", label: "Akun", roles: MANAGER_ROLES },
];

export function areasFor(role?: string | null): StaffArea[] {
  return STAFF_AREAS.filter((area) =>
    Boolean(role && area.roles.includes(role)),
  );
}
