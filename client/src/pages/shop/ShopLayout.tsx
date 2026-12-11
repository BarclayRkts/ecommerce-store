import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import ShopHeader from "@/components/shop/Header/ShopHeader";
import ShopFooter from "@/components/shop/Footer/ShopFooter";

export interface ShopOutletContext {
  search: string;
  setCartQuantity: (qty: number) => void;
}

interface ShopLayoutProps {
  cartQuantity: number;
  setCartQuantity: (qty: number) => void;
}

const ShopLayout = ({ cartQuantity, setCartQuantity }: ShopLayoutProps) => {
  const location = useLocation();
  const navigate = useNavigate();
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
        cartQuantity={cartQuantity}
      />
      <Outlet context={{ search, setCartQuantity } satisfies ShopOutletContext} />
      <ShopFooter />
    </div>
  );
};

export default ShopLayout;
