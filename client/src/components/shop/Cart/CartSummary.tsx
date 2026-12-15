import type { CartProduct } from "@/types/Cart";

const CartSummary = ({ products }: { products: CartProduct[] }) => {
  const subtotalCents = products.reduce((sum, product) => sum + Math.round(Number(product.price) * 100) * product.quantity, 0);
  const subtotal = `$${(subtotalCents / 100).toFixed(2)}`;

  return (
    <>
      <dl className="cart-summary">
        <div className="cart-summary-line"><dt>Subtotal</dt><dd>{subtotal}</dd></div>
        <div className="cart-summary-line"><dt>Shipping</dt><dd className="cart-summary-shipping">Calculated at checkout</dd></div>
        <div className="cart-summary-total"><dt>Total before shipping</dt><dd>{subtotal}</dd></div>
      </dl>
      <button className="cart-checkout-button" type="button" disabled title="Checkout is not available yet">
        Proceed to Checkout
      </button>
    </>
  );
};

export default CartSummary;
