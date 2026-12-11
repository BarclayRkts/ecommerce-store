import type { Product } from "@/types/Product";

const API_BASE_URL = "http://localhost:8000";

interface ProductPage {
  count: number;
  next: string | null;
  previous: string | null;
  results: Product[];
}

const getProducts = async (page: number, pageSize: string): Promise<ProductPage> => {
  const params = new URLSearchParams({ page: String(page), page_size: pageSize });
  const response = await fetch(`${API_BASE_URL}/products/?${params}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch products (${response.status})`);
  }
  return response.json();
};

const getProduct = async (id: string): Promise<Product> => {
  const response = await fetch(`${API_BASE_URL}/products/${encodeURIComponent(id)}/`);
  if (!response.ok) {
    throw new Error(response.status === 404 ? "Product not found." : `Failed to fetch product (${response.status})`);
  }
  return response.json();
};

const createProduct = async (product: FormData) => {
  const response = await fetch(`${API_BASE_URL}/products/create/`, {
    method: "POST",
    body: product,
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Failed to create product (${response.status}): ${details}`);
  }
  return response.json();
};

const editProduct = async (id: number, product: FormData) => {
  const response = await fetch(`${API_BASE_URL}/products/${id}/`, {
    method: "PUT",
    body: product,
  });
  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Failed to edit product (${response.status}): ${details}`);
  }
  return response.json();
};

export { getProducts, getProduct, createProduct, editProduct };
export type { ProductPage };