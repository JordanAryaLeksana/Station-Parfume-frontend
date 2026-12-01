import {
  keepPreviousData,
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { z } from "zod";

import { useSession } from "@/features/auth/api";
import type { Envelope } from "@/features/catalog/types";
import type { ShippingOption, ShippingPayment } from "@/features/order/types";
import { apiClient, getHttpErrorDetails } from "@/lib/axios";
import { formatRupiah } from "@/lib/format";
import type { MutationConfig, QueryConfig } from "@/lib/query-client";

import type { OrderCounts, StaffOrder, StaffOrderPage } from "./types";

export const STAFF_ROLES = ["owner", "admin", "warehouse", "cs"];

export function isStaff(role?: string | null): boolean {
  return Boolean(role && STAFF_ROLES.includes(role));
}

export const STAFF_PAGE_SIZE = 50;
const REFRESH_EVERY_MS = 60_000;

export type StaffOrdersQuery = {
  status?: string;
  q?: string;
  offset?: number;
};

export async function getStaffOrders(
  query: StaffOrdersQuery,
  signal?: AbortSignal,
): Promise<StaffOrderPage> {
  const { data } = await apiClient.get<Envelope<StaffOrderPage>>(
    "/admin/orders",
    {
      params: {
        status: query.status || undefined,
        q: query.q || undefined,
        offset: query.offset || undefined,
        limit: STAFF_PAGE_SIZE,
      },
      signal,
    },
  );

  return data.data;
}

export function getStaffOrdersQueryOptions(query: StaffOrdersQuery) {
  return queryOptions({
    queryKey: ["staff-orders", "list", query],
    queryFn: ({ signal }) => getStaffOrders(query, signal),
    staleTime: 0,
    refetchInterval: REFRESH_EVERY_MS,
    refetchOnWindowFocus: true,
    placeholderData: keepPreviousData,
  });
}

type UseStaffOrdersOptions = {
  query: StaffOrdersQuery;
  queryConfig?: QueryConfig<typeof getStaffOrdersQueryOptions>;
};

export function useStaffOrders({ query, queryConfig }: UseStaffOrdersOptions) {
  const session = useSession();

  return useQuery({
    ...getStaffOrdersQueryOptions(query),
    ...queryConfig,
    enabled: isStaff(session.data?.user.role),
  });
}

export async function getStaffOrderCounts(
  signal?: AbortSignal,
): Promise<OrderCounts> {
  const { data } = await apiClient.get<Envelope<OrderCounts>>(
    "/admin/orders/counts",
    { signal },
  );

  return data.data;
}

export function getStaffOrderCountsQueryOptions() {
  return queryOptions({
    queryKey: ["staff-orders", "counts"],
    queryFn: ({ signal }) => getStaffOrderCounts(signal),
    staleTime: 0,
    refetchInterval: REFRESH_EVERY_MS,
    refetchOnWindowFocus: true,
  });
}

type UseStaffOrderCountsOptions = {
  queryConfig?: QueryConfig<typeof getStaffOrderCountsQueryOptions>;
};

export function useStaffOrderCounts({
  queryConfig,
}: UseStaffOrderCountsOptions = {}) {
  const session = useSession();

  return useQuery({
    ...getStaffOrderCountsQueryOptions(),
    ...queryConfig,
    enabled: isStaff(session.data?.user.role),
  });
}

export async function getStaffOrder(
  ref: string,
  signal?: AbortSignal,
): Promise<StaffOrder> {
  const { data } = await apiClient.get<Envelope<StaffOrder>>(
    `/admin/orders/${encodeURIComponent(ref)}`,
    { signal },
  );

  return data.data;
}

export function getStaffOrderQueryOptions(ref: string) {
  const orderRef = ref.trim().toUpperCase();

  return queryOptions({
    queryKey: ["staff-orders", "detail", orderRef],
    queryFn: ({ signal }) => getStaffOrder(orderRef, signal),
    staleTime: 0,
    refetchOnWindowFocus: true,
  });
}

type UseStaffOrderOptions = {
  queryConfig?: QueryConfig<typeof getStaffOrderQueryOptions>;
};

export function useStaffOrder(
  ref: string,
  { queryConfig }: UseStaffOrderOptions = {},
) {
  const session = useSession();

  return useQuery({
    ...getStaffOrderQueryOptions(ref),
    ...queryConfig,
    enabled: isStaff(session.data?.user.role) && ref.trim() !== "",
  });
}

export type StaffActionInput = { ref: string } & (
  | { action: "process"; note?: string }
  | {
      action: "ship";
      courier: string;
      trackingNumber: string;
      shippingPayment?: ShippingPayment;
      note?: string;
    }
  | {
      action: "update_shipping";
      courier: string;
      trackingNumber: string;
      note?: string;
    }
  | { action: "return"; note?: string }
  | { action: "complete"; note?: string }
  | { action: "cancel"; reason: string }
  | { action: "refund"; amount: number; note: string; restock: boolean }
  | { action: "to_pickup"; note?: string }
);

export async function runStaffAction(
  input: StaffActionInput,
): Promise<StaffOrder> {
  const base = `/admin/orders/${encodeURIComponent(input.ref)}`;
  const note = "note" in input ? input.note || undefined : undefined;
  const send = async (
    method: "post" | "patch",
    path: string,
    body: Record<string, unknown>,
  ) => {
    const { data } = await apiClient[method]<Envelope<StaffOrder>>(
      `${base}/${path}`,
      body,
    );

    return data.data;
  };

  switch (input.action) {
    case "process":
      return send("post", "process", { note });
    case "ship":
      return send("post", "ship", {
        courier: input.courier,
        tracking_number: input.trackingNumber,
        shipping_payment: input.shippingPayment,
        note,
      });
    case "update_shipping":
      return send("patch", "shipping", {
        courier: input.courier,
        tracking_number: input.trackingNumber,
        note,
      });
    case "return":
      return send("post", "return", { note });
    case "complete":
      return send("post", "complete", { note });
    case "cancel":
      return send("post", "cancel", { reason: input.reason });
    case "refund":
      return send("post", "refund", {
        amount: input.amount,
        note: input.note,
        restock: input.restock,
      });
    case "to_pickup":
      return send("patch", "delivery", { delivery_method: "pickup", note });
  }
}

type UseStaffActionOptions = {
  mutationConfig?: MutationConfig<typeof runStaffAction>;
};

export function useStaffAction({ mutationConfig }: UseStaffActionOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: runStaffAction,
    onSuccess: async (...args) => {
      const [order] = args;
      queryClient.setQueryData(
        getStaffOrderQueryOptions(order.order_no).queryKey,
        order,
      );
      void queryClient.invalidateQueries({
        queryKey: ["staff-orders", "list"],
      });
      void queryClient.invalidateQueries({
        queryKey: getStaffOrderCountsQueryOptions().queryKey,
      });

      await onSuccess?.(...args);
    },
  });
}

