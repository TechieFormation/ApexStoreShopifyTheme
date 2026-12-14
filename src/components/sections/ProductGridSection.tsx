import React, { useState } from 'react';
import { SlidersHorizontal, ArrowUpDown, Star, Eye, ShoppingBag, Check } from 'lucide-react';
import { Product, ProductVariant } from '../../types';
import { SafeImage } from '../common/SafeImage';

interface ProductGridSectionProps {
  products: Product[];
  settings?: Record<string, any>;
  onOpenQuickView: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  formatPrice: (amount: number) => string;
}

export const ProductGridSection: React.FC<ProductGridSectionProps> = ({
  products,
  settings,
  onOpenQuickView,
  onAddToCart,
  formatPrice,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(550);
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [addedMap, setAddedMap] = useState<{ [key: string]: boolean }>({});

  const categories = ['All', 'Apparel', 'Audio', 'Luxury', 'Skincare', 'Accessories'];

  const filteredProducts = products
    .filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (p.price > maxPrice) return false;
      if (onlyInStock && !p.variants.some((v) => v.inStock)) return false;
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured default
    });

  const handleAdd = (product: Product) => {
    onAddToCart(product, product.variants[0], 1);
    setAddedMap((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedMap((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
  };

  return (
    <section id="product-grid" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
            Shopify Storefront Facets & Search
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
            {settings?.heading || 'Complete Store Catalog'}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Shopify Online Store 2.0 filtering architecture with instant facet updates.
          </p>
        </div>

        {/* Facet Filters Bar */}
        <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-200 mb-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            {/* Category Chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-bold text-neutral-500 mr-2 flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Categories:</span>
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-neutral-950 text-white shadow-xs'
                      : 'bg-white text-neutral-700 border border-neutral-200 hover:bg-neutral-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sorting Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-neutral-500 flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort By:</span>
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products by"
                className="text-xs font-semibold px-3 py-1.5 bg-white border border-neutral-300 rounded-lg text-neutral-800 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                <option value="featured">Featured Picks</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {/* Secondary Controls (Price slider & In Stock toggle) */}
          <div className="pt-3 border-t border-neutral-200/80 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-neutral-700">
            <div className="flex items-center gap-3">
              <span>Max Price: <strong>{formatPrice(maxPrice)}</strong></span>
              <input
                type="range"
                min={50}
                max={550}
                step={25}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-36 accent-neutral-950 cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-4">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyInStock}
                  onChange={(e) => setOnlyInStock(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-3.5 h-3.5"
                />
                <span>In-Stock Only</span>
              </label>

              <span className="text-neutral-400 font-normal">
                Showing {filteredProducts.length} of {products.length} items
              </span>
            </div>
          </div>
        </div>

        {/* Product Cards */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-neutral-50 rounded-2xl border border-neutral-200">
            <p className="text-sm font-bold text-neutral-700">No items match your selected filters</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setMaxPrice(550);
                setOnlyInStock(false);
              }}
              className="mt-3 px-4 py-2 bg-neutral-950 text-white rounded-lg text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const isAdded = addedMap[product.id];
              return (
                <div
                  key={product.id}
                  className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div className="relative aspect-[4/5] bg-neutral-100 overflow-hidden">
                    <SafeImage
                      src={product.images[0]}
                      alt={product.title}
                      category={product.category}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {product.compareAtPrice && product.compareAtPrice > product.price && (
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md text-[11px] font-extrabold bg-rose-600 text-white shadow-xs">
                        SAVE {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
                      </span>
                    )}

                    <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                      <button
                        type="button"
                        onClick={() => onOpenQuickView(product)}
                        className="w-full py-2.5 bg-white/95 text-neutral-900 rounded-xl text-xs font-bold shadow-md flex items-center justify-center gap-1.5 hover:bg-white"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Quick View</span>
                      </button>
                    </div>
                  </div>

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
                        className="text-sm font-bold text-neutral-900 truncate mt-1 cursor-pointer hover:text-indigo-600"
                        title={product.title}
                      >
                        {product.title}
                      </h3>
                      <p className="text-xs text-neutral-500 line-clamp-2 mt-1">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-base font-black text-neutral-950">
                          {formatPrice(product.price)}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-xs text-neutral-400 line-through">
                            {formatPrice(product.compareAtPrice)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAdd(product)}
                        disabled={isAdded}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                          isAdded ? 'bg-emerald-600 text-white' : 'bg-neutral-900 hover:bg-neutral-800 text-white'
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
        )}
      </div>
    </section>
  );
};
