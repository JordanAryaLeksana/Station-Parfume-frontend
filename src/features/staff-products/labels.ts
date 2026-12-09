import { BLEND_ORDER, BLENDS } from "@/features/catalog/blends";
import type { Concentration, Scent, Size } from "@/features/catalog/types";
import { formatRupiah } from "@/lib/format";

import { MAX_BOTTLE_PRICE, MAX_RATE, type SpecialPriceChange } from "./api";
import type {
  PerfumeRow,
  Rates,
  RateTier,
  StaffProduct,
  StaffProductDetail,
} from "./types";

const RATE_FIELD: Record<
  Concentration,
  "price_per_ml_murni" | "price_per_ml_campur"
> = {
  murni: "price_per_ml_murni",
  campur: "price_per_ml_campur",
};

export function rateOf(scent: Scent, concentration: Concentration) {
  return scent[RATE_FIELD[concentration]];
}

export function blendLabel(concentration: Concentration): string {
  const blend = BLENDS[concentration];

  return `${blend.name} (${blend.alias})`;
}

export function perfumeName({ product, scent }: PerfumeRow): string {
  const name =
    (product.scents?.length ?? 0) > 1
      ? `${product.name}, ${scent.name}`
      : product.name;

  return product.grade === "exclusive" ? `${name} Exclusive` : name;
}

export function ratesText(rates: Partial<Rates>): string {
  return BLEND_ORDER.filter((concentration) => rates[concentration])
    .map(
      (concentration) =>
        `${BLENDS[concentration].name} ${formatRupiah(rates[concentration] ?? 0)}`,
    )
    .join(" · ");
}

export function tierText(tier: Pick<RateTier, "murni" | "campur">): string {
  const text = ratesText({
    murni: tier.murni ?? undefined,
    campur: tier.campur ?? undefined,
  });

  return text ? `${text} per ml` : "Belum ada tarif";
}

export function scentRatesText(scent: Scent): string {
  return tierText({
    murni: scent.price_per_ml_murni,
    campur: scent.price_per_ml_campur,
  });
}

export function offSaleReason({ product, scent }: PerfumeRow): string | null {
  if (product.status === "draft") {
    return "Produknya masih draf, belum tampil di website";
  }
  if (!scent.is_active) {
    return "Disembunyikan dari website";
  }
  if (scent.price_per_ml_murni === null && scent.price_per_ml_campur === null) {
    return "Belum dijual di website sampai tarifnya diisi";
  }

  return null;
}

export function perfumeRows(products: StaffProduct[]): PerfumeRow[] {
  return products.flatMap((product) =>
    (product.scents ?? []).map((scent) => ({ product, scent })),
  );
}

export function filterRows(
  rows: PerfumeRow[],
  filter: { search: string; onlyOut: boolean; keepId?: number | null },
): PerfumeRow[] {
  const term = filter.search.trim().toLowerCase();

  return rows.filter(
    (row) =>
      (!filter.onlyOut ||
        row.scent.out_of_stock ||
        row.scent.id === filter.keepId) &&
      (perfumeName(row).toLowerCase().includes(term) ||
        row.scent.name.toLowerCase().includes(term)),
  );
}

export function countRows(rows: PerfumeRow[]) {
  return {
    total: rows.length,
    out: rows.filter(({ scent }) => scent.out_of_stock).length,
  };
}

export function rateTiers(rows: PerfumeRow[]): RateTier[] {
  const tiers = new Map<string, RateTier>();

  for (const { scent } of rows) {
    const { price_per_ml_murni: murni, price_per_ml_campur: campur } = scent;
    const key = `${murni}/${campur}`;
    const tier = tiers.get(key) ?? { murni, campur, scentIds: [] };

    tier.scentIds.push(scent.id);
    tiers.set(key, tier);
  }

  return [...tiers.values()].sort(
    (a, b) =>
      b.scentIds.length - a.scentIds.length || (a.murni ?? 0) - (b.murni ?? 0),
  );
}

export function isRate(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= MAX_RATE
  );
}

export function formulaPrice(
  rate: number,
  size: Pick<Size, "volume_ml" | "bottle_price">,
): number {
  return rate * size.volume_ml + size.bottle_price;
}

export type PriceCell = {
  now: number | null;
  next: number | null;
  special: boolean;
};

export type PriceLine = {
  size: Pick<Size, "id" | "label" | "volume_ml">;
  cells: Partial<Record<Concentration, PriceCell>>;
};

function soldVariants(detail: StaffProductDetail, scentId: number) {
  const ownSizeIds = (detail.sizes ?? []).map((size) => size.id);

  return detail.variants.flatMap((variant) => {
    const { size, concentration } = variant;

    return variant.scent_id === scentId &&
      variant.is_active &&
      size?.is_active &&
      concentration &&
      (ownSizeIds.length > 0 ? ownSizeIds.includes(size.id) : size.is_default)
      ? [{ variant, size, concentration }]
      : [];
  });
}

