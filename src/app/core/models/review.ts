
export interface Review {
  id?: number;

  userId: number;
  bookId: number;

  userName?: string;

  rating: number;

  comment?: string;

  isApproved: boolean;

  createdAt?: string;
  updatedAt?: string;
}
