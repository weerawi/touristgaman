import useSWR from "swr";
import { fetcher } from "@/lib/utils";
import type { IVehicle, ApiResponse } from "@/types";

export function useFleet(category?: string, customerType?: string) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (customerType) params.set("customerType", customerType);

  const queryString = params.toString();
  const url = `/api/fleet${queryString ? `?${queryString}` : ""}`;

  const { data, error, isLoading, mutate } = useSWR<ApiResponse<IVehicle[]>>(
    url,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    vehicles: data?.data || [],
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}

export function useVehicle(id: string) {
  const { data, error, isLoading } = useSWR<ApiResponse<IVehicle>>(
    id ? `/api/fleet/${id}` : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  return {
    vehicle: data?.data,
    isLoading,
    isError: !!error,
  };
}
