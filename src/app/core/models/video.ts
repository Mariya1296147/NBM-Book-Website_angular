
export interface Video {
  id?: number;

  title: string;
  description?: string;

  youtubeUrl: string;
  youtubeVideoId: string;
  thumbnailUrl?: string;

  categoryId?: number;
  bookId?: number;

  duration?: string;

  isActive: boolean;

  createdAt?: string;
  updatedAt?: string;
}
