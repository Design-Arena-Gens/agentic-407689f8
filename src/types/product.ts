export interface Category {
  _id: string;
  name: string;
  slug: string;
}

export interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discount?: number;
  stock: number;
  featured?: boolean;
  rating?: number;
  images: string[];
  category?: Category;
  createdAt?: string;
  updatedAt?: string;
}
