import React, { useState, useMemo } from 'react';
import {
  Sliders,
  TrendingUp,
  Search,
  BookOpen,
  Plug,
  Smartphone,
  Tablet,
  Monitor,
  Sparkles,
  Award,
  Layers,
  Flame,
  Check,
  RotateCcw,
} from 'lucide-react';

// Types & Data
import { Product, ProductVariant, CartItem, ThemeSection, ThemeSettings, SectionType, ThirdPartyIntegration } from './types';
import {
  INITIAL_PRODUCTS,
  PRESET_SKINS,
  DEFAULT_THEME_SETTINGS,
  DEFAULT_SECTIONS,
  THIRD_PARTY_INTEGRATIONS,
} from './data/initialData';

// Modals & Navigation
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { CheckoutModal } from './components/CheckoutModal';
import { SearchModal } from './components/SearchModal';

// Theme Sections
import { HeroSection } from './components/sections/HeroSection';
import { TrustBadgesSection } from './components/sections/TrustBadgesSection';
import { BentoGridSection } from './components/sections/BentoGridSection';
import { FeaturedCollectionSection } from './components/sections/FeaturedCollectionSection';
import { ShoppableLookbookSection } from './components/sections/ShoppableLookbookSection';
import { FlashSaleSection } from './components/sections/FlashSaleSection';
import { ProductGridSection } from './components/sections/ProductGridSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { FaqSection } from './components/sections/FaqSection';
import { NewsletterSection } from './components/sections/NewsletterSection';
import { FooterSection } from './components/sections/FooterSection';

// Panels & Modals
import { ThemeCustomizerSidebar } from './components/customizer/ThemeCustomizerSidebar';
import { AddSectionModal } from './components/customizer/AddSectionModal';
import { SeoToolsPanel } from './components/seo/SeoToolsPanel';
import { AnalyticsDashboard } from './components/analytics/AnalyticsDashboard';
import { IntegrationsPanel } from './components/integrations/IntegrationsPanel';
import { DocumentationModal } from './components/docs/DocumentationModal';
import { ShopifyRequirementsAudit } from './components/audit/ShopifyRequirementsAudit';

