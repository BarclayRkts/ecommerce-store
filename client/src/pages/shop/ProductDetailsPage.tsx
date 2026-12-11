import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ShopHeader from "@/components/shop/Header/ShopHeader";
import ShopFooter from "@/components/shop/Footer/ShopFooter";
import ProductGallery from "@/components/shop/ProductDetails/ProductGallery";
import ProductInfo from "@/components/shop/ProductDetails/ProductInfo";
import ProductAccordion from "@/components/shop/ProductDetails/ProductAccordion";
import { getProduct, ProductNotFoundError, type ShopProductDetails } from "@/services/shopApi";

interface ProductResult {
  id: string;
  product: ShopProductDetails | null;
  error: string | null;
}

const ProductDetailsPage = () => {
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<ProductResult | null>(null);
  const loading = result?.id !== id;
  const product = loading ? null : result.product;
  const error = loading ? null : result.error;

  useEffect(() => {
    let active = true;
    getProduct(id)
      .then((product) => {
        if (active) setResult({ id, product, error: null });
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (!(error instanceof ProductNotFoundError)) console.error("Error fetching product:", error);
        setResult({
          id,
          product: null,
          error: error instanceof ProductNotFoundError ? error.message : "Unable to load product. Please try again.",
        });
      });
    return () => {
      active = false;
    };
  }, [id]);

  return (
    <div className="shop-details-page">
      <ShopHeader
        search={search}
        onSearchChange={setSearch}
        onSearchSubmit={(value) => navigate(`/shop?${new URLSearchParams({ search: value })}`)}
      />
      <main className="shop-details-main">
        <nav aria-label="Breadcrumb" className="shop-details-breadcrumb">
          Home <span className="shop-details-breadcrumb-separator">/</span>
          <Link to="/shop" className="shop-details-breadcrumb-link">Shop</Link>
          {product && <><span className="shop-details-breadcrumb-separator">/</span>{product.category}<span className="shop-details-breadcrumb-separator">/</span><span aria-current="page">{product.name}</span></>}
        </nav>
        {loading ? (
          <p role="status" className="shop-details-unavailable-message">Loading product...</p>
        ) : product ? (
          <>
            <div className="shop-details-layout">
              <ProductGallery key={`gallery-${product.id}`} image={product.image} name={product.name} />
              <ProductInfo key={`info-${product.id}`} product={product} />
            </div>
            <ProductAccordion description={product.description} />
            <p className="shop-details-preview-note">Cart and shipping information are not connected yet.</p>
          </>
        ) : (
          <div className="shop-details-unavailable" role="alert">
            <h1 className="shop-details-unavailable-title">{error}</h1>
            <Link to="/shop" className="shop-details-return-link">Return to shop</Link>
          </div>
        )}
      </main>
      <ShopFooter />
    </div>
  );
};

export default ProductDetailsPage;