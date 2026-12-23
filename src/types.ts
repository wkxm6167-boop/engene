export type Language = 'uz' | 'ru' | 'en';

export type BagCategory =
  | 'crescent'
  | 'hobo'
  | 'tote'
  | 'baguette'
  | 'bowling'
  | 'crossbody'
  | 'clutch';

export type BagColor =
  | 'espresso'
  | 'burgundy'
  | 'ivory'
  | 'taupe'
  | 'blush'
  | 'caramel'
  | 'black';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface Product {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number; // USD base price (we also format neatly)
  category: BagCategory;
  color: BagColor;
  image: string;
  stock: number;
  material: LocalizedText;
  dimensions: string;
  badge?: 'new' | 'bestseller' | 'limited' | null;
  rating: number;
  featured?: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export type OrderStatus = 'new' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  note?: string;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'error';
}
