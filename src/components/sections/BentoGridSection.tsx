import React from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { SafeImage } from '../common/SafeImage';

interface BentoGridSectionProps {
  settings?: Record<string, any>;
  onSelectCategory: (cat: string) => void;
}

export const BentoGridSection: React.FC<BentoGridSectionProps> = ({
  settings,
  onSelectCategory,
}) => {
  const heading = settings?.heading || 'Curated Category Architecture';
  const subheading = settings?.subheading || 'Engineered with sustainable sourcing, high-density textiles, and precision engineering.';

  return (
    <section id="bento-grid" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
              Shopify OS 2.0 Collection Blocks
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
              {heading}
            </h2>
            <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-xl">
              {subheading}
            </p>
          </div>

          <a
            href="#product-grid"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-neutral-900 hover:text-indigo-600 transition-colors"
          >
            <span>View All 6 Collections</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 auto-rows-[220px]">
          {/* Main Large Card (2 col, 2 row) */}
          <div
            onClick={() => onSelectCategory('Apparel')}
            className="md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden relative group cursor-pointer border border-neutral-200 shadow-sm"
          >
            <SafeImage
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80"
              alt="Apparel Drop"
              category="Apparel"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/30 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white">
              <span className="px-2.5 py-1 bg-white/20 backdrop-blur rounded-md text-[11px] font-bold w-fit mb-2">
                Heavyweight Collection
              </span>
              <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                Architectural Apparel & 480GSM Knits
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 mt-1.5 max-w-md">
                Custom-milled organic French terry engineered for boxy, comfortable everyday wear.
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-white pt-4 group-hover:text-indigo-300 transition-colors">
                <span>Explore Apparel</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </div>

          {/* Card 2: Audio */}
          <div
            onClick={() => onSelectCategory('Audio')}
            className="md:col-span-1 md:row-span-1 rounded-2xl overflow-hidden relative group cursor-pointer border border-neutral-200 shadow-sm"
          >
            <SafeImage
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80"
              alt="Acoustics"
              category="Audio"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/40 to-transparent p-5 flex flex-col justify-end text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">Hi-Res Studio</span>
              <h3 className="text-lg font-bold">Acoustics & Sound</h3>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-neutral-300">Spatial ANC Audio</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </div>

          {/* Card 3: Horology */}
          <div
            onClick={() => onSelectCategory('Luxury')}
            className="md:col-span-1 md:row-span-1 rounded-2xl overflow-hidden relative group cursor-pointer border border-neutral-200 shadow-sm"
          >
            <SafeImage
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
              alt="Horology"
              category="Luxury"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/40 to-transparent p-5 flex flex-col justify-end text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400">Swiss Calibre</span>
              <h3 className="text-lg font-bold">Luxury Horology</h3>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-neutral-300">Automatic Chronos</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </div>

          {/* Card 4: Skincare & Organics */}
          <div
            onClick={() => onSelectCategory('Skincare')}
            className="md:col-span-1 md:row-span-1 rounded-2xl overflow-hidden relative group cursor-pointer border border-neutral-200 shadow-sm"
          >
            <SafeImage
              src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=80"
              alt="Skincare"
              category="Skincare"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/40 to-transparent p-5 flex flex-col justify-end text-white">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Botanical Science</span>
              <h3 className="text-lg font-bold">Active Skincare</h3>
              <div className="flex items-center justify-between text-xs pt-1">
                <span className="text-neutral-300">Plant-Based Elixirs</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white" />
              </div>
            </div>
          </div>

          {/* Card 5: Sustainable Ethos & Packaging */}
          <div className="md:col-span-1 md:row-span-1 rounded-2xl bg-neutral-900 text-white p-5 flex flex-col justify-between border border-neutral-800 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-neutral-400 uppercase">Certified B-Corp</span>
            </div>
            <div>
              <h3 className="text-base font-bold">100% Carbon Neutral & Zero Plastic</h3>
              <p className="text-[11px] text-neutral-400 mt-1">Biodegradable FSC shipping materials across every order.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
