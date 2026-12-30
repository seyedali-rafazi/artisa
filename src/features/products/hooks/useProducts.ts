import { useQuery } from '@tanstack/react-query';
import { api } from '@/core/api/client';
import type { Product } from "@/shared/types";

export interface ProductsQueryParams {
  search?: string;
  category?: string;
  isSpecial?: boolean;
  isBestSeller?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort_by?: string;
  sort_order?: string;
  page?: number;
  limit?: number;
}

export interface ProductsPaginatedResponse {
  items: Product[];
  total: number;
  page: number;
  limit: number;
  total_pages: number;
}

export function useProducts(
  params: ProductsQueryParams = {},
  options?: { initialData?: ProductsPaginatedResponse }
) {
  return useQuery({
    queryKey: ['products', params],
    queryFn: () => api.get<ProductsPaginatedResponse>('/api/v1/products', params),
    initialData: options?.initialData,
    staleTime: 30 * 1000, // 30s fresh so initial server data is not immediately refetched on mount
  });
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => api.get<Product>(`/api/v1/products/${id}`),
    enabled: Boolean(id),
    staleTime: 0,
    refetchOnMount: true,
  });
}

export interface ProductStockInfo {
  exists: boolean;
  stock_quantity: number;
  status: string;
  in_stock: boolean;
  name?: string;
  price?: number;
}

export type ProductStockMap = Record<string, ProductStockInfo>;

export function useProductsStockCheck(productIds: string[]) {
  const sortedIds = [...new Set(productIds.filter(Boolean))].sort();
  return useQuery({
    queryKey: ['products-stock-check', sortedIds],
    queryFn: () =>
      api.post<ProductStockMap>('/api/v1/products/stock-check', {
        product_ids: sortedIds,
      }),
    enabled: sortedIds.length > 0,
    staleTime: 0,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
  });
}
