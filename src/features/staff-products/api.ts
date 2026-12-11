import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
  type QueryClient,
} from "@tanstack/react-query";
import { z } from "zod";

import { useSession } from "@/features/auth/api";
import { isManager } from "@/features/auth/roles";
import { refreshCatalog } from "@/features/catalog/api";
import { isAromaNote } from "@/features/catalog/aroma";
import type {
  Audience,
  Envelope,
  Occasion,
  Scent,
  Size,
} from "@/features/catalog/types";
import {
  getStockProductsQueryOptions,
  MAX_QUANTITY,
} from "@/features/staff-stock/api";
import { apiClient, getHttpErrorDetails } from "@/lib/axios";
import { formatRupiah } from "@/lib/format";
import type { MutationConfig, QueryConfig } from "@/lib/query-client";

import type { Rates, StaffProduct, StaffProductDetail } from "./types";

export const MAX_RATE = 100_000;
export const MAX_PRICE = 100_000_000;
export const MAX_BOTTLE_PRICE = 1_000_000;
export const MAX_PERFUME_NAME = 100;
export const MAX_GOODS_NAME = 255;
export const MAX_CHOICE_LABEL = 100;
export const MAX_DESCRIPTION = 1000;
export const MAX_INSPIRED_BY = 255;
const BULK_REQUESTS_AT_ONCE = 4;

export async function getStaffPerfumes(
  signal?: AbortSignal,
): Promise<StaffProduct[]> {
  const { data } = await apiClient.get<Envelope<StaffProduct[] | null>>(
    "/admin/products",
    { signal },
  );

  return (data.data ?? []).filter(
    (product) => product.kind === "perfume" && product.status !== "archived",
  );
}

