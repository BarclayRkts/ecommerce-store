import { createContext, useContext } from "react";
import type { CartSummary } from "@/types/Cart";

export interface CartContextValue {
  summary: CartSummary | null;
  loading: boolean;
  error: string | null;
  refreshCart: () => Promise<boolean>;
  updateCartItem: (productId: number, quantity: number) => Promise<boolean>;
}

export const CartContext = createContext<CartContextValue | null>(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider.");
  return context;
};
