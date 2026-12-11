import { useOutletContext } from "react-router-dom";
import ProductFilters from "@/components/shop/ProductFilters";
import ProductGrid from "@/components/shop/ProductGrid";
import SortDropdown from "@/components/shop/SortDropdown";
import useShopProducts from "./useShopProducts";
import type { ShopOutletContext } from "./ShopLayout";

const ShopPage = () => {
  const { search } = useOutletContext<ShopOutletContext>();
  const {
    sort, filters, loading, error, products, visibleCount,
    updateFilters, updateSort, showMore,
  } = useShopProducts(search);

  return (
    <main className="shop-page-main">
        <nav aria-label="Breadcrumb" className="shop-page-breadcrumb">
          Home <span className="shop-page-breadcrumb-separator">/</span> <span aria-current="page">Shop</span>
        </nav>

        <div className="shop-page-layout">
          <ProductFilters filters={filters} onChange={updateFilters} />
          <section aria-labelledby="shop-heading" className="shop-page-products">
            <div className="shop-page-heading-row">
              <div>
                <h1 id="shop-heading" className="shop-page-heading">Shop</h1>
                {!loading && !error && (
                  <p className="shop-page-product-count" aria-live="polite">
                    {products.length} {products.length === 1 ? "product" : "products"}
                  </p>
                )}
              </div>
              <SortDropdown value={sort} onChange={updateSort} />
            </div>
            {loading ? (
              <p role="status" className="shop-page-status">Loading products...</p>
            ) : error ? (
              <p role="alert" className="shop-page-error">{error}</p>
            ) : (
              <ProductGrid products={products.slice(0, visibleCount)} />
            )}
            {!loading && !error && products.length > visibleCount && (
              <div className="shop-page-pagination">
                <p className="shop-page-status" aria-live="polite">
                  Showing {visibleCount} of {products.length} products
                </p>
                <button
                  type="button"
                  onClick={showMore}
                  className="shop-page-show-more"
                >
                  Show more
                </button>
              </div>
            )}
          </section>
        </div>
    </main>
  );
};

export default ShopPage;