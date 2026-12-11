import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { z } from "zod";

import { useSession } from "@/features/auth/api";
import { isManager } from "@/features/auth/roles";
import { refreshCatalog } from "@/features/catalog/api";
import type { Envelope } from "@/features/catalog/types";
import { apiClient, getHttpErrorDetails } from "@/lib/axios";
import type { MutationConfig, QueryConfig } from "@/lib/query-client";

import type {
  StockChangeKind,
  StockLevel,
  StockMovement,
  StockProduct,
  StockProductSummary,
} from "./types";

export const MOVEMENTS_SHOWN = 20;
export const MAX_QUANTITY = 99_999;

export async function getStockProducts(
  signal?: AbortSignal,
): Promise<StockProduct[]> {
  const { data } = await apiClient.get<Envelope<StockProductSummary[] | null>>(
    "/admin/products",
    { signal },
  );
  const counted = (data.data ?? []).filter(
    (product) => product.track_stock && product.status !== "archived",
  );

  return Promise.all(
    counted.map(async (product) => {
      const detail = await apiClient.get<Envelope<StockProduct>>(
        `/admin/products/${product.id}`,
        { signal },
      );

      return detail.data.data;
    }),
  );
}

export function getStockProductsQueryOptions() {
  return queryOptions({
    queryKey: ["staff-stock", "products"],
    queryFn: ({ signal }) => getStockProducts(signal),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

type UseStockProductsOptions = {
  queryConfig?: QueryConfig<typeof getStockProductsQueryOptions>;
};

export function useStockProducts({
  queryConfig,
}: UseStockProductsOptions = {}) {
  const session = useSession();

  return useQuery({
    ...getStockProductsQueryOptions(),
    ...queryConfig,
    enabled: isManager(session.data?.user.role),
  });
}

export async function getStockMovements(
  variantId: number,
  signal?: AbortSignal,
): Promise<StockMovement[]> {
  const { data } = await apiClient.get<Envelope<StockMovement[] | null>>(
    "/admin/inventory/movements",
    { params: { variant_id: variantId, limit: MOVEMENTS_SHOWN }, signal },
  );

  return data.data ?? [];
}

export function getStockMovementsQueryOptions(variantId: number) {
  return queryOptions({
    queryKey: ["staff-stock", "movements", variantId],
    queryFn: ({ signal }) => getStockMovements(variantId, signal),
    staleTime: 0,
  });
}

type UseStockMovementsOptions = {
  queryConfig?: QueryConfig<typeof getStockMovementsQueryOptions>;
};

export function useStockMovements(
  variantId: number,
  { queryConfig }: UseStockMovementsOptions = {},
) {
  const session = useSession();

  return useQuery({
    ...getStockMovementsQueryOptions(variantId),
    ...queryConfig,
    enabled: isManager(session.data?.user.role),
  });
}

export type AdjustStockInput = {
  variantId: number;
  kind: StockChangeKind;
  quantity: number;
  note?: string;
};

const ADJUSTMENT = {
  in: { mode: "add", sign: 1, reason: "restock" },
  out: { mode: "add", sign: -1, reason: "adjustment" },
  count: { mode: "set", sign: 1, reason: "opname" },
} as const;

export type StockSaved = {
  level: StockLevel;
  refreshed: boolean;
};

export async function adjustStock(
  input: AdjustStockInput,
): Promise<StockSaved> {
  const { mode, sign, reason } = ADJUSTMENT[input.kind];
  const { data } = await apiClient.post<Envelope<StockLevel[]>>(
    "/admin/inventory/adjustments",
    {
      adjustments: [
        {
          variant_id: input.variantId,
          mode,
          quantity: sign * input.quantity,
          reason,
          note: input.note || undefined,
        },
      ],
    },
  );

  return { level: data.data[0], refreshed: await refreshCatalog() };
}

type UseAdjustStockOptions = {
  mutationConfig?: MutationConfig<typeof adjustStock>;
};

export function useAdjustStock({ mutationConfig }: UseAdjustStockOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: adjustStock,
    onSuccess: async (...args) => {
      const [{ level }] = args;
      queryClient.setQueryData(
        getStockProductsQueryOptions().queryKey,
        (products) =>
          products?.map((product) => ({
            ...product,
            variants: product.variants.map((variant) =>
              variant.id === level.variant_id
                ? {
                    ...variant,
                    stock: level.stock,
                    reserved: level.reserved,
                    available: level.available,
                  }
                : variant,
            ),
          })),
      );
      void queryClient.invalidateQueries({
        queryKey: getStockMovementsQueryOptions(level.variant_id).queryKey,
      });

      await onSuccess?.(...args);
    },
  });
}

export function stockAfter(
  stock: number,
  kind: StockChangeKind,
  quantity: number,
): number {
  if (kind === "count") {
    return quantity;
  }

  return kind === "in" ? stock + quantity : stock - quantity;
}

export function adjustSchema(stock: number) {
  return z
    .object({
      kind: z.enum(["in", "out", "count"]),
      quantity: z
        .number({ error: "Isi jumlahnya dengan angka." })
        .int("Isi angka bulat, tanpa koma.")
        .min(0, "Jumlahnya tidak boleh minus.")
        .max(
          MAX_QUANTITY,
          `Paling banyak ${MAX_QUANTITY.toLocaleString("id-ID")}.`,
        ),
      note: z.string().trim().max(200, "Catatan maksimal 200 karakter."),
    })
    .superRefine((values, ctx) => {
      if (values.kind !== "count" && values.quantity === 0) {
        ctx.addIssue({
          code: "custom",
          path: ["quantity"],
          message: "Isi jumlah lebih dari 0.",
        });
      }
      if (values.kind === "out" && values.quantity > stock) {
        ctx.addIssue({
          code: "custom",
          path: ["quantity"],
          message: `Stok di toko hanya ${stock}.`,
        });
      }
    });
}

export type AdjustValues = z.input<ReturnType<typeof adjustSchema>>;

export function stockErrorMessage(error: unknown, fallback: string): string {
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
    return "Akun ini tidak punya akses untuk mengubah stok.";
  }
  if (status === 404) {
    return "Barang ini sudah tidak ada. Muat ulang halaman ini.";
  }

  const message =
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string"
      ? data.message.replace(/^validation error: /, "")
      : "";

  if (status === 400 && /jadi negatif/.test(message)) {
    return "Stoknya tidak cukup untuk dikurangi sebanyak itu. Angka terbaru sudah dimuat, coba lagi.";
  }
  if (status === 400 && message) {
    return message.charAt(0).toUpperCase() + message.slice(1);
  }

  return fallback;
}
