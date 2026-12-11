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

export default addToCart;
