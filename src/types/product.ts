export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  details?: {
    size?: string;
    material?: string;
    color?: string;
    weight?: string;
  };
  stock: number;
  badge?: 'bestseller' | 'new' | 'promo';
  rating?: number;
  reviews?: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
  productCount: number;
}
