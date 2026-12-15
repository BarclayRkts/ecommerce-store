import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import ShopHeader from "@/components/shop/Header/ShopHeader";
import ShopFooter from "@/components/shop/Footer/ShopFooter";
import { useCart } from "@/context/CartContext";

export interface ShopOutletContext {
  search: string;
}

const ShopLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { summary, error } = useCart();
  const [searchState, setSearchState] = useState({
    pathname: location.pathname,
    query: location.search,
    value: new URLSearchParams(location.search).get("search") ?? "",
  });
  const search = searchState.pathname === location.pathname && searchState.query === location.search
    ? searchState.value
    : new URLSearchParams(location.search).get("search") ?? "";

  const updateSearch = (value: string) => {
    setSearchState({ pathname: location.pathname, query: location.search, value });
  };

  return (
    <div className="shop-page">
      <ShopHeader
        search={search}
        onSearchChange={updateSearch}
        onSearchSubmit={(value) => {
          if (location.pathname !== "/shop") {
            navigate(`/shop?${new URLSearchParams({ search: value })}`);
          }
        }}
        cartQuantity={error ? null : summary?.qty ?? null}
      />
      <Outlet context={{ search } satisfies ShopOutletContext} />
      <ShopFooter />
    </div>
  );
};

export default ShopLayout;
