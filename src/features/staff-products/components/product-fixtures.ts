import { BLEND_ORDER } from "@/features/catalog/blends";
import type { Grade, Scent, Size } from "@/features/catalog/types";

import {
  commonPriceLines,
  formulaPrice,
  perfumePriceLines,
  perfumeRows,
  rateOf,
  rateTiers,
  specialLines,
  type PriceLine,
} from "../labels";
import type { PerfumeRow, StaffProduct, StaffProductDetail } from "../types";

const STAMP = "2026-11-21T19:16:15.552335+07:00";

function size(id: number, volume: number): Size {
  return {
    id,
    label: `${volume} ml`,
    volume_ml: volume,
    bottle_price: 5000,
    weight_gram: 0,
    is_default: true,
    sort_order: id,
    is_active: true,
    created_at: STAMP,
    updated_at: STAMP,
  };
}

function perfume(
  id: number,
  name: string,
  murni: number | null,
  campur: number | null,
  scent: Partial<Scent> = {},
  grade: Grade = "regular",
): StaffProduct {
  const code = name.toLowerCase().replaceAll(" ", "-");

  return {
    id,
    category_id: 1,
    kind: "perfume",
    code,
    name,
    slug: code,
    description: "",
    grade,
    occasions: [],
    note_primary: "floral",
    note_secondary: "fresh",
    status: "active",
    sort_order: id,
    seed_managed: true,
    track_stock: false,
    scents: [
      {
        id: id + 100,
        product_id: id,
        code,
        name,
        price_per_ml_murni: murni,
        price_per_ml_campur: campur,
        sort_order: 0,
        is_active: true,
        out_of_stock: false,
        created_at: STAMP,
        updated_at: STAMP,
        ...scent,
      },
    ],
  };
}

function detail({ product, scent }: PerfumeRow): StaffProductDetail {
  return {
    ...product,
    sizes: [],
    variants: staffSizes.flatMap((bottle) =>
      BLEND_ORDER.map((concentration, index) => {
        const rate = rateOf(scent, concentration);

        return {
          id: bottle.id * 10 + index,
          scent_id: scent.id,
          size_id: bottle.id,
          size: bottle,
          concentration,
          code: `${scent.code}-${bottle.volume_ml}-${concentration}`,
          price: null,
          list_price: rate === null ? null : formulaPrice(rate, bottle),
          is_active: true,
          sellable: rate !== null,
          sort_order: bottle.id * 10 + index,
        };
      }),
    ),
  };
}

export const staffSizes: Size[] = [size(4, 20), size(5, 30), size(6, 50)];

export const staffPerfumes: StaffProduct[] = [
  perfume(201, "1000 Bunga", 4000, 1500),
  perfume(202, "Aquakiss", 5000, 3000, {}, "exclusive"),
  perfume(203, "Cuddle", 3000, 1500),
  { ...perfume(204, "Greentea", null, null), status: "draft" },
  {
    ...perfume(205, "Kasturi Kijang", 4000, 1500),
    description:
      "Kasturi yang hangat dan bersih, dengan dasar kayu yang lembut.",
    audience: "unisex",
    occasions: ["harian", "ibadah"],
    note_primary: "musk",
    note_secondary: "woody",
  },
  perfume(206, "Lavender", 3000, 1500, { out_of_stock: true }),
  { ...perfume(209, "Melati Putih", 3000, 1500), seed_managed: false },
  perfume(207, "Strawberry", 3000, 1500),
  perfume(208, "Vanilla Ice", 3000, 1500),
];

export const staffPerfumeRows = perfumeRows(staffPerfumes);

export const staffRateTiers = rateTiers(staffPerfumeRows);

export const kasturiRow = staffPerfumeRows[4];

export const kasturiDetail = detail(kasturiRow);

