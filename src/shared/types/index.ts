export interface CartItem {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  quantity: number;
  image: string;
  stock_quantity?: number;
}

export interface Product {
  id: string;
  name: string;
  nameEn: string;
  price: number;
  oldPrice?: number;
  image: string;
  gallery?: string[];
  images?: string[];
  category: string;
  categoryEn: string;
  rating: number;
  isSpecial?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  isNewProduct?: boolean;
  createdAt?: string;
  created_at?: string;
  description?: string;
  descriptionEn?: string;
  specifications?: Record<string, string>;
  stock_quantity?: number;
}

export interface Address {
  id: string;
  title: string;
  fullName: string;
  phone: string;
  province: string;
  city: string;
  postalCode: string;
  addressLine: string;
  isDefault: boolean;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface Order {
  id: string;
  date: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  totalPrice: number;
  paymentStatus: "paid" | "unpaid" | "refunded";
  items: OrderItem[];
}

export interface User {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  createdAt?: string;
  role?: string;
}
