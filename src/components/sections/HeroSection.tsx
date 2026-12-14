import React from 'react';
import { ArrowRight, Star, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import { Product } from '../../types';
import { SafeImage } from '../common/SafeImage';

interface HeroSectionProps {
  settings: Record<string, any>;
  onExploreProducts: () => void;
  onOpenQuickView: (product: Product) => void;
  featuredProduct: Product;
  formatPrice: (amount: number) => string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  settings,
  onExploreProducts,
  onOpenQuickView,
  featuredProduct,
  formatPrice,
}) => {
  const heading = settings.heading || 'Engineered for Performance. Tailored for Conversion.';
  const subheading = settings.subheading || 'Shopify Online Store 2.0 architecture featuring instant page loads, dynamic drag-and-drop sections, and integrated SEO rich results.';
  const primaryButtonText = settings.primaryButtonText || 'Shop New Arrivals';
  const secondaryButtonText = settings.secondaryButtonText || 'Explore Best-Sellers';
  const badgeText = settings.badgeText || 'Shopify OS 2.0 Verified • Core Web Vitals 99+';

  return (
    <section className="relative overflow-hidden bg-neutral-950 text-white pt-12 pb-16 lg:py-24 border-b border-neutral-800">
      {/* Subtle background ambient mesh */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text & CTA Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold backdrop-blur-md text-neutral-200">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>{badgeText}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
              {heading}
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 max-w-2xl font-normal leading-relaxed">
              {subheading}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#featured-collection"
                onClick={onExploreProducts}
                className="px-8 py-4 bg-white text-neutral-950 hover:bg-neutral-100 rounded-xl font-bold text-sm flex items-center gap-2 shadow-xl shadow-white/5 transition-all hover:scale-105 active:scale-95"
              >
                <span>{primaryButtonText}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#product-grid"
                className="px-8 py-4 bg-neutral-900/80 hover:bg-neutral-800 text-white border border-neutral-700 rounded-xl font-semibold text-sm transition-all"
              >
                {secondaryButtonText}
              </a>
            </div>

            {/* Social Proof Badges */}
            <div className="pt-6 border-t border-neutral-800/80 flex flex-wrap items-center gap-6 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white">4.98 / 5.0</span>
                <span>(3,800+ Verified Merchant Ratings)</span>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>ThemeForest Elite Author Verified</span>
              </div>
            </div>
          </div>

          {/* Right Product Spotlight Card with Floating Elements */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 shadow-2xl group">
              <div className="aspect-[4/5] relative overflow-hidden bg-neutral-800">
                <SafeImage
                  src={settings.image || (featuredProduct.images && featuredProduct.images[0])}
                  alt={featuredProduct.title}
                  category={featuredProduct.category || 'Apparel'}
                  loading="eager"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-black/20" />

                {/* Badges on image */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="px-3 py-1 bg-white/90 text-neutral-950 rounded-full text-xs font-bold shadow-md backdrop-blur">
                    Editor's Spotlight
                  </span>
                  <span className="px-3 py-1 bg-indigo-600 text-white rounded-full text-xs font-bold shadow-md">
                    Instant Quick-Shop
                  </span>
                </div>

                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl bg-neutral-900/95 border border-neutral-700 backdrop-blur-md text-white space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
                        {featuredProduct.vendor}
                      </p>
                      <h3 className="text-sm font-bold truncate max-w-[220px]">
                        {featuredProduct.title}
                      </h3>
                    </div>
                    <span className="text-base font-extrabold text-white">
                      {formatPrice(featuredProduct.price)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Ready to Ship Today</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenQuickView(featuredProduct)}
                      className="px-3 py-1.5 bg-white text-neutral-950 hover:bg-neutral-200 rounded-lg text-xs font-bold transition-all shadow-xs"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
