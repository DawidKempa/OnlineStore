export interface Product {
  id: number;
  name: string;
  price?: number;
  description?: string;
  categoryId?: number;
}

export interface Category {
  id: number;
  name: string;
}

export interface Order {
  id: number;
  productIds: number[];
  totalAmount: number;
}
