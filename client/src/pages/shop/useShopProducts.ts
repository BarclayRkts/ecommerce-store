import { useEffect, useState } from "react";
import type { ShopProduct } from "@/components/shop/ProductCard";
import type { ShopFilterState } from "@/components/shop/ProductFilters";
import { getProducts } from "@/services/shopApi";

const PRODUCTS_PER_BATCH = 6;

interface ShopResult {
  queryKey: string;
  products: ShopProduct[];
  error: string | null;
}

const useShopProducts = (search: string) => {
  const [sort, setSort] = useState("featured");
  const [pagination, setPagination] = useState({ search, count: PRODUCTS_PER_BATCH });
  const [result, setResult] = useState<ShopResult | null>(null);
  const [filters, setFilters] = useState<ShopFilterState>({
    categories: [],
    minPrice: 0,
    maxPrice: 100,
    inStockOnly: false,
  });

  if (pagination.search !== search) {
    setPagination({ search, count: PRODUCTS_PER_BATCH });
  }

  const queryKey = JSON.stringify({ search, sort, filters });
  const visibleCount = pagination.search === search ? pagination.count : PRODUCTS_PER_BATCH;
  const loading = result?.queryKey !== queryKey;
  const error = loading ? null : result.error;
  const products = loading ? [] : result.products;

  useEffect(() => {
    let active = true;

    getProducts({ search, sort, filters })
      .then((products) => {
        if (active) setResult({ queryKey, products, error: null });
      })
      .catch((error: unknown) => {
        if (!active) return;
        console.error("Error fetching products:", error);
        setResult({ queryKey, products: [], error: "Unable to load products." });
      });

    return () => {
      active = false;
    };
  }, [search, sort, filters, queryKey]);

  const updateFilters = (value: ShopFilterState) => {
    setFilters(value);
    setPagination({ search, count: PRODUCTS_PER_BATCH });
  };

  const updateSort = (value: string) => {
    setSort(value);
    setPagination({ search, count: PRODUCTS_PER_BATCH });
  };

  const showMore = () => setPagination({ search, count: visibleCount + PRODUCTS_PER_BATCH });

  return {
    sort,
    filters,
    loading,
    error,
    products,
    visibleCount,
    updateFilters,
    updateSort,
    showMore,
  };
};

export default useShopProducts;
