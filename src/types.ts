export type PresetSkinId = 'fashion' | 'tech' | 'luxury' | 'wellness';

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  sku: string;
  inStock: boolean;
  inventoryQty: number;
  options: { [key: string]: string };
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  vendor: string;
  category: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  tags: string[];
  badges?: string[];
  variants: ProductVariant[];
  options: {
    name: string;
    values: string[];
  }[];
  specifications: { [key: string]: string };
  isNew?: boolean;
  isBestSeller?: boolean;
  featured?: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  product: Product;
  variant: ProductVariant;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export type SectionType =
  | 'hero'
  | 'featured_collection'
  | 'bento_grid'
  | 'shoppable_lookbook'
  | 'flash_sale'
  | 'product_grid'
  | 'testimonials'
  | 'trust_badges'
  | 'faq'
  | 'newsletter';

export interface SectionBlock {
  id: string;
  type: string;
  settings: Record<string, any>;
}

export interface ThemeSection {
  id: string;
  type: SectionType;
  name: string;
  visible: boolean;
  settings: Record<string, any>;
  blocks?: SectionBlock[];
}

export interface ThemeSettings {
  primaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontFamily: 'Plus Jakarta Sans' | 'Outfit' | 'Playfair Display';
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'full';
  headerSticky: boolean;
  freeShippingThreshold: number;
  cartType: 'drawer' | 'page';
  badgeStyle: 'solid' | 'outline' | 'subtle';
  enableAnimations: boolean;
}

export interface HotspotPin {
  id: string;
  productId: string;
  x: number; // percentage
  y: number; // percentage
}

export interface ReviewItem {
  id: string;
  author: string;
  role?: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  verified: boolean;
  avatar: string;
  productHandle?: string;
}

export interface ThirdPartyIntegration {
  id: string;
  name: string;
  category: 'Reviews' | 'Marketing' | 'Subscription' | 'Support' | 'PageBuilder';
  description: string;
  enabled: boolean;
  logo: string;
  stats: string;
}

export interface SeoAuditCheck {
  id: string;
  title: string;
  description: string;
  status: 'passed' | 'warning' | 'failed';
  recommendation?: string;
  score: number;
}
