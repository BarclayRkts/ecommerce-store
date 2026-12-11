import { useState } from "react";
import type { ShopProductDetails } from "@/services/shopApi";
import AddToCartButton from "./AddToCartButton";
import ProductPrice from "./ProductPrice";
import QuantitySelector from "./QuantitySelector";

const ProductInfo = ({ product }: { product: ShopProductDetails }) => {
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  return (
    <div>
      <h1 className="shop-product-info-title">{product.name}</h1>
      <ProductPrice price={product.price} />
      <p className="shop-product-info-description">
        {product.description || "No description provided."}
      </p>
      <p className="shop-product-info-availability">
        <span className={`shop-product-info-stock-indicator ${product.inStock ? "shop-product-info-in-stock" : "shop-product-info-out-of-stock"} `} />
        {product.inStock ? "In stock" : "Out of stock"}
      </p>
      <div className="shop-product-info-purchase">
        <QuantitySelector quantity={quantity} onChange={setQuantity} />
        <AddToCartButton disabled={!product.inStock} onClick={() => setCartMessage("Cart is not connected yet.")} />
      </div>
      {cartMessage && <p role="status" className="shop-product-info-message">{cartMessage}</p>}
    </div>
  );
};

export default ProductInfo;