export function getStaffPerfumesQueryOptions() {
  return queryOptions({
    queryKey: ["staff-products", "perfumes"],
    queryFn: ({ signal }) => getStaffPerfumes(signal),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

type UseStaffPerfumesOptions = {
  queryConfig?: QueryConfig<typeof getStaffPerfumesQueryOptions>;
};

export function useStaffPerfumes({
  queryConfig,
}: UseStaffPerfumesOptions = {}) {
  const session = useSession();

  return useQuery({
    ...getStaffPerfumesQueryOptions(),
    ...queryConfig,
    enabled: isManager(session.data?.user.role),
  });
}

export async function getStaffProduct(
  productId: number,
  signal?: AbortSignal,
): Promise<StaffProductDetail> {
  const { data } = await apiClient.get<Envelope<StaffProductDetail>>(
    `/admin/products/${productId}`,
    { signal },
  );

  return data.data;
}

export function getStaffProductQueryOptions(productId: number) {
  return queryOptions({
    queryKey: ["staff-products", "product", productId],
    queryFn: ({ signal }) => getStaffProduct(productId, signal),
    staleTime: 0,
  });
}

type UseStaffProductOptions = {
  queryConfig?: QueryConfig<typeof getStaffProductQueryOptions>;
};

export function useStaffProduct(
  productId: number,
  { queryConfig }: UseStaffProductOptions = {},
) {
  const session = useSession();

  return useQuery({
    ...getStaffProductQueryOptions(productId),
    ...queryConfig,
    enabled: isManager(session.data?.user.role),
  });
}

export async function getStaffGoods(
  signal?: AbortSignal,
): Promise<StaffProductDetail[]> {
  const { data } = await apiClient.get<Envelope<StaffProduct[] | null>>(
    "/admin/products",
    { signal },
  );

  return Promise.all(
    (data.data ?? [])
      .filter(
        (product) =>
          product.kind === "general" && product.status !== "archived",
      )
      .map((product) => getStaffProduct(product.id, signal)),
  );
}

export function getStaffGoodsQueryOptions() {
  return queryOptions({
    queryKey: ["staff-products", "goods"],
    queryFn: ({ signal }) => getStaffGoods(signal),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

type UseStaffGoodsOptions = {
  queryConfig?: QueryConfig<typeof getStaffGoodsQueryOptions>;
};

export function useStaffGoods({ queryConfig }: UseStaffGoodsOptions = {}) {
  const session = useSession();

  return useQuery({
    ...getStaffGoodsQueryOptions(),
    ...queryConfig,
    enabled: isManager(session.data?.user.role),
  });
}

export async function getStaffSizes(signal?: AbortSignal): Promise<Size[]> {
  const { data } = await apiClient.get<Envelope<Size[] | null>>(
    "/admin/sizes",
    { signal },
  );

  return data.data ?? [];
}

export function getStaffSizesQueryOptions() {
  return queryOptions({
    queryKey: ["staff-products", "sizes"],
    queryFn: ({ signal }) => getStaffSizes(signal),
  });
}

type UseStaffSizesOptions = {
  queryConfig?: QueryConfig<typeof getStaffSizesQueryOptions>;
};

export function useStaffSizes({ queryConfig }: UseStaffSizesOptions = {}) {
  const session = useSession();

  return useQuery({
    ...getStaffSizesQueryOptions(),
    ...queryConfig,
    enabled: isManager(session.data?.user.role),
  });
}

export type ScentPatch = {
  out_of_stock?: boolean;
  price_per_ml_murni?: number;
  price_per_ml_campur?: number;
};

async function patchScent(scentId: number, patch: ScentPatch): Promise<Scent> {
  const { data } = await apiClient.patch<Envelope<Scent>>(
    `/admin/scents/${scentId}`,
    patch,
  );

  return data.data;
}

function putScents(queryClient: QueryClient, saved: Scent[]) {
  queryClient.setQueryData(
    getStaffPerfumesQueryOptions().queryKey,
    (products) =>
      products?.map((product) => ({
        ...product,
        scents: product.scents?.map(
          (scent) => saved.find((item) => item.id === scent.id) ?? scent,
        ),
      })),
  );
  void queryClient.invalidateQueries({
    queryKey: ["staff-products", "product"],
  });
}

export type UpdateScentInput = {
  scentId: number;
  patch: ScentPatch;
};

export type ScentSaved = {
  scent: Scent;
  refreshed: boolean;
};

export async function updateScent(
  input: UpdateScentInput,
): Promise<ScentSaved> {
  const scent = await patchScent(input.scentId, input.patch);

  return { scent, refreshed: await refreshCatalog() };
}

type UseUpdateScentOptions = {
  mutationConfig?: MutationConfig<typeof updateScent>;
};

export function useUpdateScent({ mutationConfig }: UseUpdateScentOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: updateScent,
    onSuccess: async (...args) => {
      putScents(queryClient, [args[0].scent]);

      await onSuccess?.(...args);
    },
  });
}

export type UpdateRatesInput = {
  scentIds: number[];
  rates: Partial<Rates>;
  onProgress?: (done: number) => void;
};

export type RatesSaved = {
  saved: Scent[];
  failed: { scentId: number; error: unknown }[];
  refreshed: boolean;
};

export async function updateRates(
  input: UpdateRatesInput,
): Promise<RatesSaved> {
  const patch: ScentPatch = {
    price_per_ml_murni: input.rates.murni,
    price_per_ml_campur: input.rates.campur,
  };
  const queue = [...input.scentIds];
  const saved: Scent[] = [];
  const failed: RatesSaved["failed"] = [];

  await Promise.all(
    Array.from(
      { length: Math.min(BULK_REQUESTS_AT_ONCE, queue.length) },
      async () => {
        for (
          let scentId = queue.shift();
          scentId !== undefined;
          scentId = queue.shift()
        ) {
          try {
            saved.push(await patchScent(scentId, patch));
          } catch (error) {
            failed.push({ scentId, error });
          }
          input.onProgress?.(saved.length + failed.length);
        }
      },
    ),
  );

  return {
    saved,
    failed,
    refreshed: saved.length > 0 && (await refreshCatalog()),
  };
}

type UseUpdateRatesOptions = {
  mutationConfig?: MutationConfig<typeof updateRates>;
};

export function useUpdateRates({ mutationConfig }: UseUpdateRatesOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: updateRates,
    onSuccess: async (...args) => {
      putScents(queryClient, args[0].saved);

      await onSuccess?.(...args);
    },
  });
}

export type SpecialPriceChange = {
  variantId: number;
  price: number | null;
};

export type UpdateSpecialPricesInput = {
  changes: SpecialPriceChange[];
};

export type SpecialPricesSaved = {
  refreshed: boolean;
};

export async function updateSpecialPrices(
  input: UpdateSpecialPricesInput,
): Promise<SpecialPricesSaved> {
  await apiClient.patch("/admin/variants", {
    variants: input.changes.map(({ variantId, price }) => ({
      id: variantId,
      price: price ?? 0,
    })),
  });

  return { refreshed: await refreshCatalog() };
}

type UseUpdateSpecialPricesOptions = {
  mutationConfig?: MutationConfig<typeof updateSpecialPrices>;
};

export function useUpdateSpecialPrices({
  mutationConfig,
}: UseUpdateSpecialPricesOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: updateSpecialPrices,
    onSuccess: async (...args) => {
      void queryClient.invalidateQueries({
        queryKey: ["staff-products", "product"],
      });

      await onSuccess?.(...args);
    },
  });
}

