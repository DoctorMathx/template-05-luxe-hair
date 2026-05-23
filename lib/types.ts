export interface Money {
  amount: number;
  currency: "NGN";
}

export interface ProductVariant {
  id: string;
  length?: string;       // e.g. "14 inches", "18 inches"
  density?: string;      // e.g. "150%", "180%", "200%", "250%"
  laceType?: string;     // e.g. "4x4", "5x5", "6x5", "13x4", "13x6"
  color?: string;        // e.g. "Natural Black", "613 Blonde"
  price: Money;
  compareAtPrice?: Money;
  available: boolean;
  sku?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand?: string;
  description: string;
  shortDescription?: string;
  images: string[];
  variants: ProductVariant[];
  defaultVariantId: string;
  collections: string[];
  tags: string[];
  hairTexture?: string;   // Body Wave, Straight, Deep Wave, etc.
  hairLength?: string;    // Short, Mid, Long, Extra Long
  laceSize?: string;      // 4x4, 13x4, HD, etc.
  density?: string;
  hairOrigin?: string;    // Brazilian, Peruvian, Burmese
  isNew?: boolean;
  isBestSeller?: boolean;
  isOnSale?: boolean;
  rating?: number;
  reviewCount?: number;
  careInstructions?: string[];
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  heroImage: string;
  productIds: string[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  productName: string;
  variantLabel: string;
  price: Money;
  image: string;
  slug: string;
}

export interface WishlistItem {
  productId: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  content?: string;
}

export interface NavItem {
  label: string;
  href?: string;
  children?: NavItem[];
}
