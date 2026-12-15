import type { CartProduct } from "@/types/Cart";
import CartItem from "./CartItem";

interface CartItemListProps {
  products: CartProduct[];
  disabled: boolean;
  onQuantityChange: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

const CartItemList = ({ products, disabled, onQuantityChange, onRemove }: CartItemListProps) => (
  <div className="cart-table-wrapper">
    <table className="cart-table">
      <thead>
        <tr>
          <th scope="col">Product</th>
          <th scope="col">Price</th>
          <th scope="col">Quantity</th>
          <th scope="col">Total</th>
          <th scope="col"><span className="cart-sr-only">Remove</span></th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <CartItem
            key={product.id}
            product={product}
            disabled={disabled}
            onQuantityChange={onQuantityChange}
            onRemove={onRemove}
          />
        ))}
      </tbody>
    </table>
  </div>
);

export default CartItemList;
