import { ImageOff, Trash2 } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { CartProduct } from "@/types/Cart";
import { getImageUrl } from "@/utils/helper";

interface CartItemProps {
  product: CartProduct;
  disabled: boolean;
  onQuantityChange: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

const CartItem = ({ product, disabled, onQuantityChange, onRemove }: CartItemProps) => {
  const price = `$${Number(product.price).toFixed(2)}`;
  const total = `$${((Math.round(Number(product.price) * 100) * product.quantity) / 100).toFixed(2)}`;
  const image = getImageUrl(product.image);
  const [failedImage, setFailedImage] = useState<string | null>(null);

  return (
    <tr className="cart-item">
      <td className="cart-item-product">
        <div className="cart-item-product-content">
          {image && image !== failedImage ? (
            <img className="cart-item-image cart-item-image-photo" src={image} alt={product.name} onError={() => setFailedImage(image)} />
          ) : (
            <div className="cart-item-image" aria-label="Product image unavailable">
              <ImageOff aria-hidden="true" size={24} />
            </div>
          )}
          <Link className="cart-item-name" to={`/products/${product.id}`}>{product.name}</Link>
        </div>
      </td>
      <td className="cart-item-cell">{price}</td>
      <td className="cart-item-cell">
        <div className="cart-item-quantity" aria-label={`${product.quantity} ${product.quantity === 1 ? "item" : "items"}`}>
          <button
            type="button"
            disabled={disabled || product.quantity <= 1}
            aria-label={`Decrease ${product.name} quantity`}
            onClick={() => onQuantityChange(product.id, product.quantity - 1)}
          >−</button>
          <span aria-live="polite">{product.quantity}</span>
          <button
            type="button"
            disabled={disabled}
            aria-label={`Increase ${product.name} quantity`}
            onClick={() => onQuantityChange(product.id, product.quantity + 1)}
          >+</button>
        </div>
      </td>
      <td className="cart-item-cell">{total}</td>
      <td className="cart-item-remove-cell">
        <button
          type="button"
          disabled={disabled}
          aria-label={`Remove ${product.name}`}
          onClick={() => onRemove(product.id)}
        >
          <Trash2 aria-hidden="true" size={21} />
        </button>
      </td>
    </tr>
  );
};

export default CartItem;
