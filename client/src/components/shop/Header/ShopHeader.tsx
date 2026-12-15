import { Search, ShoppingCart, UserRound } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

interface ShopHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
  cartQuantity: number | null;
}

const ShopHeader = ({ search, onSearchChange, onSearchSubmit, cartQuantity }: ShopHeaderProps) => {
  const location = useLocation();

  return (
    <header className="shop-header">
      <div className="shop-header-content">
        <Link to="/" className="shop-header-brand">
          Moss &amp; Oak
        </Link>

        <Link
          to="/shop"
          aria-current={location.pathname === "/shop" ? "page" : undefined}
          className="shop-header-shop-link"
        >
          Shop
        </Link>

        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            onSearchSubmit?.(search);
          }}
          className="shop-header-search"
        >
          <Search aria-hidden="true" size={20} className="shop-header-search-icon" />
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search products..."
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="shop-header-search-input"
          />
        </form>

        <div className="shop-header-actions">
          <button type="button" disabled title="Account is not available yet" className="shop-header-action">
            <UserRound aria-hidden="true" size={21} />
            <span>Account</span>
          </button>
          <span aria-hidden="true" className="shop-header-divider" />
          <Link to="/cart" className="shop-header-action">
            <ShoppingCart aria-hidden="true" size={23} />
            <span>Cart ({cartQuantity ?? "?"})</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default ShopHeader;