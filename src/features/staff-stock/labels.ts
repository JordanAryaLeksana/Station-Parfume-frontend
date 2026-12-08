import type {
  StockChangeKind,
  StockMovement,
  StockProduct,
  StockVariant,
} from "./types";

export const KINDS: StockChangeKind[] = ["in", "out", "count"];

export const KIND_COPY: Record<
  StockChangeKind,
  { label: string; hint: string; quantityLabel: string }
> = {
  in: {
    label: "Barang masuk",
    hint: "Barang baru datang. Jumlahnya ditambahkan ke stok.",
    quantityLabel: "Jumlah yang masuk",
  },
  out: {
    label: "Barang keluar",
    hint: "Barang rusak, dipakai sendiri, atau terjual di toko tanpa lewat website. Jumlahnya dikurangi dari stok.",
    quantityLabel: "Jumlah yang keluar",
  },
  count: {
    label: "Hitung ulang",
    hint: "Tulis jumlah yang benar-benar ada di rak. Stok diganti dengan angka ini.",
    quantityLabel: "Jumlah di rak sekarang",
  },
};

export function movementLabel(movement: StockMovement): string {
  switch (movement.reason) {
    case "initial":
      return "Stok awal";
    case "restock":
      return "Barang masuk";
    case "sale":
      return "Terjual lewat website";
    case "return":
      return "Barang kembali ke stok";
    case "opname":
      return "Hitung ulang";
    case "adjustment":
      return movement.delta < 0 ? "Barang keluar" : "Penyesuaian";
    default:
      return movement.reason;
  }
}

export function formatDelta(delta: number): string {
  return delta > 0 ? `+${delta}` : `−${Math.abs(delta)}`;
}

export function variantTitle(
  product: StockProduct,
  variant: StockVariant,
): string {
  return variant.label ? `${product.name}, ${variant.label}` : product.name;
}

export function offSaleReason(
  product: StockProduct,
  variant: StockVariant,
): string | null {
  if (variant.sellable) {
    return null;
  }
  if (product.status === "draft") {
    return "Produknya masih draf, belum tampil di website";
  }
  if (variant.price === null) {
    return "Harga belum diisi, jadi belum dijual di website";
  }
  if (!variant.is_active) {
    return "Dinonaktifkan, tidak dijual di website";
  }

  return "Belum dijual di website";
}

export type StockGroup = {
  product: StockProduct;
  variants: StockVariant[];
};

export function groupStock(
  products: StockProduct[],
  filter: { search: string; onlyOut: boolean; keepId?: number | null },
): StockGroup[] {
  const term = filter.search.trim().toLowerCase();

  return products
    .map((product) => {
      const productMatches = product.name.toLowerCase().includes(term);

      return {
        product,
        variants: product.variants.filter(
          (variant) =>
            (!filter.onlyOut ||
              variant.stock === 0 ||
              variant.id === filter.keepId) &&
            (productMatches ||
              (variant.label ?? "").toLowerCase().includes(term) ||
              variant.code.toLowerCase().includes(term)),
        ),
      };
    })
    .filter((group) => group.variants.length > 0);
}

export function countStock(products: StockProduct[]) {
  const variants = products.flatMap((product) => product.variants);

  return {
    products: products.length,
    variants: variants.length,
    out: variants.filter((variant) => variant.stock === 0).length,
  };
}

export function rowButtonId(variantId: number): string {
  return `stok-baris-${variantId}`;
}
