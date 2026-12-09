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
import type { Envelope, Scent, Size } from "@/features/catalog/types";
import { apiClient, getHttpErrorDetails } from "@/lib/axios";
import { formatRupiah } from "@/lib/format";
import type { MutationConfig, QueryConfig } from "@/lib/query-client";

import type { Rates, StaffProduct, StaffProductDetail } from "./types";

export const MAX_RATE = 100_000;
export const MAX_PRICE = 100_000_000;
export const MAX_BOTTLE_PRICE = 1_000_000;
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

const specialPrice = z
  .number({ error: "Isi harganya dengan angka." })
  .int("Isi angka bulat, tanpa koma.")
  .min(1, "Harga harus lebih dari 0.")
  .max(MAX_PRICE, `Paling besar ${formatRupiah(MAX_PRICE)}.`);

export const specialPriceSchema = z.object({
  prices: z.record(z.string(), specialPrice.optional()),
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