export type BottlePriceChange = {
  sizeId: number;
  bottlePrice: number;
};

export type UpdateBottlePricesInput = {
  changes: BottlePriceChange[];
};

export type BottlePricesSaved = {
  saved: Size[];
  failed: { sizeId: number; error: unknown }[];
  refreshed: boolean;
};

export async function updateBottlePrices(
  input: UpdateBottlePricesInput,
): Promise<BottlePricesSaved> {
  const saved: Size[] = [];
  const failed: BottlePricesSaved["failed"] = [];

  for (const { sizeId, bottlePrice } of input.changes) {
    try {
      const { data } = await apiClient.patch<Envelope<Size>>(
        `/admin/sizes/${sizeId}`,
        { bottle_price: bottlePrice },
      );

      saved.push(data.data);
    } catch (error) {
      failed.push({ sizeId, error });
    }
  }

  return {
    saved,
    failed,
    refreshed: saved.length > 0 && (await refreshCatalog()),
  };
}

type UseUpdateBottlePricesOptions = {
  mutationConfig?: MutationConfig<typeof updateBottlePrices>;
};

export function useUpdateBottlePrices({
  mutationConfig,
}: UseUpdateBottlePricesOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: updateBottlePrices,
    onSuccess: async (...args) => {
      const { saved } = args[0];

      queryClient.setQueryData(getStaffSizesQueryOptions().queryKey, (sizes) =>
        sizes?.map((size) => saved.find((item) => item.id === size.id) ?? size),
      );
      void queryClient.invalidateQueries({
        queryKey: ["staff-products", "product"],
      });

      await onSuccess?.(...args);
    },
  });
}

export type ProductTextsPatch = {
  name?: string;
  description?: string;
  inspired_by?: string;
  audience?: Audience | "";
  occasions?: Occasion[];
  note_primary?: string;
  note_secondary?: string;
};

export type UpdateProductTextsInput = {
  productId: number;
  patch: ProductTextsPatch;
};

export type ProductSaved = {
  product: StaffProductDetail;
  refreshed: boolean;
};

function putProduct(queryClient: QueryClient, saved: StaffProductDetail) {
  queryClient.setQueryData(
    getStaffPerfumesQueryOptions().queryKey,
    (products) =>
      products?.map((product) => (product.id === saved.id ? saved : product)),
  );
  queryClient.setQueryData(
    getStaffProductQueryOptions(saved.id).queryKey,
    saved,
  );
}

export async function updateProductTexts(
  input: UpdateProductTextsInput,
): Promise<ProductSaved> {
  const { data } = await apiClient.patch<Envelope<StaffProductDetail>>(
    `/admin/products/${input.productId}`,
    input.patch,
  );

  return { product: data.data, refreshed: await refreshCatalog() };
}

type UseUpdateProductTextsOptions = {
  mutationConfig?: MutationConfig<typeof updateProductTexts>;
};

