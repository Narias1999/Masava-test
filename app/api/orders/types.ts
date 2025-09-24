import z from "zod";

export type Order = {
  id: string;
  customer: string;
  status: 'pending' | 'fulfilled' | 'cancelled' | string;
  total: number;
  createdAt: string; // ISO string
};

export type SortBy = 'total' | 'created_at';
export type SortOrder = 'asc' | 'desc';

export interface FilterSortOptions {
  sort_by?: SortBy;
  sort_order?: SortOrder;
  keywords?: string;
}

export const OrdersQuerySchema = z.object({
  sort_by:  z.enum(['total', 'created_at']).optional(),
  sort_order: z.enum(['asc', 'desc']).optional(),
  keywords: z.string().optional(),
}).strict();