export function normalizeResi(raw: string): string {
  return raw.replace(/\s+/g, "").toUpperCase();
}

export function shipSchema(options: ShippingOption[]) {
  return z
    .object({
      courier: z.string().min(1, "Pilih kurir."),
      trackingNumber: z.string(),
      shippingPayment: z.enum(["cod", "free", "paid"]),
      note: z.string().trim().max(500, "Catatan maksimal 500 karakter."),
    })
    .superRefine((values, ctx) => {
      const option = options.find(
        (candidate) => candidate.courier === values.courier,
      );
      const resi = normalizeResi(values.trackingNumber);

      if (!resi) {
        if (option?.needs_resi ?? true) {
          ctx.addIssue({
            code: "custom",
            path: ["trackingNumber"],
            message: `Isi nomor resi ${option?.name ?? "kurir"}.`,
          });
        }
        return;
      }
      if (!/^[A-Z0-9-]{6,40}$/.test(resi)) {
        ctx.addIssue({
          code: "custom",
          path: ["trackingNumber"],
          message: "Nomor resi harus 6–40 huruf, angka, atau tanda hubung.",
        });
      }
    });
}

export type ShipValues = z.input<ReturnType<typeof shipSchema>>;

export const noteSchema = z.object({
  note: z.string().trim().max(500, "Catatan maksimal 500 karakter."),
});

export type NoteValues = z.input<typeof noteSchema>;

export const cancelSchema = z.object({
  reason: z
    .string()
    .trim()
    .min(3, "Tulis alasannya. Pembeli akan membacanya.")
    .max(500, "Alasan maksimal 500 karakter."),
});

export type CancelValues = z.input<typeof cancelSchema>;

export function refundSchema(total: number) {
  return z.object({
    amount: z
      .number({ error: "Isi jumlah dana yang dikembalikan." })
      .int("Isi angka rupiah tanpa koma.")
      .min(0, "Jumlahnya tidak boleh minus.")
      .max(total, `Paling banyak ${formatRupiah(total)}.`),
    restock: z.boolean(),
    note: z
      .string()
      .trim()
      .min(3, "Tulis alasannya untuk riwayat pesanan.")
      .max(500, "Catatan maksimal 500 karakter."),
  });
}

export type RefundValues = z.input<ReturnType<typeof refundSchema>>;

export function staffErrorMessage(error: unknown, fallback: string): string {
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
    return "Akun ini tidak punya akses untuk melakukan ini.";
  }
  if (status === 404) {
    return "Pesanan tidak ditemukan.";
  }

  const message =
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string"
      ? data.message.replace(/^(?:validation error|conflict): /, "")
      : "";

  if (status === 409) {
    return `Status pesanan sudah berubah, jadi aksi ini tidak berlaku lagi. Data terbaru sudah dimuat.${message ? ` (${message})` : ""}`;
  }
  if (status === 400 && message) {
    return message.charAt(0).toUpperCase() + message.slice(1);
  }

  return fallback;
}