export function useUpdateProductTexts({
  mutationConfig,
}: UseUpdateProductTextsOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: updateProductTexts,
    onSuccess: async (...args) => {
      putProduct(queryClient, args[0].product);

      await onSuccess?.(...args);
    },
  });
}

export type SetProductShownInput = {
  productId: number;
  shown: boolean;
};

export async function setProductShown(
  input: SetProductShownInput,
): Promise<ProductSaved> {
  const { data } = await apiClient.patch<Envelope<StaffProductDetail>>(
    `/admin/products/${input.productId}`,
    { status: input.shown ? "active" : "draft" },
  );

  return { product: data.data, refreshed: await refreshCatalog() };
}

type UseSetProductShownOptions = {
  mutationConfig?: MutationConfig<typeof setProductShown>;
};

export function useSetProductShown({
  mutationConfig,
}: UseSetProductShownOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: setProductShown,
    onSuccess: async (...args) => {
      putProduct(queryClient, args[0].product);

      await onSuccess?.(...args);
    },
  });
}

export type CreatePerfumeInput = {
  categoryId: number;
  values: NewPerfumeValues;
};

export async function createPerfume(
  input: CreatePerfumeInput,
): Promise<ProductSaved> {
  const { values } = input;
  const { data } = await apiClient.post<Envelope<StaffProductDetail>>(
    "/admin/products",
    {
      kind: "perfume",
      category_id: input.categoryId,
      name: values.name,
      grade: values.grade,
      description: values.description,
      inspired_by: values.inspiredBy,
      audience: values.audience,
      occasions: values.occasions,
      note_primary: values.notePrimary,
      note_secondary: values.noteSecondary,
      status: values.shown ? "active" : "draft",
      scent: {
        price_per_ml_murni: values.murni,
        price_per_ml_campur: values.campur,
      },
    },
  );

  return {
    product: data.data,
    refreshed: values.shown && (await refreshCatalog()),
  };
}

function byListOrder(a: StaffProduct, b: StaffProduct): number {
  const nameA = a.name.toLowerCase();
  const nameB = b.name.toLowerCase();

  return (
    a.sort_order - b.sort_order ||
    (nameA < nameB ? -1 : nameA > nameB ? 1 : 0) ||
    a.id - b.id
  );
}

type UseCreatePerfumeOptions = {
  mutationConfig?: MutationConfig<typeof createPerfume>;
};

export function useCreatePerfume({
  mutationConfig,
}: UseCreatePerfumeOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: createPerfume,
    onSuccess: async (...args) => {
      const saved = args[0].product;

      queryClient.setQueryData(
        getStaffPerfumesQueryOptions().queryKey,
        (products) => products && [...products, saved].sort(byListOrder),
      );
      queryClient.setQueryData(
        getStaffProductQueryOptions(saved.id).queryKey,
        saved,
      );

      await onSuccess?.(...args);
    },
  });
}

export type GoodsChoiceChange = {
  variantId: number;
  price?: number | null;
  sold?: boolean;
};

export type UpdateGoodsInput = {
  productId: number;
  name?: string;
  choices: GoodsChoiceChange[];
};

export type GoodsSaved = {
  product: StaffProductDetail | null;
  nameError: unknown;
  refreshed: boolean;
};

export async function updateGoods(
  input: UpdateGoodsInput,
): Promise<GoodsSaved> {
  if (input.choices.length > 0) {
    await apiClient.patch("/admin/variants", {
      variants: input.choices.map(({ variantId, price, sold }) => ({
        id: variantId,
        price: price === undefined ? undefined : (price ?? 0),
        is_active: sold,
      })),
    });
  }

  let nameError: unknown = null;

  if (input.name !== undefined) {
    try {
      await apiClient.patch(`/admin/products/${input.productId}`, {
        name: input.name,
      });
    } catch (error) {
      if (input.choices.length === 0) {
        throw error;
      }
      nameError = error;
    }
  }

  return {
    product: await getStaffProduct(input.productId).catch(() => null),
    nameError,
    refreshed: await refreshCatalog(),
  };
}

