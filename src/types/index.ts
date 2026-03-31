export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  sizes: string[];
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}
