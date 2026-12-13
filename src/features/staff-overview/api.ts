import {
  keepPreviousData,
  queryOptions,
  useQuery,
} from "@tanstack/react-query";

import { useSession } from "@/features/auth/api";
import { isManager } from "@/features/auth/roles";
import type { Envelope } from "@/features/catalog/types";
import { apiClient } from "@/lib/axios";
import type { QueryConfig } from "@/lib/query-client";

import { salesRange, type SalesPeriod } from "./sales";
import type { SalesStats } from "./types";

export type SalesRange = {
  from: string;
  to: string;
};

export async function getSalesStats(
  range: SalesRange,
  signal?: AbortSignal,
): Promise<SalesStats> {
  const { data } = await apiClient.get<Envelope<SalesStats>>(
    "/admin/stats/sales",
    { params: range, signal },
  );

  return data.data;
}

export function getSalesStatsQueryOptions(range: SalesRange) {
  return queryOptions({
    queryKey: ["staff-overview", "sales", range.from, range.to],
    queryFn: ({ signal }) => getSalesStats(range, signal),
    staleTime: 60_000,
    refetchOnWindowFocus: true,
    placeholderData: keepPreviousData,
  });
}

type UseSalesStatsOptions = {
  period: SalesPeriod;
  queryConfig?: QueryConfig<typeof getSalesStatsQueryOptions>;
};

export function useSalesStats({ period, queryConfig }: UseSalesStatsOptions) {
  const session = useSession();
  const manager = isManager(session.data?.user.role);

  return useQuery({
    ...getSalesStatsQueryOptions(
      manager ? salesRange(period) : { from: "", to: "" },
    ),
    ...queryConfig,
    enabled: manager,
  });
}