type UseUpdateGoodsOptions = {
  mutationConfig?: MutationConfig<typeof updateGoods>;
};

export function useUpdateGoods({ mutationConfig }: UseUpdateGoodsOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: updateGoods,
    onSuccess: async (...args) => {
      const saved = args[0].product;
      const { queryKey } = getStaffGoodsQueryOptions();

      if (saved) {
        queryClient.setQueryData(queryKey, (goods) =>
          goods?.map((product) => (product.id === saved.id ? saved : product)),
        );
      } else {
        void queryClient.invalidateQueries({ queryKey });
      }

      await onSuccess?.(...args);
    },
  });
}

export async function createGoods(
  values: NewGoodsValues,
): Promise<ProductSaved> {
  const { data } = await apiClient.post<Envelope<StaffProductDetail>>(
    "/admin/products",
    {
      kind: "general",
      category_id: Number(values.categoryId),
      name: values.name,
      status: "active",
      variant: {
        price: values.price,
        is_active: values.sold,
        stock: values.stock,
      },
    },
  );

  return {
    product: data.data,
    refreshed: values.sold && (await refreshCatalog()),
  };
}

type UseCreateGoodsOptions = {
  mutationConfig?: MutationConfig<typeof createGoods>;
};

export function useCreateGoods({ mutationConfig }: UseCreateGoodsOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: createGoods,
    onSuccess: async (...args) => {
      const saved = args[0].product;

      queryClient.setQueryData(
        getStaffGoodsQueryOptions().queryKey,
        (goods) => goods && [...goods, saved],
      );
      void queryClient.invalidateQueries({
        queryKey: getStockProductsQueryOptions().queryKey,
      });

      await onSuccess?.(...args);
    },
  });
}

export type DeleteProductInput = {
  productId: number;
  shown: boolean;
};

export async function deleteProduct({
  productId,
  shown,
}: DeleteProductInput): Promise<{ refreshed: boolean }> {
  await apiClient.delete(`/admin/products/${productId}`);

  return { refreshed: shown && (await refreshCatalog()) };
}

type UseDeleteProductOptions = {
  mutationConfig?: MutationConfig<typeof deleteProduct>;
};

export function useDeleteProduct({
  mutationConfig,
}: UseDeleteProductOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: deleteProduct,
    onSuccess: async (...args) => {
      const { productId } = args[1];

      queryClient.setQueryData(
        getStaffPerfumesQueryOptions().queryKey,
        (products) => products?.filter((product) => product.id !== productId),
      );
      queryClient.setQueryData(getStaffGoodsQueryOptions().queryKey, (goods) =>
        goods?.filter((product) => product.id !== productId),
      );
      queryClient.removeQueries({
        queryKey: getStaffProductQueryOptions(productId).queryKey,
      });
      void queryClient.invalidateQueries({
        queryKey: getStockProductsQueryOptions().queryKey,
      });

      await onSuccess?.(...args);
    },
  });
}

export type AddGoodsChoiceInput = {
  productId: number;
  values: NewChoiceValues;
};

export async function addGoodsChoice({
  productId,
  values,
}: AddGoodsChoiceInput): Promise<ProductSaved> {
  const { data } = await apiClient.post<Envelope<StaffProductDetail>>(
    `/admin/products/${productId}/variants`,
    {
      label: values.label,
      existing_label: values.existingLabel,
      price: values.price,
      is_active: values.sold,
      stock: values.stock,
    },
  );

  return {
    product: data.data,
    refreshed:
      (values.sold || values.existingLabel !== undefined) &&
      (await refreshCatalog()),
  };
}

type UseAddGoodsChoiceOptions = {
  mutationConfig?: MutationConfig<typeof addGoodsChoice>;
};

export function useAddGoodsChoice({
  mutationConfig,
}: UseAddGoodsChoiceOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: addGoodsChoice,
    onSuccess: async (...args) => {
      const saved = args[0].product;

      queryClient.setQueryData(getStaffGoodsQueryOptions().queryKey, (goods) =>
        goods?.map((product) => (product.id === saved.id ? saved : product)),
      );
      void queryClient.invalidateQueries({
        queryKey: getStockProductsQueryOptions().queryKey,
      });

      await onSuccess?.(...args);
    },
  });
}

