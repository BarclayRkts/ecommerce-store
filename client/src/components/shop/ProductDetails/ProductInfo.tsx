import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { ShopProductDetails } from "@/services/shopApi";
import type { ShopOutletContext } from "@/pages/shop/ShopLayout";
import addToCart from "@/services/cartApi";
import { getCookie } from "@/utils/helper";
import AddToCartButton from "./AddToCartButton";
import ProductPrice from "./ProductPrice";
import QuantitySelector from "./QuantitySelector";

interface ProductInfoProps {
  product: ShopProductDetails;
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const { setCartQuantity } = useOutletContext<ShopOutletContext>();
  const [quantity, setQuantity] = useState(1);
  const [cartMessage, setCartMessage] = useState("");

  const handleAddToCart = async () => {
    try {
      await addToCart(product.id, quantity, getCookie("csrftoken") ?? "").then(
        (response) => {
          if (!response.ok) {
            setCartMessage("Failed to add product to cart.");
            throw new Error("Failed to add product to cart.");
          }

          return response.json();
        },
      ).then((data) => {
        setCartQuantity(data.qty);
      });
      setCartMessage("Product added to cart.");
    } catch {
      setCartMessage("Failed to add product to cart.");
    }
  };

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
        //
        <AddToCartButton disabled={!product.inStock} onClick={() => { void handleAddToCart(); }} />
      </div>
      {cartMessage && <p role="status" className="shop-product-info-message">{cartMessage}</p>}
    </div>
  );
};

export default ProductInfo;
