import useSWR from "swr";
import { fetcher } from "@/lib/utils";
import type { IGalleryItem, ApiResponse } from "@/types";

export function useGallery(destination?: string) {
  const params = new URLSearchParams();
  if (destination) params.set("destination", destination);

  const queryString = params.toString();
  const url = `/api/gallery${queryString ? `?${queryString}` : ""}`;

  const { data, error, isLoading, mutate } = useSWR<ApiResponse<IGalleryItem[]>>(
    url,
    fetcher,
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    items: data?.data || [],
    isLoading,
    isError: !!error,
    mutate,
  };
}
