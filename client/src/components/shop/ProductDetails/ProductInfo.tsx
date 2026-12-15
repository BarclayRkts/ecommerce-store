import { useState } from "react";
import type { ShopProductDetails } from "@/services/shopApi";
import { useCart } from "@/context/CartContext";
import cartApi from "@/services/cartApi";
import { getCookie } from "@/utils/helper";
import AddToCartButton from "./AddToCartButton";
import CartNotification, { type CartNotificationData } from "./CartNotification";
import ProductPrice from "./ProductPrice";
import QuantitySelector from "./QuantitySelector";

interface ProductInfoProps {
  product: ShopProductDetails;
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  const { loading, refreshCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [cartNotice, setCartNotice] = useState<CartNotificationData | null>(null);

  const handleAddToCart = async () => {
    setCartNotice(null);
    try {
      const response = await cartApi.addToCart(product.id, quantity, getCookie("csrftoken") ?? "");
      if (!response.ok) throw new Error(`Add to cart failed (${response.status}).`);
      const refreshed = await refreshCart();
      setCartNotice({
        type: refreshed ? "success" : "warning",
        message: refreshed
          ? `Added ${quantity} ${product.name} to your cart.`
          : `Added ${quantity} ${product.name}, but the cart could not be refreshed.`,
      });
    } catch (error) {
      console.error("Error adding product to cart:", error);
      setCartNotice({ type: "error", message: `Unable to add ${product.name} to your cart.` });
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
        <AddToCartButton disabled={!product.inStock || loading} onClick={() => { void handleAddToCart(); }} />
      </div>
      <CartNotification notification={cartNotice} onDismiss={() => setCartNotice(null)} />
    </div>
  );
};

export default ProductInfo;