const rate = z
  .number({ error: "Isi tarifnya dengan angka." })
  .int("Isi angka bulat, tanpa koma.")
  .min(1, "Tarif harus lebih dari 0.")
  .max(MAX_RATE, `Paling besar ${formatRupiah(MAX_RATE)} per ml.`);

export const rateSchema = z.object({ campur: rate, murni: rate });

export type RateValues = z.input<typeof rateSchema>;

export const bulkRateSchema = z
  .object({ campur: rate.optional(), murni: rate.optional() })
  .superRefine((values, ctx) => {
    if (values.campur === undefined && values.murni === undefined) {
      ctx.addIssue({
        code: "custom",
        path: ["campur"],
        message: "Isi tarif baru untuk Campur, Murni, atau keduanya.",
      });
    }
  });

export type BulkRateValues = z.input<typeof bulkRateSchema>;

const price = z
  .number({ error: "Isi harganya dengan angka." })
  .int("Isi angka bulat, tanpa koma.")
  .min(1, "Harga harus lebih dari 0.")
  .max(MAX_PRICE, `Paling besar ${formatRupiah(MAX_PRICE)}.`);

export const specialPriceSchema = z.object({
  prices: z.record(z.string(), price.optional()),
});

export type SpecialPriceValues = z.input<typeof specialPriceSchema>;

const bottlePrice = z
  .number({ error: "Isi harga botolnya dengan angka." })
  .int("Isi angka bulat, tanpa koma.")
  .min(0, "Harga botol tidak boleh kurang dari 0.")
  .max(MAX_BOTTLE_PRICE, `Paling besar ${formatRupiah(MAX_BOTTLE_PRICE)}.`);

export const bottlePriceSchema = z.object({
  prices: z.record(z.string(), bottlePrice),
});

export type BottlePriceValues = z.input<typeof bottlePriceSchema>;

const textFields = {
  name: z
    .string()
    .trim()
    .min(1, "Isi nama parfumnya.")
    .max(MAX_PERFUME_NAME, `Paling panjang ${MAX_PERFUME_NAME} karakter.`),
  description: z
    .string()
    .trim()
    .max(MAX_DESCRIPTION, `Paling panjang ${MAX_DESCRIPTION} karakter.`),
  inspiredBy: z
    .string()
    .trim()
    .max(MAX_INSPIRED_BY, `Paling panjang ${MAX_INSPIRED_BY} karakter.`),
  notePrimary: z.string().refine(isAromaNote, "Pilih aroma utamanya."),
  noteSecondary: z.string().refine(isAromaNote, "Pilih aroma keduanya."),
  audience: z.enum(["", "pria", "wanita", "unisex"]),
  occasions: z.array(
    z.enum([
      "harian",
      "kantor",
      "malam",
      "acara",
      "santai",
      "olahraga",
      "ibadah",
    ]),
  ),
};

function differentNotes(
  values: { notePrimary: string; noteSecondary: string },
  ctx: z.RefinementCtx,
) {
  if (values.notePrimary === values.noteSecondary) {
    ctx.addIssue({
      code: "custom",
      path: ["noteSecondary"],
      message: "Pilih aroma yang berbeda dari aroma utama.",
    });
  }
}

function validSoFar(...fields: string[]) {
  return ({ issues }: z.core.ParsePayload) =>
    !issues.some((issue) => fields.includes(String(issue.path?.[0])));
}

export const textsSchema = z.object(textFields).superRefine(differentNotes);

export type TextsValues = z.input<typeof textsSchema>;

export const newPerfumeSchema = z
  .object({
    ...textFields,
    grade: z.enum(["regular", "exclusive"]),
    campur: rate,
    murni: rate,
    shown: z.boolean(),
  })
  .superRefine(differentNotes, {
    when: validSoFar("notePrimary", "noteSecondary"),
  });

export type NewPerfumeValues = z.input<typeof newPerfumeSchema>;

