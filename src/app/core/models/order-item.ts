
export interface OrderItem {
  id?: number;

  orderId: number;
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
