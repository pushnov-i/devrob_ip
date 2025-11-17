import { Product } from "@/types/products";

const API_URL = "https://fakestoreapi.com/products";

export class ApiError extends Error {
  constructor(
    message: string,
    public status?: number
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(API_URL, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new ApiError(
      `Failed to fetch products: ${response.statusText}`,
      response.status
    );
  }

  const data: Product[] = await response.json();
  return data;
}

export async function getProduct(id: string): Promise<Product> {
  const response = await fetch(`${API_URL}/${id}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new ApiError("Product not found", 404);
    }
    throw new ApiError(
      `Failed to fetch product: ${response.statusText}`,
      response.status
    );
  }

  const data: Product = await response.json();
  return data;
}