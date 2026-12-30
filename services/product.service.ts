import api from "@/app/api/axios";
import { normalizeApiError } from "@/lib/api-error";

import type {
  Product,
  ProductsResponse,
} from "@/types/product.types";

export const getProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get<ProductsResponse>(
      "/products"
    );

    return response.data.data;

  } catch (error: unknown) {
    throw normalizeApiError(error);
  }
};