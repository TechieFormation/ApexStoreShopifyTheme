import React, { useState } from 'react';
import { Star, ShoppingBag, Eye, Heart, Check } from 'lucide-react';
import { Product, ProductVariant } from '../../types';
import { SafeImage } from '../common/SafeImage';

interface FeaturedCollectionSectionProps {
  products: Product[];
  settings?: Record<string, any>;
  onOpenQuickView: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  formatPrice: (amount: number) => string;
}

export const FeaturedCollectionSection: React.FC<FeaturedCollectionSectionProps> = ({
  products,
  settings,
  onOpenQuickView,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  formatPrice,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'new' | 'bestsellers' | 'sale'>('all');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);
  const [addedItemMap, setAddedItemMap] = useState<{ [key: string]: boolean }>({});

  const heading = settings?.heading || 'Trending Releases';
  const subheading = settings?.subheading || 'Handcrafted essentials engineered for everyday durability and modern silhouettes.';

  const filteredProducts = products.filter((p) => {
    if (activeFilter === 'new') return p.isNew;
    if (activeFilter === 'bestsellers') return p.isBestSeller;
    if (activeFilter === 'sale') return p.compareAtPrice && p.compareAtPrice > p.price;
    return true;
  });

  const handleQuickAdd = (product: Product) => {
    const variant = product.variants[0];
    onAddToCart(product, variant, 1);
    setAddedItemMap((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedItemMap((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
  };

  return (
    <section id="featured-collection" className="py-16 bg-neutral-50/50 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
              Shopify OS 2.0 Dynamic Grid
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
              {heading}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-xl">
              {subheading}
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-1.5 mt-4 md:mt-0 p-1 bg-white border border-neutral-200 rounded-xl shadow-xs self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === 'all'
                  ? 'bg-neutral-950 text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              All Items ({products.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('bestsellers')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === 'bestsellers'
                  ? 'bg-neutral-950 text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              Best Sellers
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('new')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === 'new'
                  ? 'bg-neutral-950 text-white shadow-xs'
                  : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              New Drops
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('sale')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeFilter === 'sale'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-rose-600 hover:text-rose-700'
              }`}
            >
              On Sale
            </button>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isAdded = addedItemMap[product.id];
            const isHovered = hoveredCardId === product.id;
            const displayImage = isHovered && product.images[1] ? product.images[1] : product.images[0];

            return (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredCardId(product.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="group relative bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Container with Badges & Action Buttons */}
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                  <SafeImage
                    src={displayImage}
                    alt={product.title}
                    category={product.category}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
                    {product.compareAtPrice && product.compareAtPrice > product.price && (
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-rose-600 text-white shadow-xs">
                        SAVE {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
                      </span>
                    )}
                    {product.isBestSeller && (
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-neutral-900 text-white shadow-xs">
                        BESTSELLER
                      </span>
                    )}
                  </div>

                  {/* Wishlist Button */}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-xs text-neutral-600 hover:text-rose-500 shadow-xs transition-colors"
                    aria-label="Save to wishlist"
                  >
                    <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  {/* Quick View Button (Hover reveal) */}
                  <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 flex gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenQuickView(product)}
                      className="flex-1 py-2.5 bg-white/95 text-neutral-900 hover:bg-white rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Quick View</span>
                    </button>
                  </div>
                </div>

                {/* Details Container */}
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                        {product.vendor}
                      </span>
                      <div className="flex items-center gap-1 text-amber-500 text-[11px] font-semibold">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        <span>{product.rating}</span>
                      </div>
                    </div>

                    <h3
                      onClick={() => onOpenQuickView(product)}
                      className="text-sm font-bold text-neutral-900 truncate mt-1 cursor-pointer hover:text-indigo-600 transition-colors"
                      title={product.title}
                    >
                      {product.title}
                    </h3>
                  </div>

                  {/* Pricing and Quick Add Bar */}
                  <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-extrabold text-neutral-950">
                          {formatPrice(product.price)}
                        </span>
                        {product.compareAtPrice && product.compareAtPrice > product.price && (
                          <span className="text-xs text-neutral-400 line-through">
                            {formatPrice(product.compareAtPrice)}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product)}
                      disabled={isAdded}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                        isAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-neutral-900 hover:bg-neutral-800 text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
