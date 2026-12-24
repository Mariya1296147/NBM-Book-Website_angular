
export interface Book {
  id?: number;

  title: string;
  author: string;
  isbn: string;

  description: string;

  price: number;
  discountPrice?: number;

  coverImage?: string;

  categoryId: number;
  categoryName?: string;

  publisher?: string;
  publicationDate?: string;

  language?: string;
  pageCount?: number;

  stockQuantity: number;

  isActive: boolean;

  createdAt?: string;
  updatedAt?: string;
}