export default function App() {
  // Theme & State Management
  const [activeSkinId, setActiveSkinId] = useState<string>('fashion');
  const [themeSettings, setThemeSettings] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [sections, setSections] = useState<ThemeSection[]>(DEFAULT_SECTIONS);
  const [integrations, setIntegrations] = useState<ThirdPartyIntegration[]>(THIRD_PARTY_INTEGRATIONS);

  // Products & Cart
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: INITIAL_PRODUCTS[0],
      variant: INITIAL_PRODUCTS[0].variants[0],
      quantity: 1,
    },
  ]);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-1', 'prod-3']);

  // Currency & Internationalization
  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');

  // Interactive Viewport Mode (Responsive testing)
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  // Heatmap Overlay (Analytics feature)
  const [heatmapActive, setHeatmapActive] = useState<boolean>(false);

  // Modals & Panels State
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState<boolean>(false);
  const [isAddSectionModalOpen, setIsAddSectionModalOpen] = useState<boolean>(false);
  const [isSeoOpen, setIsSeoOpen] = useState<boolean>(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState<boolean>(false);
  const [isIntegrationsOpen, setIsIntegrationsOpen] = useState<boolean>(false);
  const [isDocsOpen, setIsDocsOpen] = useState<boolean>(false);
  const [isAuditOpen, setIsAuditOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Currency Rates & Formatter
  const currencyRates: Record<string, { rate: number; symbol: string }> = {
    USD: { rate: 1.0, symbol: '$' },
    EUR: { rate: 0.92, symbol: '€' },
    GBP: { rate: 0.78, symbol: '£' },
    CAD: { rate: 1.36, symbol: 'CA$' },
    AUD: { rate: 1.52, symbol: 'AU$' },
    JPY: { rate: 154.0, symbol: '¥' },
  };

  const formatPrice = (amount: number): string => {
    const config = currencyRates[selectedCurrency] || currencyRates.USD;
    const converted = amount * config.rate;
    if (selectedCurrency === 'JPY') {
      return `${config.symbol}${Math.round(converted).toLocaleString()}`;
    }
    return `${config.symbol}${converted.toFixed(2)}`;
  };

  // Cart Calculations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.variant.price * item.quantity, 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  }, [cart]);

  // Cart actions
  const handleAddToCart = (product: Product, variant: ProductVariant, quantity: number = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.variant.id === variant.id
      );
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, variant, quantity }];
    });
    setIsCartOpen(true);
    showToast(`Added "${product.title}" to bag`);
  };

  const handleUpdateCartQuantity = (variantId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(variantId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.variant.id === variantId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (variantId: string) => {
    setCart((prev) => prev.filter((item) => item.variant.id !== variantId));
  };

  const handleToggleWishlist = (product: Product) => {
    setWishlistIds((prev) => {
      if (prev.includes(product.id)) {
        showToast(`Removed from wishlist`);
        return prev.filter((id) => id !== product.id);
      }
      showToast(`Saved to wishlist`);
      return [...prev, product.id];
    });
  };

  // Preset Skin Switcher
  const handleSelectSkin = (skinId: string) => {
    const skin = PRESET_SKINS[skinId as keyof typeof PRESET_SKINS];
    if (skin) {
      setActiveSkinId(skin.id);
      setThemeSettings((prev) => ({
        ...prev,
        primaryColor: skin.primaryColor,
        accentColor: skin.accentColor,
        fontFamily: skin.fontFamily,
      }));
      showToast(`Switched to "${skin.name}" preset`);
    }
  };

  // Add Section Handler
  const handleAddSection = (type: SectionType, name: string) => {
    const newSection: ThemeSection = {
      id: `${type}-${Date.now()}`,
      name,
      type,
      visible: true,
      settings: {
        heading: name,
        subheading: 'Modular section powered by Shopify Online Store 2.0 architecture.',
        primaryButtonText: 'Explore Now',
        badgeText: 'New Release',
      },
    };
    setSections((prev) => [...prev, newSection]);
    showToast(`Added "${name}" section to page`);
  };

  // Toggle third party integration
  const handleToggleIntegration = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  // Reset to default sections
  const handleResetDefaults = () => {
    setSections(DEFAULT_SECTIONS);
    setThemeSettings(DEFAULT_THEME_SETTINGS);
    showToast('Reset all sections & settings to default');
  };

  // Dynamic Font class
  const getFontFamilyClass = () => {
    if (themeSettings.fontFamily === 'Outfit') return 'font-[Outfit,sans-serif]';
    if (themeSettings.fontFamily === 'Playfair Display') return 'font-[Playfair_Display,serif]';
    return 'font-[Plus_Jakarta_Sans,sans-serif]';
  };

  // Device Frame styles
  const getDeviceFrameStyles = () => {
    if (previewDevice === 'mobile') return 'max-w-[420px] mx-auto shadow-2xl border-x border-neutral-300 my-4 rounded-3xl overflow-hidden';
    if (previewDevice === 'tablet') return 'max-w-[820px] mx-auto shadow-2xl border-x border-neutral-300 my-4 rounded-2xl overflow-hidden';
    return 'w-full';
  };

  const handleAddProductImage = (productId: string, newImageUrl: string) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const updated = {
            ...p,
            images: [...p.images, newImageUrl],
          };
          if (quickViewProduct?.id === productId) {
            setQuickViewProduct(updated);
          }
          return updated;
        }
        return p;
      })
    );
  };

  return (
    <div className={`min-h-screen bg-neutral-100 text-neutral-900 ${getFontFamilyClass()} antialiased selection:bg-indigo-600 selection:text-white`}>
      {/* ─────────────────────────────────────────────────────────────
          1. TOP MERCHANT TOOLBAR (ThemeForest & Shopify Studio Controls)
          ───────────────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-40 bg-neutral-950 text-white border-b border-neutral-800 px-3 sm:px-6 py-2.5 shadow-md">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Status */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-black text-sm flex items-center justify-center">
                A
              </span>
              <div>
                <span className="text-xs sm:text-sm font-bold tracking-tight">
                  Apex<span className="text-indigo-400">Store</span>
                </span>
                <span className="hidden sm:inline-block ml-2 px-2 py-0.2 rounded text-[10px] font-bold bg-neutral-800 text-emerald-400">
                  Shopify OS 2.0 Theme
                </span>
              </div>
            </div>

            {/* Presets Switcher */}
            <div className="hidden lg:flex items-center gap-1.5 ml-4 pl-4 border-l border-neutral-800 text-xs">
              <span className="text-neutral-400 text-[11px] font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Presets:</span>
              </span>
              {Object.values(PRESET_SKINS).map((skin) => (
                <button
                  key={skin.id}
                  type="button"
                  onClick={() => handleSelectSkin(skin.id)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                    activeSkinId === skin.id
                      ? 'bg-white text-neutral-950 shadow-xs'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-900'
                  }`}
                >
                  {skin.name}
                </button>
              ))}
            </div>
          </div>

          {/* Viewport Resizer & Merchant Actions */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Viewport Mode Switcher */}
            <div className="hidden md:flex items-center bg-neutral-900 p-0.5 rounded-lg border border-neutral-800">
              <button
                type="button"
                onClick={() => setPreviewDevice('desktop')}
                className={`p-1.5 rounded text-neutral-400 hover:text-white transition-colors ${
                  previewDevice === 'desktop' ? 'bg-neutral-800 text-white shadow-xs' : ''
                }`}
                title="Desktop View (100%)"
                aria-label="Desktop View"
              >
                <Monitor className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('tablet')}
                className={`p-1.5 rounded text-neutral-400 hover:text-white transition-colors ${
                  previewDevice === 'tablet' ? 'bg-neutral-800 text-white shadow-xs' : ''
                }`}
                title="Tablet View (820px)"
                aria-label="Tablet View"
              >
                <Tablet className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setPreviewDevice('mobile')}
                className={`p-1.5 rounded text-neutral-400 hover:text-white transition-colors ${
                  previewDevice === 'mobile' ? 'bg-neutral-800 text-white shadow-xs' : ''
                }`}
                title="Mobile View (390px)"
                aria-label="Mobile View"
              >
                <Smartphone className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Live Customizer Drawer Trigger */}
            <button
              type="button"
              onClick={() => setIsCustomizerOpen(true)}
              className="px-2.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 border border-neutral-800 transition-colors"
            >
              <Sliders className="w-3.5 h-3.5 text-indigo-400" />
              <span className="hidden sm:inline">Customize</span>
            </button>

            {/* SEO Suite */}
            <button
              type="button"
              onClick={() => setIsSeoOpen(true)}
              className="px-2.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 border border-neutral-800 transition-colors"
            >
              <Search className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden sm:inline">SEO Tools</span>
            </button>

            {/* Analytics Dashboard */}
            <button
              type="button"
              onClick={() => setIsAnalyticsOpen(true)}
              className="px-2.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 border border-neutral-800 transition-colors"
            >
              <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Analytics</span>
            </button>

            {/* Third-Party Integrations */}
            <button
              type="button"
              onClick={() => setIsIntegrationsOpen(true)}
              className="px-2.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 border border-neutral-800 transition-colors"
            >
              <Plug className="w-3.5 h-3.5 text-sky-400" />
              <span className="hidden sm:inline">Apps ({integrations.filter((i) => i.enabled).length})</span>
            </button>

            {/* Documentation & Setup Guide */}
            <button
              type="button"
              onClick={() => setIsDocsOpen(true)}
              className="px-2.5 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white text-xs font-semibold flex items-center gap-1.5 border border-neutral-800 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-rose-400" />
              <span className="hidden sm:inline">Docs</span>
            </button>

            {/* Shopify Store Guidelines Audit */}
            <button
              type="button"
              onClick={() => setIsAuditOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Shopify Store Audit</span>
            </button>
          </div>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          2. STOREFRONT VIEWPORT CONTAINER
          ───────────────────────────────────────────────────────────── */}
      <div className={getDeviceFrameStyles()}>
        <div className="bg-white min-h-screen relative">
          {/* Heatmap Simulation Overlay if enabled */}
          {heatmapActive && (
            <div className="fixed inset-0 pointer-events-none z-30 opacity-70">
              {/* Click Hotspot 1: Hero CTA */}
              <div className="absolute top-[280px] left-[20%] w-36 h-36 bg-rose-500/40 rounded-full blur-2xl animate-pulse" />
              {/* Click Hotspot 2: Featured collection add buttons */}
              <div className="absolute top-[920px] left-[45%] w-48 h-48 bg-amber-500/40 rounded-full blur-2xl" />
              {/* Click Hotspot 3: Flash sale */}
              <div className="absolute top-[1800px] left-[65%] w-40 h-40 bg-rose-600/50 rounded-full blur-2xl" />

              {/* Scroll Depth indicators */}
              <div className="fixed right-3 top-20 bg-neutral-900/90 text-white p-2.5 rounded-xl text-[10px] font-mono pointer-events-auto border border-neutral-700 shadow-xl space-y-1">
                <div className="font-bold text-rose-400 flex items-center gap-1">
                  <Flame className="w-3 h-3" />
                  <span>HEATMAP ACTIVE</span>
                </div>
                <div>25% Depth: 94% Visitors</div>
                <div>50% Depth: 78% Visitors</div>
                <div>75% Depth: 56% Visitors</div>
                <div>100% Depth: 42% Visitors</div>
                <button
                  type="button"
                  onClick={() => setHeatmapActive(false)}
                  className="mt-1 w-full py-1 bg-rose-600 hover:bg-rose-700 text-white rounded font-bold text-[9px]"
                >
                  Turn Off
                </button>
              </div>
            </div>
          )}

          {/* Announcement Bar */}
          <AnnouncementBar
            freeShippingThreshold={themeSettings.freeShippingThreshold}
            cartSubtotal={cartSubtotal}
            selectedCurrency={selectedCurrency}
            onSelectCurrency={setSelectedCurrency}
            formatPrice={formatPrice}
          />

          {/* Navbar */}
          <Navbar
            cartCount={cartCount}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenSearch={() => setIsSearchOpen(true)}
            isSticky={themeSettings.headerSticky}
          />

          {/* Dynamic OS 2.0 Sections Rendering Loop */}
          <main id="MainContent">
            {sections
              .filter((sec) => sec.visible)
              .map((sec) => {
                switch (sec.type) {
                  case 'hero':
                    return (
                      <HeroSection
                        key={sec.id}
                        settings={sec.settings}
                        featuredProduct={products[0]}
                        onOpenQuickView={setQuickViewProduct}
                        formatPrice={formatPrice}
                      />
                    );
                  case 'trust_badges':
                    return <TrustBadgesSection key={sec.id} settings={sec.settings} />;
                  case 'bento_grid':
                    return <BentoGridSection key={sec.id} settings={sec.settings} />;
                  case 'featured_collection':
                    return (
                      <FeaturedCollectionSection
                        key={sec.id}
                        products={products}
                        settings={sec.settings}
                        onOpenQuickView={setQuickViewProduct}
                        onAddToCart={handleAddToCart}
                        onToggleWishlist={handleToggleWishlist}
                        wishlistIds={wishlistIds}
                        formatPrice={formatPrice}
                      />
                    );
                  case 'shoppable_lookbook':
                    return (
                      <ShoppableLookbookSection
                        key={sec.id}
                        products={products}
                        settings={sec.settings}
                        onOpenQuickView={setQuickViewProduct}
                        onAddToCart={handleAddToCart}
                        formatPrice={formatPrice}
                      />
                    );
                  case 'flash_sale':
                    return (
                      <FlashSaleSection
                        key={sec.id}
                        dealProduct={products[1]}
                        settings={sec.settings}
                        onAddToCart={handleAddToCart}
                        formatPrice={formatPrice}
                      />
                    );
                  case 'product_grid':
                    return (
                      <ProductGridSection
                        key={sec.id}
                        products={products}
                        settings={sec.settings}
                        onOpenQuickView={setQuickViewProduct}
                        onAddToCart={handleAddToCart}
                        formatPrice={formatPrice}
                      />
                    );
                  case 'testimonials':
                    return <TestimonialsSection key={sec.id} settings={sec.settings} />;
                  case 'faq':
                    return <FaqSection key={sec.id} settings={sec.settings} />;
                  case 'newsletter':
                    return <NewsletterSection key={sec.id} settings={sec.settings} />;
                  default:
                    return null;
                }
              })}
          </main>

          {/* Footer */}
          <FooterSection selectedCurrency={selectedCurrency} />
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. INTERACTIVE SLIDE-OUTS & MODALS
          ───────────────────────────────────────────────────────────── */}
      {/* Slide-out Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        freeShippingThreshold={themeSettings.freeShippingThreshold}
        crossSellProduct={products[2] || products[0]}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        onAddCrossSell={(product) => handleAddToCart(product, product.variants[0], 1)}
        onAddUpsell={(product) => handleAddToCart(product, product.variants[0], 1)}
        formatPrice={formatPrice}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false}
        formatPrice={formatPrice}
        onAddProductImage={handleAddProductImage}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onOpenQuickView={setQuickViewProduct}
        formatPrice={formatPrice}
      />

      {/* Checkout Simulator Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        cart={cart}
        subtotal={cartSubtotal}
        formatPrice={formatPrice}
        onOrderCompleted={() => setCart([])}
        onOrderComplete={() => setCart([])}
      />

      {/* Live Customizer Sidebar */}
      <ThemeCustomizerSidebar
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        sections={sections}
        onUpdateSections={setSections}
        themeSettings={themeSettings}
        onUpdateThemeSettings={setThemeSettings}
        onOpenAddSectionModal={() => setIsAddSectionModalOpen(true)}
        onResetDefaults={handleResetDefaults}
        products={products}
        onUpdateProducts={setProducts}
      />

      {/* Add Section Picker Modal */}
      <AddSectionModal
        isOpen={isAddSectionModalOpen}
        onClose={() => setIsAddSectionModalOpen(false)}
        onAddSection={handleAddSection}
      />

      {/* Integrated SEO Tools Modal */}
      <SeoToolsPanel
        isOpen={isSeoOpen}
        onClose={() => setIsSeoOpen(false)}
      />

      {/* Deep Analytics Dashboard */}
      <AnalyticsDashboard
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        heatmapActive={heatmapActive}
        onToggleHeatmap={() => setHeatmapActive(!heatmapActive)}
        formatPrice={formatPrice}
      />

      {/* Third-Party Integrations Panel */}
      <IntegrationsPanel
        isOpen={isIntegrationsOpen}
        onClose={() => setIsIntegrationsOpen(false)}
        integrations={integrations}
        onToggleIntegration={handleToggleIntegration}
      />

      {/* Documentation & Setup Guide Modal */}
      <DocumentationModal
        isOpen={isDocsOpen}
        onClose={() => setIsDocsOpen(false)}
      />

      {/* Shopify Requirements Audit Modal */}
      <ShopifyRequirementsAudit
        isOpen={isAuditOpen}
        onClose={() => setIsAuditOpen(false)}
      />

      {/* Floating Toast Message */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-950 text-white px-4 py-3 rounded-2xl shadow-2xl border border-neutral-800 text-xs font-bold flex items-center gap-2 animate-fade-in">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