export const kasturiSpecialDetail: StaffProductDetail = {
  ...kasturiDetail,
  variants: kasturiDetail.variants.map((variant) =>
    variant.size?.volume_ml === 30 && variant.concentration === "campur"
      ? { ...variant, price: 45000, list_price: 45000 }
      : variant,
  ),
};

export const kasturiSpecialLines = specialLines(
  kasturiSpecialDetail,
  kasturiRow.scent,
);

export const lavenderRow = staffPerfumeRows[5];

export const lavenderDetail = detail(lavenderRow);

export const greenteaRow = staffPerfumeRows[3];

export const greenteaDetail = detail(greenteaRow);

export const melatiRow = staffPerfumeRows[6];

export const melatiDetail = detail(melatiRow);

export const melatiHiddenRow: PerfumeRow = {
  ...melatiRow,
  product: { ...melatiRow.product, status: "draft" },
};

export const staffCommonRates = {
  regular: "Campur Rp1.500,00 · Murni Rp3.000,00 per ml",
  exclusive: "Campur Rp3.000,00 · Murni Rp5.000,00 per ml",
};

export const staffCategories = [
  { id: 1, name: "Parfum & Wewangian" },
  { id: 2, name: "Souvenir & Hadiah" },
  { id: 3, name: "Kecantikan Lainnya" },
  { id: 4, name: "Aksesoris Interior Mobil" },
  { id: 5, name: "Perlengkapan Rumah Lainnya" },
  { id: 6, name: "Alat Pemeliharaan Rumah" },
  { id: 7, name: "Pengharum Ruangan & Aromaterapi" },
];

export const kasturiPriceLines = perfumePriceLines(
  kasturiDetail,
  kasturiRow.scent.id,
  {},
);

export const kasturiRaisedPriceLines = perfumePriceLines(
  kasturiDetail,
  kasturiRow.scent.id,
  { murni: 4500, campur: 2000 },
);

export const specialPriceLines: PriceLine[] = [
  {
    size: staffSizes[0],
    cells: { campur: { now: 35000, next: 45000, special: false } },
  },
  {
    size: staffSizes[1],
    cells: {
      campur: { now: 45000, next: 45000, special: true },
      murni: { now: 125000, next: 140000, special: false },
    },
  },
  {
    size: staffSizes[2],
    cells: {
      campur: { now: 80000, next: 105000, special: false },
      murni: { now: 205000, next: 230000, special: false },
    },
  },
];

export const bulkPriceLines = commonPriceLines(staffSizes, { campur: 2000 });

function goods(
  id: number,
  name: string,
  choices: { label?: string; price: number | null; sold?: boolean }[],
): StaffProductDetail {
  const code = name.toLowerCase().replaceAll(" ", "-");

  return {
    id,
    category_id: 5,
    kind: "general",
    code,
    name,
    slug: code,
    description: "",
    occasions: [],
    status: "active",
    sort_order: id,
    seed_managed: true,
    track_stock: true,
    variants: choices.map((choice, index) => {
      const sold = choice.sold ?? choice.price !== null;

      return {
        id: id * 10 + index,
        label: choice.label,
        code: choice.label
          ? `${code}-${choice.label.toLowerCase().replaceAll(" ", "-")}`
          : code,
        price: choice.price,
        list_price: choice.price,
        is_active: sold,
        sellable: sold,
        sort_order: index,
      };
    }),
  };
}

export const staffGoods: StaffProductDetail[] = [
  goods(301, "Botol spray", [{ price: 5000 }]),
  goods(302, "Kantong kain dacron", [{ price: 1000, sold: false }]),
  goods(303, "Parfum mobil", [
    { label: "Jeruk", price: 10000 },
    { label: "Lemon", price: 10000 },
    { label: "Mangga", price: 12000 },
    { label: "Apel", price: 10000, sold: false },
  ]),
  goods(304, "Souvenir parfum", [
    { label: "Pakai foto", price: null },
    { label: "Tanpa foto", price: null },
  ]),
];

export const sprayBottle = staffGoods[0];
export const carPerfume = staffGoods[2];
