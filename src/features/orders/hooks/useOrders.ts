import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api, useAccessToken } from '@/core/api/client';
import { queryKeys } from '@/core/api/query-keys';

export interface OrderItemPayload {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CreateOrderItemPayload {
  id: string;
  quantity: number;
  name?: string;
  price?: number;
  image?: string;
}

export interface CreateOrderPayload {
  fullName: string;
  phone: string;
  postalCode?: string;
  address: string;
  paymentMethod: string;
  items: CreateOrderItemPayload[];
}

export interface OrderResponseData {
  id: string;
  date: string;
  status: string;
  totalPrice: number;
  paymentStatus: string;
  paymentMethod: string;
  receiptUrl?: string;
  rejectionReason?: string;
  items: OrderItemPayload[];
  shippingAddress?: {
    fullName: string;
    phone: string;
    postalCode: string;
    address: string;
  };
}

export interface TrackingStep {
  title: string;
  desc: string;
  completed: boolean;
}

export interface OrderTrackingData {
  orderId: string;
  status: string;
  paymentStatus?: string;
  paymentMethod?: string;
  date: string;
  totalPrice: number;
  receiptUrl?: string;
  rejectionReason?: string;
  items?: OrderItemPayload[];
  shippingAddress?: {
    fullName: string;
    phone: string;
    postalCode?: string;
    address: string;
  };
  steps: TrackingStep[];
}


export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateOrderPayload) =>
      api.post<OrderResponseData>('/api/v1/orders', payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-orders'] });
    },
  });
}

export function useSubmitPaymentReceipt() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ orderId, file }: { orderId: string; file: File }) => {
      const formData = new FormData();
      formData.append('file', file);
      return api.upload<OrderResponseData>(`/api/v1/orders/${orderId}/receipt`, formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user-orders'] });
      queryClient.invalidateQueries({ queryKey: ['track-order'] });
    },
  });
}

export function useUserOrders() {
  const token = useAccessToken();

  return useQuery({
    queryKey: queryKeys.orders.user,
    queryFn: () => api.get<OrderResponseData[]>('/api/v1/orders'),
    enabled: Boolean(token),
  });
}

export function useTrackOrder(orderId: string) {
  return useQuery({
    queryKey: ['track-order', orderId],
    queryFn: () => api.get<OrderTrackingData>(`/api/v1/orders/track/${orderId}`),
    enabled: Boolean(orderId && orderId.trim().length > 0),
    retry: false,
  });
}

