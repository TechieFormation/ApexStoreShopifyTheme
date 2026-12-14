import React, { useState } from 'react';
import { ShoppingBag, Eye, X, Sparkles } from 'lucide-react';
import { Product, ProductVariant } from '../../types';
import { SafeImage } from '../common/SafeImage';

interface ShoppableLookbookSectionProps {
  products: Product[];
  settings?: Record<string, any>;
  onOpenQuickView: (product: Product) => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  formatPrice: (amount: number) => string;
}

export const ShoppableLookbookSection: React.FC<ShoppableLookbookSectionProps> = ({
  products,
  settings,
  onOpenQuickView,
  onAddToCart,
  formatPrice,
}) => {
  const [activePinId, setActivePinId] = useState<string | null>('pin-1');

  const heading = settings?.heading || 'Interactive Shoppable Lookbook';
  const subheading = settings?.subheading || 'Explore curated outfits and setups. Click any pulsing pin to inspect pieces and add them straight to your bag.';

  // Hotspots mapped to products
  const pins = [
    { id: 'pin-1', productId: 'prod-1', x: 42, y: 38, label: 'Apex 480GSM Boxy Hoodie' },
    { id: 'pin-2', productId: 'prod-5', x: 68, y: 55, label: 'ArkTech Cordura Pack' },
    { id: 'pin-3', productId: 'prod-6', x: 48, y: 18, label: 'Solaris Titanium Aviators' },
  ];

  const activePin = pins.find((p) => p.id === activePinId);
  const activeProduct = activePin ? products.find((prod) => prod.id === activePin.productId) : null;

  return (
    <section id="shoppable-lookbook" className="py-16 bg-neutral-950 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider block mb-1">
            Shopify OS 2.0 Shoppable Reel
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            {subheading}
          </p>
        </div>

        {/* Interactive Canvas */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-neutral-800 max-w-5xl mx-auto aspect-[16/9] sm:aspect-[21/9] min-h-[380px]">
          <SafeImage
            src={settings?.backgroundImage || settings?.image || "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80"}
            alt="Shoppable Editorial Lookbook"
            category="Banner"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-neutral-950/30" />

          {/* Hotspot Pins */}
          {pins.map((pin) => {
            const isSelected = activePinId === pin.id;
            return (
              <div
                key={pin.id}
                style={{ top: `${pin.y}%`, left: `${pin.x}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <button
                  type="button"
                  onClick={() => setActivePinId(isSelected ? null : pin.id)}
                  className="relative group focus:outline-none"
                  aria-label={`View ${pin.label}`}
                >
                  <span className="absolute -inset-2 rounded-full bg-white/40 animate-ping" />
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-lg transition-transform ${
                    isSelected ? 'bg-indigo-600 text-white scale-110 ring-4 ring-white/30' : 'bg-white text-neutral-900 hover:scale-110'
                  }`}>
                    +
                  </span>
                </button>
              </div>
            );
          })}

          {/* Floating Product Card for active pin */}
          {activeProduct && (
            <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:left-6 z-30 max-w-sm bg-white text-neutral-900 rounded-2xl p-4 shadow-2xl border border-neutral-200 animate-fade-in">
              <div className="flex items-start justify-between gap-3 mb-2">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Interactive Hotspot Pick</span>
                </span>
                <button
                  type="button"
                  onClick={() => setActivePinId(null)}
                  className="text-neutral-400 hover:text-neutral-800 p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-3 items-center">
                <SafeImage
                  src={activeProduct.images[0]}
                  alt={activeProduct.title}
                  category={activeProduct.category}
                  className="w-16 h-18 rounded-xl object-cover bg-neutral-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-neutral-900 truncate">
                    {activeProduct.title}
                  </h4>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-sm font-extrabold text-neutral-950">
                      {formatPrice(activeProduct.price)}
                    </span>
                    {activeProduct.compareAtPrice && (
                      <span className="text-xs text-neutral-400 line-through">
                        {formatPrice(activeProduct.compareAtPrice)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => onAddToCart(activeProduct, activeProduct.variants[0], 1)}
                      className="px-2.5 py-1.5 bg-neutral-950 hover:bg-neutral-800 text-white rounded-lg text-[11px] font-bold flex items-center gap-1 transition-colors"
                    >
                      <ShoppingBag className="w-3 h-3" />
                      <span>Add to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenQuickView(activeProduct)}
                      className="px-2.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 rounded-lg text-[11px] font-bold transition-colors"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
