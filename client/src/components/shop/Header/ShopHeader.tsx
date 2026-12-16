import { LogOut, Search, ShoppingCart, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "@/context/CartContext";
import { logout } from "@/services/auth/authApi";

interface ShopHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
  cartQuantity: number | null;
}

const ShopHeader = ({ search, onSearchChange, onSearchSubmit, cartQuantity }: ShopHeaderProps) => {
  const location = useLocation();
  const { refreshCart } = useCart();
  const [username, setUsername] = useState(() => localStorage.getItem("username"));
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  useEffect(() => {
    const syncUsername = (event: StorageEvent) => {
      if (event.key === "username" || event.key === null) {
        setUsername(localStorage.getItem("username"));
        void refreshCart();
      }
    };
    window.addEventListener("storage", syncUsername);
    return () => window.removeEventListener("storage", syncUsername);
  }, [refreshCart]);

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError("");
    try {
      if (!await logout()) throw new Error("Logout request failed.");
      localStorage.removeItem("username");
      setUsername(null);
      if (!await refreshCart()) {
        setLogoutError("You are logged out, but your cart could not be refreshed.");
      }
    } catch (error) {
      console.error("Error logging out:", error);
      setLogoutError("Unable to log out. Please try again.");
    } finally {
      setLoggingOut(false);
    }
  };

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
          {username ? (
            <button type="button" className="shop-header-action shop-header-logout" disabled={loggingOut} onClick={() => { void handleLogout(); }}>
              <LogOut aria-hidden="true" size={21} />
              <span>{loggingOut ? "Logging out..." : "Log out"}</span>
            </button>
          ) : (
            <Link to="/login" className="shop-header-action">
              <UserRound aria-hidden="true" size={21} />
              <span>Log in</span>
            </Link>
          )}
          <span aria-hidden="true" className="shop-header-divider" />
          <Link to="/cart" className="shop-header-action">
            <ShoppingCart aria-hidden="true" size={23} />
            <span>Cart ({cartQuantity ?? "?"})</span>
          </Link>
        </div>
      </div>
      {logoutError && <p role="alert" className="shop-header-error">{logoutError}</p>}
    </header>
  );
};

export default ShopHeader;