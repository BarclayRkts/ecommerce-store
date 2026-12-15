export interface CartProduct {
  id: number;
  name: string;
  price: string;
  image: string | null;
  quantity: number;
}

export interface CartSummary {
  qty: number;
  products: CartProduct[];
}
