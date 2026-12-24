
export interface CartItem {
  id?: number;

  cartId: number;
  bookId: number;

  bookTitle: string;
  author: string;
  coverImage?: string;

  price: number;
  quantity: number;

  subtotal: number;

  createdAt?: string;
  updatedAt?: string;
}
