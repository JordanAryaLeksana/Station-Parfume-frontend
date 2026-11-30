import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { useSession } from "@/features/auth/api";
import { getCartQueryOptions } from "@/features/cart/api";
import type { Envelope } from "@/features/catalog/types";
import { apiClient, getHttpErrorDetails } from "@/lib/axios";
import type { QueryConfig } from "@/lib/query-client";

import type { Order, PaymentSession, ShippingInfo } from "./types";

const PAYMENT_TIMEOUT = 30_000;

export async function getShippingOptions(): Promise<ShippingInfo> {
  const { data } =
    await apiClient.get<Envelope<ShippingInfo>>("/shipping/options");

  return data.data;
}

export function getShippingOptionsQueryOptions() {
  return queryOptions({
    queryKey: ["shipping", "options"],
    queryFn: getShippingOptions,
    staleTime: 60 * 60 * 1000,
  });
}

export function useShippingOptions() {
  return useQuery(getShippingOptionsQueryOptions());
}

export async function getOrders(): Promise<Order[]> {
  const { data } = await apiClient.get<Envelope<Order[]>>("/orders");

  return data.data;
}

export function getOrdersQueryOptions() {
  return queryOptions({
    queryKey: ["orders", "list"],
    queryFn: getOrders,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });
}

export function useOrders() {
  const session = useSession();

  return useQuery({
    ...getOrdersQueryOptions(),
    enabled: Boolean(session.data),
  });
}

export async function getOrder(ref: string): Promise<Order> {
  const { data } = await apiClient.get<Envelope<Order>>(
    `/orders/${encodeURIComponent(ref)}`,
  );

  return data.data;
}

export function getOrderQueryOptions(ref: string) {
  const orderRef = ref.trim().toUpperCase();

  return queryOptions({
    queryKey: ["orders", "detail", orderRef],
    queryFn: () => getOrder(orderRef),
    staleTime: 0,
    refetchOnWindowFocus: true,
  });
}

type UseOrderOptions = {
  queryConfig?: QueryConfig<typeof getOrderQueryOptions>;
};

export function useOrder(ref: string, { queryConfig }: UseOrderOptions = {}) {
  const session = useSession();

  return useQuery({
    ...getOrderQueryOptions(ref),
    ...queryConfig,
    enabled: Boolean(session.data) && ref.trim() !== "",
  });
}

type CheckoutBase = {
  recipientName: string;
  recipientPhone: string;
  buyerNote?: string;
  expectedTotal?: number;
};

export type CheckoutInput =
  | (CheckoutBase & { deliveryMethod: "pickup" })
  | (CheckoutBase & {
      deliveryMethod: "courier";
      courier: string;
      province: string;
      city: string;
      district: string;
      postalCode: string;
      address: string;
      codTermsAccepted: boolean;
    });

function checkoutBody(input: CheckoutInput) {
  const base = {
    delivery_method: input.deliveryMethod,
    recipient_name: input.recipientName,
    recipient_phone: input.recipientPhone,
    buyer_note: input.buyerNote || undefined,
    expected_total: input.expectedTotal,
  };

  if (input.deliveryMethod === "pickup") {
    return base;
  }

  return {
    ...base,
    courier: input.courier,
    province: input.province,
    city: input.city,
    district: input.district,
    postal_code: input.postalCode,
    address: input.address,
    cod_terms_accepted: input.codTermsAccepted,
  };
}

export async function createOrder(input: CheckoutInput): Promise<Order> {
  const { data } = await apiClient.post<Envelope<Order>>(
    "/orders",
    checkoutBody(input),
  );

  return data.data;
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createOrder,
    onSuccess: (order) => {
      queryClient.setQueryData(
        getOrderQueryOptions(order.order_no).queryKey,
        order,
      );
      void queryClient.invalidateQueries({
        queryKey: getCartQueryOptions().queryKey,
      });
      void queryClient.invalidateQueries({
        queryKey: getOrdersQueryOptions().queryKey,
      });
    },
  });
}

export async function payOrder(orderId: number): Promise<PaymentSession> {
  const { data } = await apiClient.post<Envelope<PaymentSession>>(
    `/orders/${orderId}/pay`,
    undefined,
    { timeout: PAYMENT_TIMEOUT },
  );

  return data.data;
}

function retryWhileBusy(failureCount: number, error: Error): boolean {
  return getHttpErrorDetails(error).status === 409 && failureCount < 3;
}

export function usePayOrder() {
  return useMutation({
    mutationFn: payOrder,
    retry: retryWhileBusy,
    retryDelay: 2_000,
  });
}

export async function checkPayment(ref: string): Promise<Order> {
  const { data } = await apiClient.post<Envelope<Order>>(
    `/orders/${encodeURIComponent(ref)}/pay/check`,
    undefined,
    { timeout: PAYMENT_TIMEOUT },
  );

  return data.data;
}

export function useCheckPayment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkPayment,
    onSuccess: (order) => {
      queryClient.setQueryData(
        getOrderQueryOptions(order.order_no).queryKey,
        order,
      );
      void queryClient.invalidateQueries({
        queryKey: getOrdersQueryOptions().queryKey,
      });
    },
  });
}

export type CancelOrderInput = {
  orderId: number;
  reason?: string;
};

export async function cancelOrder({
  orderId,
  reason,
}: CancelOrderInput): Promise<void> {
  await apiClient.put(`/orders/${orderId}/cancel`, {
    reason: reason || undefined,
  });
}

export function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelOrder,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["orders"] }),
  });
}

function serverReason(data: unknown): string | null {
  if (typeof data !== "object" || data === null || !("message" in data)) {
    return null;
  }

  const { message } = data;

  if (typeof message !== "string") {
    return null;
  }

  const match = /^(?:validation error|conflict): ([\s\S]+)$/.exec(
    message.trim(),
  );

  if (!match || /Field validation|Key: '/.test(match[1])) {
    return null;
  }

  const reason = match[1].charAt(0).toUpperCase() + match[1].slice(1);

  return /[.!?]$/.test(reason) ? reason : `${reason}.`;
}

export function orderErrorMessage(error: unknown, fallback: string): string {
  const { status, data, code } = getHttpErrorDetails(error);

  if (status === null) {
    return code === "ECONNABORTED"
      ? "Server terlalu lama menjawab. Coba lagi."
      : "Tidak bisa terhubung ke server. Periksa koneksi lalu coba lagi.";
  }
  if (status === 401) {
    return "Sesi kamu habis. Silakan masuk lagi.";
  }
  if (status === 404) {
    return "Pesanan tidak ditemukan.";
  }
  if (status === 429) {
    return "Terlalu sering mencoba. Tunggu sebentar lalu coba lagi.";
  }
  if (status === 502) {
    return "Sistem pembayaran sedang bermasalah. Coba lagi sebentar lagi.";
  }
  if (status === 503) {
    return "Pembayaran online sedang tidak tersedia. Hubungi toko lewat WhatsApp.";
  }
  if (status === 400 || status === 409) {
    return serverReason(data) ?? fallback;
  }

  return fallback;
}
