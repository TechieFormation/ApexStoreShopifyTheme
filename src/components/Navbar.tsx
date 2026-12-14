import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, Menu, X, ChevronDown, Sparkles, SlidersHorizontal, Globe } from 'lucide-react';
import { PresetSkinId } from '../types';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  selectedCurrency: string;
  onCurrencyChange: (curr: string) => void;
  activeSkin: PresetSkinId;
  onSelectSkin: (skin: PresetSkinId) => void;
  onOpenCustomizer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenSearch,
  selectedCurrency,
  onCurrencyChange,
  activeSkin,
  onSelectSkin,
  onOpenCustomizer,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [currencyDropdownOpen, setCurrencyDropdownOpen] = useState(false);

  const currencies = [
    { code: 'USD', symbol: '$', label: 'USD ($)' },
    { code: 'EUR', symbol: '€', label: 'EUR (€)' },
    { code: 'GBP', symbol: '£', label: 'GBP (£)' },
    { code: 'CAD', symbol: '$', label: 'CAD ($)' },
    { code: 'JPY', symbol: '¥', label: 'JPY (¥)' },
    { code: 'AUD', symbol: '$', label: 'AUD ($)' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 text-neutral-700 hover:text-neutral-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 rounded-md"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-neutral-950 text-white flex items-center justify-center font-black text-xl tracking-tighter shadow-md group-hover:scale-105 transition-transform">
                A
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-neutral-950 font-sans">
                  Apex<span className="text-indigo-600">Store</span>
                </span>
                <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider -mt-1">
                  Shopify OS 2.0
                </span>
              </div>
            </a>

            {/* Skin Preset Badge Selector (Quick Preview) */}
            <div className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 bg-neutral-100 rounded-full text-xs text-neutral-700 font-medium">
              <span className="text-neutral-400">Preset:</span>
              {(['fashion', 'tech', 'luxury', 'wellness'] as PresetSkinId[]).map((skin) => (
                <button
                  key={skin}
                  type="button"
                  onClick={() => onSelectSkin(skin)}
                  className={`capitalize px-2 py-0.5 rounded-full transition-all text-xs font-semibold ${
                    activeSkin === skin
                      ? 'bg-neutral-900 text-white shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200'
                  }`}
                >
                  {skin}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-sm text-neutral-700">
            <a href="#featured-collection" className="hover:text-neutral-950 transition-colors">
              New Releases
            </a>

            {/* Mega Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setMegaMenuOpen(true)}
              onMouseLeave={() => setMegaMenuOpen(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1 hover:text-neutral-950 transition-colors py-2 focus:outline-none"
              >
                <span>Collections</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${megaMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Mega Menu Dropdown */}
              {megaMenuOpen && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[680px] bg-white rounded-2xl shadow-2xl border border-neutral-200 p-6 grid grid-cols-3 gap-6 animate-fade-in z-50">
                  <div>
                    <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">Shop Categories</h4>
                    <ul className="space-y-2 text-sm">
                      <li><a href="#product-grid" className="text-neutral-700 hover:text-indigo-600 font-medium block py-0.5">Apparel & Outerwear</a></li>
                      <li><a href="#product-grid" className="text-neutral-700 hover:text-indigo-600 font-medium block py-0.5">High-Fidelity Audio</a></li>
                      <li><a href="#product-grid" className="text-neutral-700 hover:text-indigo-600 font-medium block py-0.5">Horology & Watches</a></li>
                      <li><a href="#product-grid" className="text-neutral-700 hover:text-indigo-600 font-medium block py-0.5">Botanical Skincare</a></li>
                      <li><a href="#product-grid" className="text-neutral-700 hover:text-indigo-600 font-medium block py-0.5">Commuter Gear</a></li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">Curated Edits</h4>
                    <ul className="space-y-2 text-sm">
                      <li><a href="#flash-sale" className="text-rose-600 hover:text-rose-700 font-semibold block py-0.5">⚡ Flash Sale (27% Off)</a></li>
                      <li><a href="#shoppable-lookbook" className="text-neutral-700 hover:text-indigo-600 font-medium block py-0.5">Interactive Lookbook</a></li>
                      <li><a href="#bento-grid" className="text-neutral-700 hover:text-indigo-600 font-medium block py-0.5">Bento Highlights</a></li>
                      <li><a href="#testimonials" className="text-neutral-700 hover:text-indigo-600 font-medium block py-0.5">Verified UGC Reviews</a></li>
                    </ul>
                  </div>

                  <div className="bg-neutral-900 rounded-xl p-4 text-white flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-500 text-white uppercase tracking-wider">
                        Featured Drop
                      </span>
                      <h5 className="font-bold text-sm mt-2">Vertex Spatial Audio</h5>
                      <p className="text-xs text-neutral-400 mt-1">45h battery & Hi-Res lossless playback.</p>
                    </div>
                    <a
                      href="#featured-collection"
                      className="inline-flex items-center text-xs font-semibold text-indigo-300 hover:text-white pt-3"
                    >
                      Explore Audio &rarr;
                    </a>
                  </div>
                </div>
              )}
            </div>

            <a href="#shoppable-lookbook" className="hover:text-neutral-950 transition-colors">
              Lookbook
            </a>
            <a href="#flash-sale" className="text-rose-600 hover:text-rose-700 font-semibold flex items-center gap-1">
              <span>Sale</span>
              <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-ping" />
            </a>
            <a href="#faq" className="hover:text-neutral-950 transition-colors">
              FAQ
            </a>
          </nav>

          {/* Right Action Icons & Tools */}
          <div className="flex items-center gap-3">
            {/* Currency Selector */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setCurrencyDropdownOpen(!currencyDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors focus:outline-none"
              >
                <Globe className="w-3.5 h-3.5 text-neutral-500" />
                <span>{selectedCurrency}</span>
                <ChevronDown className="w-3 h-3 text-neutral-400" />
              </button>

              {currencyDropdownOpen && (
                <div className="absolute right-0 mt-1 w-32 bg-white rounded-xl shadow-xl border border-neutral-200 py-1.5 z-50">
                  {currencies.map((curr) => (
                    <button
                      key={curr.code}
                      type="button"
                      onClick={() => {
                        onCurrencyChange(curr.code);
                        setCurrencyDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs font-medium flex items-center justify-between hover:bg-neutral-50 transition-colors ${
                        selectedCurrency === curr.code ? 'text-indigo-600 font-bold bg-indigo-50/50' : 'text-neutral-700'
                      }`}
                    >
                      <span>{curr.label}</span>
                      <span className="text-neutral-400 text-[10px]">{curr.symbol}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="p-2 text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
              aria-label="Search catalog"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Wishlist badge */}
            <button
              type="button"
              className="relative p-2 text-neutral-700 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-colors hidden sm:flex focus:outline-none"
              aria-label="Wishlist"
              title="Saved items"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={onOpenCart}
              className="relative flex items-center gap-2 px-3 py-2 bg-neutral-900 text-white hover:bg-neutral-800 rounded-xl font-semibold text-sm transition-all duration-200 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-neutral-900 group"
              aria-label={`Cart with ${cartCount} items`}
            >
              <ShoppingBag className="w-4 h-4 text-white group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">Bag</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white/20 text-white text-xs font-bold min-w-[20px] text-center">
                {cartCount}
              </span>
            </button>

            {/* Live Theme Editor Trigger Button */}
            <button
              type="button"
              onClick={onOpenCustomizer}
              className="hidden lg:flex items-center gap-1.5 px-3 py-2 bg-indigo-50 border border-indigo-200 text-indigo-700 hover:bg-indigo-100 rounded-xl text-xs font-bold transition-all duration-150"
              title="Open Shopify OS 2.0 Live Customizer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
              <span>Customize</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 pt-3 pb-6 space-y-4 animate-fade-in">
          <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Presets</span>
            <div className="flex gap-1">
              {(['fashion', 'tech', 'luxury', 'wellness'] as PresetSkinId[]).map((skin) => (
                <button
                  key={skin}
                  type="button"
                  onClick={() => {
                    onSelectSkin(skin);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-xs px-2.5 py-1 rounded-full font-semibold capitalize ${
                    activeSkin === skin ? 'bg-neutral-900 text-white' : 'bg-neutral-100 text-neutral-700'
                  }`}
                >
                  {skin}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <a
              href="#featured-collection"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-neutral-800 hover:text-indigo-600"
            >
              New Releases
            </a>
            <a
              href="#product-grid"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-neutral-800 hover:text-indigo-600"
            >
              Full Catalog
            </a>
            <a
              href="#shoppable-lookbook"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-neutral-800 hover:text-indigo-600"
            >
              Shoppable Lookbook
            </a>
            <a
              href="#flash-sale"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-rose-600"
            >
              ⚡ Flash Deals
            </a>
            <a
              href="#testimonials"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-neutral-800 hover:text-indigo-600"
            >
              Customer Reviews
            </a>
            <a
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-base font-semibold text-neutral-800 hover:text-indigo-600"
            >
              Help & FAQ
            </a>
          </div>

          <div className="pt-2 border-t border-neutral-100 flex items-center justify-between">
            <span className="text-xs text-neutral-500 font-medium">Currency</span>
            <select
              value={selectedCurrency}
              onChange={(e) => onCurrencyChange(e.target.value)}
              aria-label="Select Currency"
              className="text-xs font-semibold bg-neutral-100 border border-neutral-200 rounded-lg px-2.5 py-1 text-neutral-800"
            >
              {currencies.map((curr) => (
                <option key={curr.code} value={curr.code}>{curr.label}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </header>
  );
};
