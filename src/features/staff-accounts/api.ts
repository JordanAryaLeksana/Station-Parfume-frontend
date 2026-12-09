import {
  keepPreviousData,
  queryOptions,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { z } from "zod";

import { useSession } from "@/features/auth/api";
import { isManager } from "@/features/auth/roles";
import type { Envelope } from "@/features/catalog/types";
import { apiClient, getHttpErrorDetails } from "@/lib/axios";
import type { MutationConfig, QueryConfig } from "@/lib/query-client";

import type { StaffAccount } from "./types";

export const BUYER_LIMIT = 50;

export async function getBuyers(
  search: string,
  signal?: AbortSignal,
): Promise<StaffAccount[]> {
  const { data } = await apiClient.get<Envelope<StaffAccount[] | null>>(
    "/users",
    {
      params: { role: "user", q: search || undefined, limit: BUYER_LIMIT },
      signal,
    },
  );

  return data.data ?? [];
}

export function getBuyersQueryOptions(search: string) {
  return queryOptions({
    queryKey: ["staff-accounts", "buyers", search],
    queryFn: ({ signal }) => getBuyers(search, signal),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
    placeholderData: keepPreviousData,
  });
}

type UseBuyersOptions = {
  search: string;
  queryConfig?: QueryConfig<typeof getBuyersQueryOptions>;
};

export function useBuyers({ search, queryConfig }: UseBuyersOptions) {
  const session = useSession();

  return useQuery({
    ...getBuyersQueryOptions(search),
    ...queryConfig,
    enabled: isManager(session.data?.user.role),
  });
}

export async function getStaffAccounts(
  signal?: AbortSignal,
): Promise<StaffAccount[]> {
  const { data } = await apiClient.get<Envelope<StaffAccount[] | null>>(
    "/users",
    { params: { role: "owner,admin,warehouse,cs", limit: 100 }, signal },
  );

  return data.data ?? [];
}

export function getStaffAccountsQueryOptions() {
  return queryOptions({
    queryKey: ["staff-accounts", "staff"],
    queryFn: ({ signal }) => getStaffAccounts(signal),
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });
}

type UseStaffAccountsOptions = {
  queryConfig?: QueryConfig<typeof getStaffAccountsQueryOptions>;
};

export function useStaffAccounts({
  queryConfig,
}: UseStaffAccountsOptions = {}) {
  const session = useSession();

  return useQuery({
    ...getStaffAccountsQueryOptions(),
    ...queryConfig,
    enabled: session.data?.user.role === "owner",
  });
}

const password = z
  .string()
  .min(8, "Kata sandi minimal 8 karakter.")
  .max(72, "Kata sandi maksimal 72 karakter.");

export const passwordSchema = z.object({ password });

export type PasswordValues = z.infer<typeof passwordSchema>;

export type SetPasswordInput = PasswordValues & { accountId: number };

export async function setAccountPassword(
  input: SetPasswordInput,
): Promise<void> {
  await apiClient.put(`/users/${input.accountId}/password`, {
    password: input.password,
  });
}

type UseSetAccountPasswordOptions = {
  mutationConfig?: MutationConfig<typeof setAccountPassword>;
};

export function useSetAccountPassword({
  mutationConfig,
}: UseSetAccountPasswordOptions = {}) {
  return useMutation({
    ...mutationConfig,
    mutationFn: setAccountPassword,
  });
}

export async function deleteAccount(accountId: number): Promise<void> {
  await apiClient.delete(`/users/${accountId}`);
}

type UseDeleteAccountOptions = {
  mutationConfig?: MutationConfig<typeof deleteAccount>;
};

export function useDeleteAccount({
  mutationConfig,
}: UseDeleteAccountOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: deleteAccount,
    onSuccess: async (...args) => {
      const accountId = args[1];

      queryClient.setQueriesData<StaffAccount[]>(
        { queryKey: ["staff-accounts"] },
        (accounts) => accounts?.filter((account) => account.id !== accountId),
      );
      void queryClient.invalidateQueries({ queryKey: ["staff-accounts"] });

      await onSuccess?.(...args);
    },
  });
}

export const newStaffSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Nama wajib diisi.")
    .max(255, "Nama terlalu panjang."),
  email: z.email("Masukkan alamat email yang benar."),
  password,
});

export type NewStaffValues = z.infer<typeof newStaffSchema>;

export async function createStaffAccount(
  input: NewStaffValues,
): Promise<StaffAccount> {
  const { data } = await apiClient.post<Envelope<StaffAccount>>("/users", {
    ...input,
    role: "admin",
  });

  return data.data;
}

type UseCreateStaffAccountOptions = {
  mutationConfig?: MutationConfig<typeof createStaffAccount>;
};

export function useCreateStaffAccount({
  mutationConfig,
}: UseCreateStaffAccountOptions = {}) {
  const queryClient = useQueryClient();
  const { onSuccess, ...restConfig } = mutationConfig ?? {};

  return useMutation({
    ...restConfig,
    mutationFn: createStaffAccount,
    onSuccess: async (...args) => {
      const created = args[0];
      const { queryKey } = getStaffAccountsQueryOptions();

      queryClient.setQueryData(queryKey, (accounts) =>
        accounts ? [created, ...accounts] : accounts,
      );
      void queryClient.invalidateQueries({ queryKey });

      await onSuccess?.(...args);
    },
  });
}

export function accountErrorMessage(error: unknown, fallback: string): string {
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
    return "Akun kamu tidak boleh mengubah akun ini.";
  }
  if (status === 404) {
    return "Akun ini sudah tidak ada. Muat ulang halaman ini.";
  }
  if (status === 409) {
    return "Email itu sudah dipakai akun lain.";
  }

  const message =
    typeof data === "object" &&
    data !== null &&
    "message" in data &&
    typeof data.message === "string"
      ? data.message.replace(/^validation error: /, "")
      : "";

  if (status === 400 && message && !message.startsWith("Key:")) {
    return message.charAt(0).toUpperCase() + message.slice(1) + ".";
  }

  return fallback;
}
