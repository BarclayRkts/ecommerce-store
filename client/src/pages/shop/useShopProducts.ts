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

const useShopProducts = (initialSearch = "") => {
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState("featured");
  const [visibleCount, setVisibleCount] = useState(PRODUCTS_PER_BATCH);
  const [result, setResult] = useState<ShopResult | null>(null);
  const [filters, setFilters] = useState<ShopFilterState>({
    categories: [],
    minPrice: 0,
    maxPrice: 100,
    inStockOnly: false,
  });

  const queryKey = JSON.stringify({ search, sort, filters });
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

  const updateSearch = (value: string) => {
    setSearch(value);
    setVisibleCount(PRODUCTS_PER_BATCH);
  };

  const updateFilters = (value: ShopFilterState) => {
    setFilters(value);
    setVisibleCount(PRODUCTS_PER_BATCH);
  };

  const updateSort = (value: string) => {
    setSort(value);
    setVisibleCount(PRODUCTS_PER_BATCH);
  };

  const showMore = () => setVisibleCount((count) => count + PRODUCTS_PER_BATCH);

  return {
    search,
    sort,
    filters,
    loading,
    error,
    products,
    visibleCount,
    updateSearch,
    updateFilters,
    updateSort,
    showMore,
  };
};

export default useShopProducts;
