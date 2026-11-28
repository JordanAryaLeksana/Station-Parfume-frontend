import {
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useSession } from "@/features/auth/api";
import type { Envelope } from "@/features/catalog/types";
import { apiClient, getHttpErrorDetails } from "@/lib/axios";

import type { Cart } from "./types";

export async function getCart(): Promise<Cart> {
  const { data } = await apiClient.get<Envelope<Cart>>("/cart");

  return data.data;
}

export function getCartQueryOptions() {
  return queryOptions({
    queryKey: ["cart"],
    queryFn: getCart,
  });
}

export function useCart() {
  const session = useSession();

  return useQuery({
    ...getCartQueryOptions(),
    enabled: Boolean(session.data),
  });
}

function useSaveCart() {
  const queryClient = useQueryClient();

  return async (cart: Cart) => {
    const { queryKey } = getCartQueryOptions();
    await queryClient.cancelQueries({ queryKey });
    queryClient.setQueryData(queryKey, cart);
  };
}

export type AddCartItemInput = { variantId: number; quantity: number };

export async function addCartItem(input: AddCartItemInput): Promise<Cart> {
  const { data } = await apiClient.post<Envelope<Cart>>("/cart/items", {
    variant_id: input.variantId,
    quantity: input.quantity,
  });

  return data.data;
}

export function useAddCartItem() {
  const saveCart = useSaveCart();

  return useMutation({ mutationFn: addCartItem, onSuccess: saveCart });
}

export type UpdateCartItemInput = { itemId: number; quantity: number };

export async function updateCartItem(
  input: UpdateCartItemInput,
): Promise<Cart> {
  const { data } = await apiClient.put<Envelope<Cart>>(
    `/cart/items/${input.itemId}`,
    { quantity: input.quantity },
  );

  return data.data;
}

export function useUpdateCartItem() {
  const saveCart = useSaveCart();

  return useMutation({ mutationFn: updateCartItem, onSuccess: saveCart });
}

export async function removeCartItem(itemId: number): Promise<Cart> {
  const { data } = await apiClient.delete<Envelope<Cart>>(
    `/cart/items/${itemId}`,
  );

  return data.data;
}

export function useRemoveCartItem() {
  const saveCart = useSaveCart();

  return useMutation({ mutationFn: removeCartItem, onSuccess: saveCart });
}

export function cartErrorMessage(
  error: unknown,
  fallback = "Gagal memasukkan ke tas. Coba lagi.",
): string {
  const { status } = getHttpErrorDetails(error);

  if (status === 400) {
    return "Stok tidak cukup, atau barang ini sedang tidak dijual.";
  }
  if (status === 404) {
    return "Barang ini sudah tidak ada.";
  }
  if (status === 401) {
    return "Sesi kamu habis. Silakan masuk lagi.";
  }
  return fallback;
}
