export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  stock: number;
  status: "active" | "draft";
  image: string | null;
  SKU: string;
}