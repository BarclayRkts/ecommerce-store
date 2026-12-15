import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { CartContext } from "./CartContext";
import cartApi from "@/services/cartApi";
import type { CartSummary } from "@/types/Cart";
import { getCookie } from "@/utils/helper";

const isCartSummary = (value: unknown): value is CartSummary => {
  if (typeof value !== "object" || value === null || !("qty" in value) || !("products" in value)) {
    return false;
  }
  if (typeof value.qty !== "number" || !Number.isSafeInteger(value.qty) || value.qty < 0 || !Array.isArray(value.products)) {
    return false;
  }
  const products: unknown[] = value.products;
  let totalQuantity = 0;
  let totalCents = 0;
  for (const product of products) {
    if (typeof product !== "object" || product === null) return false;
    if (!("id" in product) || typeof product.id !== "number" || !Number.isSafeInteger(product.id) || product.id <= 0
      || !("name" in product) || typeof product.name !== "string"
      || !("price" in product) || typeof product.price !== "string"
      || !/^\d+(\.\d{1,2})?$/.test(product.price) || !Number.isFinite(Number(product.price))
      || !("image" in product) || (typeof product.image !== "string" && product.image !== null)
      || !("quantity" in product) || typeof product.quantity !== "number"
      || !Number.isSafeInteger(product.quantity) || product.quantity <= 0) return false;
    totalQuantity += product.quantity;
    totalCents += Math.round(Number(product.price) * 100) * product.quantity;
    if (!Number.isSafeInteger(totalQuantity) || !Number.isSafeInteger(totalCents)) return false;
  }
  return true;
};

const fetchCartSummary = async (): Promise<CartSummary> => {
  const response = await cartApi.getCartSummary(getCookie("csrftoken") ?? "");
  if (!response.ok) throw new Error(`Cart request failed (${response.status}).`);
  const data: unknown = await response.json();
  if (!isCartSummary(data)) throw new Error("Invalid cart response.");
  return data;
};

const CartProvider = ({ children }: { children: ReactNode }) => {
  const [summary, setSummary] = useState<CartSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestId = useRef(0);
  const initialRequest = useRef<Promise<CartSummary> | null>(null);

  const loadCart = useCallback((request: Promise<CartSummary>) => {
    const currentRequest = ++requestId.current;
    return request.then((data) => {
      if (currentRequest === requestId.current) {
        setSummary(data);
        setLoading(false);
      }
      return true;
    }, (error: unknown) => {
      console.error("Error loading cart:", error);
      if (currentRequest === requestId.current) {
        setError("Unable to load your cart. Please try again.");
        setLoading(false);
      }
      return false;
    });
  }, []);

  const refreshCart = useCallback(() => {
    setLoading(true);
    setError(null);
    return loadCart(fetchCartSummary());
  }, [loadCart]);

  const updateCartItem = useCallback(async (productId: number, quantity: number) => {
    setLoading(true);
    setError(null);
    try {
      const response = await cartApi.updateCartItem(productId, quantity, getCookie("csrftoken") ?? "");
      if (!response.ok) throw new Error(`Cart update failed (${response.status}).`);
      return await loadCart(fetchCartSummary());
    } catch (error) {
      console.error("Error updating cart:", error);
      setError("Unable to update your cart. Please try again.");
      setLoading(false);
      return false;
    }
  }, [loadCart]);

  useEffect(() => {
    const request = initialRequest.current ??= fetchCartSummary();
    void loadCart(request);
    return () => {
      requestId.current += 1;
    };
  }, [loadCart]);

  return (
    <CartContext.Provider value={{ summary, loading, error, refreshCart, updateCartItem }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;
