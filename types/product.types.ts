export interface Product {
  id: string | number;
  name: string;
  description?: string;
  price: number;
  image?: string;
  category?: string;
}

export interface ProductsResponse {
  success?: boolean;
  message?: string;
  data: Product[];
}