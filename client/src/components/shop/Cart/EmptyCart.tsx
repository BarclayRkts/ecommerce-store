import { Link } from "react-router-dom";

const EmptyCart = () => (
  <div className="cart-empty">
    <p>Your cart is empty.</p>
    <Link to="/shop">Continue shopping</Link>
  </div>
);

export default EmptyCart;
