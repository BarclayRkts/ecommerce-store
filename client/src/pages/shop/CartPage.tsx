import { Link } from "react-router-dom";
import CartItemList from "@/components/shop/Cart/CartItemList";
import CartSummary from "@/components/shop/Cart/CartSummary";
import EmptyCart from "@/components/shop/Cart/EmptyCart";
import { useCart } from "@/context/CartContext";

const CartPage = () => {
  const { summary, loading, error, refreshCart, updateCartItem } = useCart();
  const productCount = summary?.products.length ?? 0;
  const displayedQuantity = summary?.products.reduce((sum, product) => sum + product.quantity, 0) ?? 0;

  return (
    <main className="cart-page-main">
      <div className="cart-page-heading">
        <h1>Your Cart {summary && !error && <span>({productCount} {productCount === 1 ? "product" : "products"})</span>}</h1>
        <Link to="/shop">Continue Shopping</Link>
      </div>
      {loading ? (
        <p role="status">Loading your cart...</p>
      ) : error ? (
        <div role="alert" className="cart-error">
          <p>{error}</p>
          <button type="button" onClick={() => { void refreshCart(); }}>Try again</button>
        </div>
      ) : summary && (
        <>
          {summary.qty !== displayedQuantity && (
            <p role="alert" className="cart-notice">Some cart products could not be displayed, so totals are unavailable.</p>
          )}
          {summary.products.length > 0 ? (
            <>
              <CartItemList
                products={summary.products}
                disabled={loading}
                onQuantityChange={(productId, quantity) => { void updateCartItem(productId, quantity); }}
                onRemove={(productId) => { void updateCartItem(productId, 0); }}
              />
              {summary.qty === displayedQuantity && <CartSummary products={summary.products} />}
            </>
          ) : summary.qty === 0 ? <EmptyCart /> : null}
        </>
      )}
    </main>
  );
};

export default CartPage;