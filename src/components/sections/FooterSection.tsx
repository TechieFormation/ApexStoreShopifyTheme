import React from 'react';
import { ShieldCheck, Globe, ArrowUp } from 'lucide-react';

interface FooterSectionProps {
  selectedCurrency: string;
}

export const FooterSection: React.FC<FooterSectionProps> = ({ selectedCurrency }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const paymentBadges = ['Shop Pay', 'Apple Pay', 'Google Pay', 'Visa', 'Mastercard', 'Amex', 'PayPal'];

  return (
    <footer className="bg-neutral-950 text-neutral-300 text-xs border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-white text-neutral-950 flex items-center justify-center font-black text-lg">
                A
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                Apex<span className="text-indigo-500">Store</span>
              </span>
            </div>
            <p className="text-xs text-neutral-400 max-w-sm leading-relaxed">
              Premium multi-purpose Shopify theme engineered for extreme loading speed, conversion rate optimization, and seamless Online Store 2.0 drag-and-drop customization.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Certified Shopify Theme Store & ThemeForest Exclusive</span>
            </div>
          </div>

          {/* Col 2: Shop */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Shop Collections</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#product-grid" className="hover:text-white transition-colors">Apparel & Heavyweight</a></li>
              <li><a href="#product-grid" className="hover:text-white transition-colors">Acoustics & Spatial Sound</a></li>
              <li><a href="#product-grid" className="hover:text-white transition-colors">Horology & Automatic Watches</a></li>
              <li><a href="#product-grid" className="hover:text-white transition-colors">Botanical Skincare Nectars</a></li>
              <li><a href="#flash-sale" className="text-rose-400 hover:text-rose-300 transition-colors">Flash Deals (27% Off)</a></li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Customer Care</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#faq" className="hover:text-white transition-colors">Track Your Order</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Shipping Rates & Times</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">30-Day Hassle-Free Returns</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Warranty Registration</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Live Concierge Chat</a></li>
            </ul>
          </div>

          {/* Col 4: Platform & Compliance */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Platform Standards</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="text-neutral-400">Online Store 2.0 Spec</span></li>
              <li><span className="text-neutral-400">Core Web Vitals 99+</span></li>
              <li><span className="text-neutral-400">WCAG 2.1 AA Contrast</span></li>
              <li><span className="text-neutral-400">Zero jQuery Dependencies</span></li>
              <li><span className="text-neutral-400">Shopify Markets Multi-Currency</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-neutral-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-[11px] text-neutral-400">
            <span>&copy; 2026 ApexStore Studio. Built for Shopify & ThemeForest.</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-neutral-400" />
              <span>International Storefront ({selectedCurrency})</span>
            </span>
          </div>

          {/* Payment Badges */}
          <div className="flex flex-wrap items-center gap-2">
            {paymentBadges.map((badge) => (
              <span
                key={badge}
                className="px-2 py-1 rounded bg-neutral-900 border border-neutral-800 text-[10px] font-semibold text-neutral-300"
              >
                {badge}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-colors border border-neutral-800"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
