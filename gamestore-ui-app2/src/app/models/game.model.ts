export interface Game {
  id: number;
  title: string;
  publisher: string;
  price: number;
  discount?: number;
  rating: number;
  ratingCount: number;
  imageUrl: string;
  genres: string[];
  platforms: string[];
  releaseDate: string;
  description: string;
  fileSize?: string;
}

export interface FilterOptions {
  priceRange: { min: number; max: number };
  publishers: string[];
  genres: string[];
  platforms: string[];
  releaseDate: string;
}

export interface SortOption {
  value: string;
  label: string;
}
export interface Comment {
  author: string;
  date: string;
  text: string;
  likes: number;
  liked: boolean;
}
