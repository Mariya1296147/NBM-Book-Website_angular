
export interface Wishlist {
  id?: number;

  userId: number;

  bookId: number;

  bookTitle?: string;
  author?: string;
  coverImage?: string;

  price?: number;

  createdAt?: string;
  updatedAt?: string;
}
