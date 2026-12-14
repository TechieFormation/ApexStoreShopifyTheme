import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck, Gift, Truck, Tag } from 'lucide-react';
import { CartItem, Product } from '../types';
import { SafeImage } from './common/SafeImage';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems?: CartItem[];
  cart?: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: () => void;
  freeShippingThreshold: number;
  formatPrice: (amount: number) => string;
  crossSellProduct?: Product;
  onAddCrossSell?: (product: Product) => void;
  onAddUpsell?: (product: Product) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  freeShippingThreshold,
  formatPrice,
  crossSellProduct,
  onAddCrossSell,
  onAddUpsell,
}) => {
  const [includeGiftWrap, setIncludeGiftWrap] = useState(false);
  const [orderNote, setOrderNote] = useState('');
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  const items = cartItems ?? cart ?? [];
  const handleAddCrossSell = onAddCrossSell || onAddUpsell || (() => {});

  const rawSubtotal = items.reduce((acc, item) => acc + item.variant.price * item.quantity, 0);
  const giftWrapCost = includeGiftWrap ? 4.99 : 0;
  const discountMultiplier = discountApplied ? 0.85 : 1.0;
  const finalSubtotal = (rawSubtotal * discountMultiplier) + giftWrapCost;

  const freeShippingProgress = Math.min(100, Math.round((rawSubtotal / (freeShippingThreshold || 100)) * 100));
  const amountNeeded = Math.max(0, (freeShippingThreshold || 100) - rawSubtotal);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-neutral-950/60 backdrop-blur-xs transition-opacity animate-fade-in"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <aside aria-label="Shopping Cart Drawer" className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between transform transition-transform duration-300">
          {/* Drawer Header */}
          <div className="p-5 border-b border-neutral-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-neutral-900" />
                <h2 className="text-lg font-bold text-neutral-900">Your Shopping Bag</h2>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600">
                  {items.reduce((sum, item) => sum + item.quantity, 0)} items
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 text-neutral-400 hover:text-neutral-700 rounded-full hover:bg-neutral-100 transition-colors"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            <div className="mt-4 bg-neutral-50 p-3 rounded-xl border border-neutral-200/80">
              <div className="flex items-center justify-between text-xs font-semibold text-neutral-700 mb-1.5">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-indigo-600" />
                  <span>
                    {amountNeeded === 0 ? (
                      <span className="text-emerald-700 font-bold">🎉 You unlocked FREE Express Shipping!</span>
                    ) : (
                      <span>Add <strong className="text-neutral-950">{formatPrice(amountNeeded)}</strong> more for Free Shipping</span>
                    )}
                  </span>
                </div>
                <span className="text-neutral-500">{freeShippingProgress}%</span>
              </div>
              <div className="w-full h-2 bg-neutral-200 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    freeShippingProgress >= 100 ? 'bg-emerald-500' : 'bg-indigo-600'
                  }`}
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* Cart Items Scrollable Container */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-16 px-4 space-y-3">
                <div className="w-16 h-16 rounded-full bg-neutral-100 text-neutral-400 mx-auto flex items-center justify-center">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h3 className="text-base font-bold text-neutral-900">Your bag is currently empty</h3>
                <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                  Discover our best-selling collections and upgrade your routine with high-grade essentials.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 bg-neutral-900 text-white rounded-xl text-xs font-bold hover:bg-neutral-800 transition-colors"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="divide-y divide-neutral-100">
                {items.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 flex gap-4">
                    {/* Thumbnail */}
                    <div className="w-20 h-24 rounded-lg bg-neutral-100 overflow-hidden shrink-0 border border-neutral-200">
                      <SafeImage
                        src={item.product.images[0]}
                        alt={item.product.title}
                        category={item.product.category}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-neutral-900 line-clamp-1">
                            {item.product.title}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            className="text-neutral-400 hover:text-rose-500 transition-colors p-1"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Variant Chips */}
                        <div className="flex flex-wrap gap-2 mt-1 text-[11px] text-neutral-500 font-medium">
                          {item.variant.title !== 'Default Title' && (
                            <span className="px-2 py-0.5 rounded bg-neutral-100 border border-neutral-200">
                              {item.variant.title}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Pricing & Qty */}
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-neutral-300 rounded-lg overflow-hidden bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-neutral-600 hover:bg-neutral-100 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-neutral-900">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-neutral-600 hover:bg-neutral-100 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <span className="text-sm font-bold text-neutral-900">
                            {formatPrice(item.variant.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* 1-Click Upsell / Cross-Sell Card */}
            {crossSellProduct && items.length > 0 && (
              <div className="mt-4 p-3.5 rounded-xl border border-indigo-100 bg-indigo-50/50">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900 mb-2">
                  <Tag className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Frequently Bought Together (Special Offer)</span>
                </div>
                <div className="flex items-center gap-3">
                  <SafeImage
                    src={crossSellProduct.images[0]}
                    alt={crossSellProduct.title}
                    category={crossSellProduct.category}
                    className="w-12 h-12 rounded-lg object-cover shrink-0 border border-indigo-200"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-neutral-900 truncate">{crossSellProduct.title}</p>
                    <p className="text-xs font-bold text-indigo-700">{formatPrice(crossSellProduct.price)}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddCrossSell(crossSellProduct)}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-xs"
                  >
                    + Add
                  </button>
                </div>
              </div>
            )}

            {/* Gift Wrap & Note Add-ons */}
            {items.length > 0 && (
              <div className="space-y-3 pt-2">
                <label className="flex items-center gap-2.5 text-xs text-neutral-700 font-medium cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={includeGiftWrap}
                    onChange={(e) => setIncludeGiftWrap(e.target.checked)}
                    className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                  />
                  <Gift className="w-4 h-4 text-neutral-500" />
                  <span>Add Premium Gift Box & Handwritten Card (+{formatPrice(4.99)})</span>
                </label>

                {/* Promo Code input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    placeholder="Promo code (Try: APEX15)"
                    className="flex-1 text-xs px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600 uppercase font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (discountCode.trim().toUpperCase() === 'APEX15') {
                        setDiscountApplied(true);
                      }
                    }}
                    className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold rounded-lg transition-colors"
                  >
                    {discountApplied ? 'Applied ✓' : 'Apply'}
                  </button>
                </div>
                {discountApplied && (
                  <p className="text-[11px] text-emerald-600 font-semibold">
                    ✓ APEX15 coupon applied: 15% discount saved!
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Drawer Footer & Checkout Action */}
          {items.length > 0 && (
            <div className="p-5 border-t border-neutral-200 bg-neutral-50/70 space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-neutral-900">{formatPrice(rawSubtotal)}</span>
                </div>
                {discountApplied && (
                  <div className="flex justify-between text-emerald-600 font-medium">
                    <span>Discount (APEX15)</span>
                    <span>- {formatPrice(rawSubtotal * 0.15)}</span>
                  </div>
                )}
                {includeGiftWrap && (
                  <div className="flex justify-between text-neutral-600">
                    <span>Gift Packaging</span>
                    <span>{formatPrice(giftWrapCost)}</span>
                  </div>
                )}
                <div className="flex justify-between text-neutral-600">
                  <span>Estimated Shipping</span>
                  <span>{amountNeeded === 0 ? <strong className="text-emerald-600">FREE</strong> : 'Calculated at checkout'}</span>
                </div>
                <div className="pt-2 border-t border-neutral-200 flex justify-between text-base font-extrabold text-neutral-950">
                  <span>Estimated Total</span>
                  <span>{formatPrice(finalSubtotal)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                type="button"
                onClick={onProceedToCheckout}
                className="w-full py-3.5 px-4 bg-neutral-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-neutral-950/10 transition-all hover:scale-[1.01]"
              >
                <span>Proceed to Shopify Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Encrypted 256-Bit SSL Shopify Payments</span>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
