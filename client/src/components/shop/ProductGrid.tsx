import ProductCard, { type ShopProduct } from "./ProductCard";

const ProductGrid = ({ products }: { products: ShopProduct[] }) => {
  if (products.length === 0) {
    return (
      <p className="shop-product-grid-empty">
        No products match your filters.
      </p>
    );
  }

  return (
    <div className="shop-product-grid">
      {products.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
};

export default ProductGrid;