const API_BASE_URL = "http://localhost:8000";

const addToCart = async (productId: number, quantity: number, csrfToken: string) => {
  const response = await fetch(`${API_BASE_URL}/cart/add/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({
      productId,
      quantity,
      action: "post",
    }),
  });

  return response;
};

const getCartSummary = async (csrfToken: string) => {
  const response = await fetch(`${API_BASE_URL}/cart/summary/`, {
    method: "GET",
    credentials: "include",
    headers: {
      "X-CSRFToken": csrfToken,
    },
  });

  return response;
};

const updateCartItem = async (productId: number, quantity: number, csrfToken: string) => {
  const response = await fetch(`${API_BASE_URL}/cart/update/`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({ productId, quantity }),
  });

  return response;
};

export default { addToCart, getCartSummary, updateCartItem };
