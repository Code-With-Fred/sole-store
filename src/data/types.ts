export type ProductCategory = 'sneakers' | 'running' | 'formal' | 'boots' | 'sandals';

export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  description: string;
  images: string[];
  sizes: number[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  stock: number;
};

export type CartItem = {
  productId: string;
  size: number;
  color: string;
  quantity: number;
};

export type SortOption = 'newest' | 'price-asc' | 'price-desc' | 'rating';

export type FilterState = {
  category: ProductCategory | '';
  sizes: number[];
  priceMin: number;
  priceMax: number;
  color: string;
  sort: SortOption;
};
