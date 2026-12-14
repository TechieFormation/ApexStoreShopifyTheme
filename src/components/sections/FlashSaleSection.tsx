import React, { useState, useEffect } from 'react';
import { Flame, Clock, ShoppingBag, Check, ShieldCheck, Zap } from 'lucide-react';
import { Product, ProductVariant } from '../../types';
import { SafeImage } from '../common/SafeImage';

interface FlashSaleSectionProps {
  dealProduct: Product;
  settings?: Record<string, any>;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  formatPrice: (amount: number) => string;
}

export const FlashSaleSection: React.FC<FlashSaleSectionProps> = ({
  dealProduct,
  settings,
  onAddToCart,
  formatPrice,
}) => {
  // Live countdown state
  const [timeLeft, setTimeLeft] = useState({
    hours: 11,
    minutes: 42,
    seconds: 19,
  });

  const [added, setAdded] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const claimedPercent = settings?.claimedPercentage || 74;

  const handleAdd = () => {
    onAddToCart(dealProduct, dealProduct.variants[0], 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section id="flash-sale" className="py-16 bg-gradient-to-b from-rose-50/70 to-white border-b border-rose-100/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-rose-200/80 shadow-xl relative overflow-hidden">
          {/* Accent corner banner */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-bl-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Product visual column */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-100 border border-neutral-200 shadow-md relative">
                <SafeImage
                  src={dealProduct.images[0]}
                  alt={dealProduct.title}
                  category={dealProduct.category}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-black px-3 py-1.5 rounded-lg shadow-md flex items-center gap-1.5 animate-pulse">
                  <Flame className="w-3.5 h-3.5 fill-white" />
                  <span>FLASH DEAL OF THE DAY</span>
                </div>
              </div>
            </div>

            {/* Content & Urgency timers */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold mb-3">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Limited Time Drop • Save {dealProduct.compareAtPrice ? Math.round(((dealProduct.compareAtPrice - dealProduct.price) / dealProduct.compareAtPrice) * 100) : 25}%</span>
                </div>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-neutral-950 tracking-tight">
                  {dealProduct.title}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 mt-2 leading-relaxed">
                  {dealProduct.description}
                </p>
              </div>

              {/* Countdown Clocks */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-neutral-700">
                  <Clock className="w-4 h-4 text-rose-600" />
                  <span>Promotion Expires In:</span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-16 sm:w-20 py-2 sm:py-3 bg-neutral-950 text-white rounded-xl text-center shadow-xs">
                    <span className="text-xl sm:text-2xl font-black font-mono">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </span>
                    <span className="block text-[10px] text-neutral-400 uppercase font-semibold">Hours</span>
                  </div>
                  <span className="text-xl font-bold text-neutral-400">:</span>
                  <div className="w-16 sm:w-20 py-2 sm:py-3 bg-neutral-950 text-white rounded-xl text-center shadow-xs">
                    <span className="text-xl sm:text-2xl font-black font-mono">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </span>
                    <span className="block text-[10px] text-neutral-400 uppercase font-semibold">Minutes</span>
                  </div>
                  <span className="text-xl font-bold text-neutral-400">:</span>
                  <div className="w-16 sm:w-20 py-2 sm:py-3 bg-neutral-950 text-white rounded-xl text-center shadow-xs">
                    <span className="text-xl sm:text-2xl font-black font-mono text-rose-400">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </span>
                    <span className="block text-[10px] text-neutral-400 uppercase font-semibold">Seconds</span>
                  </div>
                </div>
              </div>

              {/* Scarcity Progress Bar */}
              <div className="space-y-1.5 max-w-md">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-neutral-700">Inventory Allocation:</span>
                  <span className="text-rose-600 font-extrabold">{claimedPercent}% Claimed</span>
                </div>
                <div className="w-full h-2.5 bg-neutral-100 rounded-full overflow-hidden border border-neutral-200">
                  <div
                    className="h-full bg-gradient-to-r from-amber-500 to-rose-600 transition-all duration-500"
                    style={{ width: `${claimedPercent}%` }}
                  />
                </div>
                <p className="text-[11px] text-neutral-500">Only 14 units left at promotional discount.</p>
              </div>

              {/* Price & Instant Buy */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-neutral-950">
                    {formatPrice(dealProduct.price)}
                  </span>
                  {dealProduct.compareAtPrice && (
                    <span className="text-lg text-neutral-400 line-through">
                      {formatPrice(dealProduct.compareAtPrice)}
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={added}
                  className={`px-8 py-4 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all ${
                    added
                      ? 'bg-emerald-600 text-white'
                      : 'bg-rose-600 hover:bg-rose-700 text-white hover:scale-105 active:scale-95'
                  }`}
                >
                  {added ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Claimed & In Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Claim Deal Now</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-4 text-xs text-neutral-500 font-medium">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>30-Day Money-Back Guarantee</span>
                </div>
                <span>•</span>
                <span>Includes Free Express Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
