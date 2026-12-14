import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight, Star, Tag } from 'lucide-react';
import { Product } from '../types';
import { SafeImage } from './common/SafeImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
  formatPrice: (amount: number) => string;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  formatPrice,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProducts = searchTerm.trim() === ''
    ? []
    : products.filter((p) => {
        const q = searchTerm.toLowerCase();
        return (
          p.title.toLowerCase().includes(q) ||
          p.vendor.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
        );
      });

  const popularQueries = ['Heavyweight Hoodie', 'Vertex Audio', 'Automatic Watch', 'Botanical Elixir', 'Cordura Pack'];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/60 backdrop-blur-xs flex items-start justify-center pt-20 px-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden animate-fade-in">
        {/* Search input bar */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-neutral-200">
          <Search className="w-5 h-5 text-neutral-400 shrink-0 mr-3" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search products, collections, or materials..."
            className="w-full text-sm sm:text-base font-medium text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm('')}
              className="p-1 text-neutral-400 hover:text-neutral-600 mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold px-2 py-1 rounded bg-neutral-100 text-neutral-600 hover:bg-neutral-200 transition-colors"
          >
            ESC
          </button>
        </div>

        {/* Results or Suggestions */}
        <div className="p-4 max-h-[60vh] overflow-y-auto">
          {searchTerm.trim() === '' ? (
            <div className="space-y-4 py-2">
              <div>
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-2">
                  Popular Searches
                </span>
                <div className="flex flex-wrap gap-2">
                  {popularQueries.map((query) => (
                    <button
                      key={query}
                      type="button"
                      onClick={() => setSearchTerm(query)}
                      className="px-3 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-semibold transition-colors flex items-center gap-1.5"
                    >
                      <Tag className="w-3 h-3 text-neutral-400" />
                      <span>{query}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-neutral-100">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-2">
                  Featured Recommendations
                </span>
                <div className="space-y-2">
                  {products.slice(0, 3).map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        onSelectProduct(p);
                        onClose();
                      }}
                      className="flex items-center gap-3 p-2 rounded-xl hover:bg-neutral-50 cursor-pointer transition-colors"
                    >
                      <SafeImage src={p.images[0]} alt="" category={p.category} className="w-10 h-10 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-neutral-900 truncate">{p.title}</p>
                        <p className="text-[11px] text-neutral-500">{p.vendor} • {formatPrice(p.price)}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-neutral-400" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="text-center py-12 text-neutral-500 space-y-2">
              <p className="text-sm font-semibold text-neutral-700">No results found for "{searchTerm}"</p>
              <p className="text-xs text-neutral-400">Try checking spelling or exploring popular categories</p>
            </div>
          ) : (
            <div className="space-y-2">
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider block mb-2">
                Found {filteredProducts.length} Results
              </span>
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onSelectProduct(p);
                    onClose();
                  }}
                  className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-neutral-100 cursor-pointer transition-all border border-transparent hover:border-neutral-200"
                >
                  <SafeImage src={p.images[0]} alt="" category={p.category} className="w-12 h-14 rounded-lg object-cover bg-neutral-100" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-neutral-900 truncate">{p.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-extrabold text-neutral-950">{formatPrice(p.price)}</span>
                      {p.compareAtPrice && (
                        <span className="text-[11px] text-neutral-400 line-through">
                          {formatPrice(p.compareAtPrice)}
                        </span>
                      )}
                      <div className="flex items-center text-amber-500 text-[10px] font-bold">
                        <Star className="w-3 h-3 fill-amber-500 mr-0.5" />
                        <span>{p.rating}</span>
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-indigo-600 shrink-0">View Product &rarr;</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
