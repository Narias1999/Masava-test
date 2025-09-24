import { Order, SortBy, SortOrder } from "@/app/api/orders/types";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

interface UseOrdersOptions {
  keywords?: string;
  sortBy?: SortBy;
  sortOrder?: SortOrder;
}

export const useOrders = (options?: UseOrdersOptions) => {
  const rawKeywords = options?.keywords ?? "";
  const [debouncedKeywords, setDebouncedKeywords] = useState(rawKeywords);

  useEffect(() => {
    const handle = setTimeout(() => setDebouncedKeywords(rawKeywords), 300);
    return () => clearTimeout(handle);
  }, [rawKeywords]);

  return useQuery<{ orders: Order[] }, Error>({
    queryKey: ['orders', debouncedKeywords || undefined, options?.sortBy, options?.sortOrder],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (debouncedKeywords) {
        params.append('keywords', debouncedKeywords);
      }
      if (options?.sortBy) {
        params.append('sort_by', options.sortBy);
      }
      if (options?.sortOrder) {
        params.append('sort_order', options.sortOrder);
      }
      const qs = params.toString();
      const res = await fetch(`/api/orders${qs ? `?${qs}` : ''}`);
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || 'Failed to fetch orders');
      }
      
      const data = await res.json();
      return { orders: data };
    },
  });
};
