import type { ShopProduct } from "@/components/shop/ProductCard";
import type { ShopFilterState } from "@/components/shop/ProductFilters";
import { getImageUrl } from "@/utils/helper";

const API_BASE_URL = "http://localhost:8000";

interface ShopApiProduct {
  id: number;
  name: string;
  description: string;
  category: string;
  price: string;
  inventory: number;
  status: string;
  image: string | null;
}

interface ProductPage {
  count: number;
  next: string | null;
  previous: string | null;
  results: ShopApiProduct[];
}

interface ShopQuery {
  search: string;
  sort: string;
  filters: ShopFilterState;
}

interface ShopProductDetails extends ShopProduct {
  description: string;
}

class ProductNotFoundError extends Error {
  constructor() {
    super("Product not found or unavailable.");
  }
}

const toShopProduct = (product: ShopApiProduct): ShopProduct => {
  const price = Number(product.price);
  if (!product.price.trim() || !Number.isFinite(price)) {
    throw new Error(`Invalid price for product ${product.id}`);
  }
  return {
    id: product.id,
    name: product.name,
    category: product.category,
    price,
    inStock: product.inventory > 0,
    image: getImageUrl(product.image),
  };
};

const getProducts = async ({ search, sort, filters }: ShopQuery): Promise<ShopProduct[]> => {
  const params = new URLSearchParams({
    page_size: "all",
    search,
    sort,
    min_price: String(filters.minPrice),
    in_stock: String(filters.inStockOnly),
  });
  if (filters.maxPrice < 100) params.set("max_price", String(filters.maxPrice));
  filters.categories.forEach((category) => params.append("category", category));

  const response = await fetch(`${API_BASE_URL}/products/shop/?${params}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch products (${response.status})`);
  }
  const data: ProductPage = await response.json();
  return data.results.map(toShopProduct);
};

const getProduct = async (id: string): Promise<ShopProductDetails> => {
  const response = await fetch(`${API_BASE_URL}/products/shop/${encodeURIComponent(id)}/`);
  if (response.status === 404) throw new ProductNotFoundError();
  if (!response.ok) throw new Error(`Failed to fetch product (${response.status})`);
  const product: ShopApiProduct = await response.json();
  return { ...toShopProduct(product), description: product.description };
};

export { getProduct, getProducts, ProductNotFoundError };
export type { ShopProductDetails };