export function perfumePriceLines(
  detail: StaffProductDetail,
  scentId: number,
  rates: { murni?: unknown; campur?: unknown },
): PriceLine[] {
  const lines = new Map<number, PriceLine>();

  for (const { variant, size, concentration } of soldVariants(
    detail,
    scentId,
  )) {
    const rate = rates[concentration];
    const line = lines.get(size.id) ?? { size, cells: {} };

    line.cells[concentration] =
      variant.price !== null
        ? { now: variant.price, next: variant.price, special: true }
        : {
            now: variant.list_price,
            next: isRate(rate) ? formulaPrice(rate, size) : variant.list_price,
            special: false,
          };
    lines.set(size.id, line);
  }

  return [...lines.values()].sort(
    (a, b) => a.size.volume_ml - b.size.volume_ml,
  );
}

export function commonPriceLines(
  sizes: Size[],
  rates: { murni?: unknown; campur?: unknown },
): PriceLine[] {
  return sizes
    .filter((size) => size.is_active && size.is_default)
    .sort((a, b) => a.volume_ml - b.volume_ml)
    .map((size) => ({
      size,
      cells: Object.fromEntries(
        BLEND_ORDER.map((concentration) => {
          const rate = rates[concentration];

          return [
            concentration,
            {
              now: null,
              next: isRate(rate) ? formulaPrice(rate, size) : null,
              special: false,
            },
          ];
        }),
      ),
    }));
}

export type SpecialPriceCell = {
  variantId: number;
  special: number | null;
  formula: number | null;
};

export type SpecialPriceLine = {
  size: Pick<Size, "id" | "label" | "volume_ml">;
  cells: Partial<Record<Concentration, SpecialPriceCell>>;
};

export function specialLines(
  detail: StaffProductDetail,
  scent: Scent,
): SpecialPriceLine[] {
  const lines = new Map<number, SpecialPriceLine>();

  for (const { variant, size, concentration } of soldVariants(
    detail,
    scent.id,
  )) {
    const rate = rateOf(scent, concentration);
    const line = lines.get(size.id) ?? { size, cells: {} };

    line.cells[concentration] = {
      variantId: variant.id,
      special: variant.price,
      formula: rate === null ? null : formulaPrice(rate, size),
    };
    lines.set(size.id, line);
  }

  return [...lines.values()].sort(
    (a, b) => a.size.volume_ml - b.size.volume_ml,
  );
}

export function sizeBlendName(
  size: Pick<Size, "label">,
  concentration: Concentration,
): string {
  return `${size.label} ${BLENDS[concentration].name}`;
}

export function specialPriceNames(lines: SpecialPriceLine[]): string[] {
  return lines.flatMap((line) =>
    BLEND_ORDER.filter(
      (concentration) => line.cells[concentration]?.special != null,
    ).map((concentration) => sizeBlendName(line.size, concentration)),
  );
}

export function specialSavedText(
  name: string,
  changes: SpecialPriceChange[],
  lines: SpecialPriceLine[],
): string {
  if (changes.length === 1) {
    const [{ variantId, price }] = changes;

    for (const line of lines) {
      for (const concentration of BLEND_ORDER) {
        if (line.cells[concentration]?.variantId === variantId) {
          const where = sizeBlendName(line.size, concentration);

          return price === null
            ? `Tersimpan. ${name} ${where} kembali ke harga normal.`
            : `Tersimpan. ${name} ${where} sekarang ${formatRupiah(price)}.`;
        }
      }
    }
  }

  return `Tersimpan. ${changes.length} harga khusus ${name} diubah.`;
}

export function listText(items: string[]): string {
  return items.length < 2
    ? (items[0] ?? "")
    : `${items.slice(0, -1).join(", ")} dan ${items.at(-1)}`;
}

export function bottlePriceLines(
  sizes: Size[],
  rates: Pick<RateTier, "murni" | "campur">,
  typed: Partial<Record<number, unknown>>,
): PriceLine[] {
  return sizes
    .filter((size) => size.is_active && size.is_default)
    .sort((a, b) => a.volume_ml - b.volume_ml)
    .map((size) => {
      const next = typed[size.id];
      const nextBottle = isBottlePrice(next) ? next : size.bottle_price;

      return {
        size,
        cells: Object.fromEntries(
          BLEND_ORDER.flatMap((concentration) => {
            const rate = rates[concentration];

            return rate === null
              ? []
              : [
                  [
                    concentration,
                    {
                      now: formulaPrice(rate, size),
                      next: formulaPrice(rate, {
                        volume_ml: size.volume_ml,
                        bottle_price: nextBottle,
                      }),
                      special: false,
                    },
                  ],
                ];
          }),
        ),
      };
    });
}

export function isBottlePrice(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= MAX_BOTTLE_PRICE
  );
}

export function rowButtonId(scentId: number): string {
  return `produk-baris-${scentId}`;
}
