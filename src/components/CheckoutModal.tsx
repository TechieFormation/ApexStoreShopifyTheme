import React, { useState } from 'react';
import { X, ShieldCheck, Lock, CheckCircle2, ArrowLeft, CreditCard, ChevronRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';
import { SafeImage } from './common/SafeImage';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems?: CartItem[];
  cart?: CartItem[];
  subtotal?: number;
  formatPrice: (amount: number) => string;
  onOrderCompleted?: () => void;
  onOrderComplete?: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  cart,
  subtotal,
  formatPrice,
  onOrderCompleted,
  onOrderComplete,
}) => {
  const [step, setStep] = useState<'checkout' | 'success'>('checkout');
  const [isProcessing, setIsProcessing] = useState(false);
  const [email, setEmail] = useState('shopper@example.com');
  const [firstName, setFirstName] = useState('Alex');
  const [lastName, setLastName] = useState('Morgan');
  const [address, setAddress] = useState('742 Evergreen Terrace');
  const [city, setCity] = useState('San Francisco');
  const [postalCode, setPostalCode] = useState('94102');
  const [discountCode, setDiscountCode] = useState('APEX15');
  const [discountApplied, setDiscountApplied] = useState(true);

  if (!isOpen) return null;

  const items = cartItems ?? cart ?? [];

  const rawSubtotal = subtotal !== undefined
    ? subtotal
    : items.reduce((acc, item) => acc + item.variant.price * item.quantity, 0);
  const discountAmount = discountApplied ? rawSubtotal * 0.15 : 0;
  const shippingCost = rawSubtotal >= 100 ? 0 : 9.99;
  const estimatedTax = (rawSubtotal - discountAmount) * 0.0825;
  const finalTotal = rawSubtotal - discountAmount + shippingCost + estimatedTax;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
      try {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#4f46e5', '#10b981', '#f59e0b', '#ec4899'],
        });
      } catch {
        // confetti fallback
      }
    }, 1200);
  };

  const handleFinish = () => {
    onOrderCompleted?.();
    onOrderComplete?.();
    onClose();
    setStep('checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden relative animate-fade-in my-8">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200 bg-neutral-50/70">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-emerald-600" />
            <span className="text-sm font-bold text-neutral-900">ApexStore • Secure Shopify Checkout</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-900 rounded-lg hover:bg-neutral-200/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'success' ? (
          <div className="p-8 sm:p-12 text-center space-y-6 max-w-lg mx-auto">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600">Order Confirmed</span>
              <h2 className="text-2xl font-extrabold text-neutral-900 mt-1">Thank you for your purchase!</h2>
              <p className="text-sm text-neutral-500 mt-2">
                Order confirmation and tracking details have been sent to <strong>{email}</strong>.
              </p>
            </div>

            <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-neutral-500">Order Number:</span>
                <span className="font-bold text-neutral-900">#APX-{Math.floor(100000 + Math.random() * 900000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Estimated Delivery:</span>
                <span className="font-bold text-neutral-900">2-3 Business Days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Payment Status:</span>
                <span className="font-bold text-emerald-600">Paid via Shopify Payments</span>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-2 font-bold text-neutral-900">
                <span>Total Amount:</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFinish}
              className="w-full py-3 px-6 bg-neutral-950 text-white rounded-xl font-bold text-sm hover:bg-neutral-800 transition-colors"
            >
              Continue Browsing Store
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Checkout Form Column */}
            <form onSubmit={handlePay} className="lg:col-span-7 p-6 sm:p-8 space-y-6">
              {/* Express Checkout */}
              <div>
                <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider block mb-2">Express Checkout</span>
                <div className="grid grid-cols-3 gap-2">
                  <button type="button" className="py-2.5 bg-[#5a31f4] text-white rounded-lg font-bold text-xs hover:opacity-90 transition-opacity">
                    Shop Pay
                  </button>
                  <button type="button" className="py-2.5 bg-neutral-900 text-white rounded-lg font-bold text-xs hover:opacity-90 transition-opacity">
                    Apple Pay
                  </button>
                  <button type="button" className="py-2.5 bg-[#ffc439] text-[#003087] rounded-lg font-bold text-xs hover:opacity-90 transition-opacity">
                    PayPal
                  </button>
                </div>
                <div className="relative flex items-center justify-center my-4">
                  <div className="border-t border-neutral-200 w-full" />
                  <span className="bg-white px-3 text-[11px] text-neutral-400 font-semibold uppercase absolute">OR</span>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h3 className="text-sm font-bold text-neutral-900">Contact Information</h3>
                  <span className="text-xs text-indigo-600 font-semibold cursor-pointer">Log in</span>
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email or mobile phone number"
                  className="w-full text-xs px-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
              </div>

              {/* Shipping Address */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-neutral-900">Shipping Address</h3>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="w-full text-xs px-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="w-full text-xs px-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Address"
                  className="w-full text-xs px-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City"
                    className="w-full text-xs px-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="ZIP / Postal code"
                    className="w-full text-xs px-3 py-2.5 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Payment Section */}
              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-bold text-neutral-900 flex items-center justify-between">
                  <span>Payment Method</span>
                  <CreditCard className="w-4 h-4 text-neutral-400" />
                </h3>
                <div className="p-3.5 border border-neutral-300 rounded-xl bg-neutral-50/60 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-neutral-800">
                    <span>Credit / Debit Card (Shopify Payments)</span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Sandbox Active
                    </span>
                  </div>
                  <input
                    type="text"
                    readOnly
                    value="•••• •••• •••• 4242 (Test Card)"
                    className="w-full text-xs px-3 py-2 bg-white border border-neutral-200 rounded-lg text-neutral-700 font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-neutral-900"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Return to store</span>
                </button>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="py-3 px-6 bg-neutral-950 hover:bg-neutral-800 text-white rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg transition-all"
                >
                  {isProcessing ? 'Processing Payment...' : `Complete Order • ${formatPrice(finalTotal)}`}
                </button>
              </div>
            </form>

            {/* Right Order Summary Column */}
            <div className="lg:col-span-5 bg-neutral-50 p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-neutral-200 flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-neutral-900 pb-2 border-b border-neutral-200">
                  Order Summary ({items.length} items)
                </h3>

                <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="relative w-12 h-14 rounded-md bg-white border border-neutral-200 overflow-hidden shrink-0">
                        <SafeImage src={item.product.images[0]} alt="" category={item.product.category} className="w-full h-full object-cover" />
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-neutral-800 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-neutral-900 truncate">{item.product.title}</p>
                        <p className="text-[11px] text-neutral-500">{item.variant.title}</p>
                      </div>
                      <span className="text-xs font-bold text-neutral-900">
                        {formatPrice(item.variant.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Discount Code */}
                <div className="pt-3 border-t border-neutral-200 flex gap-2">
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    placeholder="Discount code"
                    className="flex-1 text-xs px-3 py-2 bg-white border border-neutral-300 rounded-lg uppercase font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setDiscountApplied(discountCode.trim().toUpperCase() === 'APEX15')}
                    className="px-3 py-2 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 rounded-lg text-xs font-bold"
                  >
                    Apply
                  </button>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2 pt-3 border-t border-neutral-200 text-xs">
                  <div className="flex justify-between text-neutral-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-neutral-900">{formatPrice(rawSubtotal)}</span>
                  </div>
                  {discountApplied && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Discount (APEX15 - 15%)</span>
                      <span>- {formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-neutral-600">
                    <span>Shipping</span>
                    <span>{shippingCost === 0 ? <strong className="text-emerald-600">FREE</strong> : formatPrice(shippingCost)}</span>
                  </div>
                  <div className="flex justify-between text-neutral-600">
                    <span>Estimated Taxes (8.25%)</span>
                    <span>{formatPrice(estimatedTax)}</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-neutral-950 pt-2 border-t border-neutral-200">
                    <span>Total Due</span>
                    <span>{formatPrice(finalTotal)}</span>
                  </div>
                </div>
              </div>

              <div className="pt-6 text-center text-[11px] text-neutral-500 flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Shopify Level 1 PCI-DSS compliant checkout</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
