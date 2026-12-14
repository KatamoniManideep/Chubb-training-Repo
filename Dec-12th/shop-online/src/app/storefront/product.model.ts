export type StorePage = 'home' | 'products' | 'about' | 'contact' | 'cart';

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  badge?: string;
  icon: string;
  artwork: string;
}
