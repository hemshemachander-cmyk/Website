export type Category = 'Men' | 'Women' | 'Accessories' | 'Upcycled';

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  popularity: number;
  category: Category;
  image: string;
  gallery: string[];
  description: string;
  story: string;
  condition: string;
  material: string;
  badge?: string;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  customer: {
    name: string;
    address: string;
    phone: string;
    payment: string;
  };
  date: string;
}