export const goodsSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Isi nama barangnya.")
      .max(MAX_GOODS_NAME, `Paling panjang ${MAX_GOODS_NAME} karakter.`),
    choices: z.record(
      z.string(),
      z.object({ price: price.optional(), sold: z.boolean() }),
    ),
  })
  .superRefine((values, ctx) => {
    for (const [key, choice] of Object.entries(values.choices)) {
      if (choice.sold && choice.price === undefined) {
        ctx.addIssue({
          code: "custom",
          path: ["choices", key, "price"],
          message: "Isi harganya dulu supaya bisa dijual.",
        });
      }
    }
  });

export type GoodsValues = z.input<typeof goodsSchema>;

const initialStock = z
  .number({ error: "Isi stoknya dengan angka. Isi 0 kalau belum ada." })
  .int("Isi angka bulat, tanpa koma.")
  .min(0, "Stok tidak boleh minus.")
  .max(MAX_QUANTITY, `Paling banyak ${MAX_QUANTITY.toLocaleString("id-ID")}.`);

function soldNeedsPrice(
  values: { price?: number; sold: boolean },
  ctx: z.RefinementCtx,
) {
  if (values.sold && values.price === undefined) {
    ctx.addIssue({
      code: "custom",
      path: ["price"],
      message: "Isi harganya dulu supaya bisa dijual.",
    });
  }
}

export const newGoodsSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1, "Isi nama barangnya.")
      .max(MAX_GOODS_NAME, `Paling panjang ${MAX_GOODS_NAME} karakter.`),
    categoryId: z.string().min(1, "Pilih kategorinya."),
    price: price.optional(),
    stock: initialStock,
    sold: z.boolean(),
  })
  .superRefine(soldNeedsPrice, { when: validSoFar("price", "sold") });

export type NewGoodsValues = z.input<typeof newGoodsSchema>;

export function newChoiceSchema(labels: string[]) {
  const taken = labels.map((label) => label.trim().toLowerCase());
  const free = (label: string) => !taken.includes(label.toLowerCase());
  const used = "Nama ini sudah dipakai pilihan lain di barang ini.";
  const label = (empty: string) =>
    z
      .string()
      .trim()
      .min(1, empty)
      .max(MAX_CHOICE_LABEL, `Paling panjang ${MAX_CHOICE_LABEL} karakter.`)
      .refine(free, used);

  return z
    .object({
      existingLabel: label("Beri nama pilihan yang sudah ada.").optional(),
      label: label("Isi nama pilihannya."),
      price: price.optional(),
      stock: initialStock.optional(),
      sold: z.boolean(),
    })
    .superRefine(
      (values, ctx) => {
        if (
          values.existingLabel?.toLowerCase() === values.label.toLowerCase()
        ) {
          ctx.addIssue({
            code: "custom",
            path: ["label"],
            message: "Pakai nama yang berbeda dari pilihan yang sudah ada.",
          });
        }
      },
      { when: validSoFar("existingLabel", "label") },
    )
    .superRefine(soldNeedsPrice, { when: validSoFar("price", "sold") });
}

export type NewChoiceValues = z.input<ReturnType<typeof newChoiceSchema>>;

export function productErrorMessage(
  error: unknown,
  fallback: string,
  missing = "Parfum ini sudah tidak ada. Muat ulang halaman ini.",
): string {
  const { status, data, code } = getHttpErrorDetails(error);

  if (status === null) {
    return code === "ECONNABORTED"
      ? "Server terlalu lama menjawab. Coba lagi."
      : "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.";
  }
  if (status === 401) {
    return "Sesi kamu habis. Silakan masuk lagi.";
  }
  if (status === 403) {
    return "Akun ini tidak punya akses untuk mengubah produk.";
  }
  if (status === 404) {
    return missing;
  }

  const message =
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string"
      ? data.message.replace(/^validation error: /, "")
      : "";

  if (status === 400 && message && !message.startsWith("Key:")) {
    return message.charAt(0).toUpperCase() + message.slice(1);
  }

  return fallback;
}
