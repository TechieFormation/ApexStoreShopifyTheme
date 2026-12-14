import React, { useState, useEffect } from 'react';
import { X, Star, Check, Shield, Truck, RotateCcw, ShoppingBag, Plus, Image as ImageIcon } from 'lucide-react';
import { Product, ProductVariant } from '../types';
import { SafeImage } from './common/SafeImage';
import { ImageUploader } from './common/ImageUploader';

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  formatPrice: (amount: number) => string;
  onAddProductImage?: (productId: string, newImageUrl: string) => void;
  onToggleWishlist?: (product: Product) => void;
  isWishlisted?: boolean;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart,
  formatPrice,
  onAddProductImage,
  onToggleWishlist,
  isWishlisted,
}) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<{ [key: string]: string }>({});
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'shipping'>('desc');
  const [isAddingImage, setIsAddingImage] = useState(false);

  // Reset selections when product changes
  useEffect(() => {
    if (product) {
      setSelectedImageIndex(0);
      setQuantity(1);
      setAddedSuccess(false);

      const initialOpts: { [key: string]: string } = {};
      product.options.forEach((opt) => {
        initialOpts[opt.name] = opt.values[0];
      });
      setSelectedOptions(initialOpts);
    }
  }, [product]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  // Find matching variant
  const selectedVariant: ProductVariant =
    product.variants.find((v) => {
      return Object.entries(selectedOptions).every(([optName, optVal]) => {
        return v.options[optName] === optVal;
      });
    }) || product.variants[0];

  const handleAdd = () => {
    setIsAdding(true);
    setTimeout(() => {
      onAddToCart(product, selectedVariant, quantity);
      setIsAdding(false);
      setAddedSuccess(true);
      setTimeout(() => {
        setAddedSuccess(false);
        onClose();
      }, 800);
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="modal-product-title">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
        <div
          className="fixed inset-0 bg-neutral-950/70 backdrop-blur-xs transition-opacity"
          onClick={onClose}
        />

        <div className="relative inline-block w-full max-w-3xl p-6 overflow-hidden text-left align-middle transition-all transform bg-white shadow-2xl rounded-2xl sm:my-8 animate-fade-in border border-neutral-200">
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 text-neutral-400 hover:text-neutral-900 rounded-full hover:bg-neutral-100 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Gallery Column */}
            <div className="space-y-4">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-neutral-100 border border-neutral-200 relative group">
                <SafeImage
                  src={product.images[selectedImageIndex] || product.images[0]}
                  alt={product.title}
                  category={product.category}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {product.badges && product.badges.length > 0 && (
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                    {product.badges.map((b, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-bold rounded bg-neutral-950/90 text-white backdrop-blur">
                        {b}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnails & Add Image Control */}
              <div className="flex gap-2.5 overflow-x-auto pb-1 items-center">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedImageIndex(idx);
                      setIsAddingImage(false);
                    }}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-all ${
                      selectedImageIndex === idx
                        ? 'border-indigo-600 ring-2 ring-indigo-600/20'
                        : 'border-neutral-200 hover:border-neutral-400'
                    }`}
                  >
                    <SafeImage src={img} alt="" category={product.category} className="w-full h-full object-cover" />
                  </button>
                ))}

                {/* Add Image Button */}
                {onAddProductImage && (
                  <button
                    type="button"
                    onClick={() => setIsAddingImage(!isAddingImage)}
                    className="w-16 h-16 rounded-lg border-2 border-dashed border-neutral-300 hover:border-indigo-500 hover:bg-indigo-50/50 flex flex-col items-center justify-center text-neutral-500 hover:text-indigo-600 shrink-0 transition-all"
                    title="Add / Upload new product image"
                  >
                    <Plus className="w-4 h-4 mb-0.5" />
                    <span className="text-[10px] font-bold">Add Image</span>
                  </button>
                )}
              </div>

              {/* Inline Add Image Panel */}
              {isAddingImage && onAddProductImage && (
                <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-200 animate-fade-in">
                  <ImageUploader
                    label="Add Product Image / Photo"
                    onImageChange={(newUrl) => {
                      if (newUrl) {
                        onAddProductImage(product.id, newUrl);
                        setIsAddingImage(false);
                        setSelectedImageIndex(product.images.length);
                      }
                    }}
                    category={product.category}
                  />
                </div>
              )}
            </div>

            {/* Product Details Column */}
            <div className="space-y-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
                  {product.vendor} • {product.category}
                </p>
                <h2 id="modal-product-title" className="text-2xl font-extrabold text-neutral-950 tracking-tight">
                  {product.title}
                </h2>

                {/* Reviews */}
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) ? 'fill-amber-400' : 'text-neutral-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-neutral-900">{product.rating}</span>
                  <span className="text-xs text-neutral-500 font-medium">({product.reviewCount} reviews)</span>
                </div>
              </div>

              {/* Price Row */}
              <div className="flex items-baseline gap-3 pb-3 border-b border-neutral-100">
                <span className="text-2xl font-extrabold text-neutral-950">
                  {formatPrice(selectedVariant.price)}
                </span>
                {selectedVariant.compareAtPrice && selectedVariant.compareAtPrice > selectedVariant.price && (
                  <>
                    <span className="text-base text-neutral-400 line-through">
                      {formatPrice(selectedVariant.compareAtPrice)}
                    </span>
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-700">
                      Save {Math.round(((selectedVariant.compareAtPrice - selectedVariant.price) / selectedVariant.compareAtPrice) * 100)}%
                    </span>
                  </>
                )}
              </div>

              {/* Variant Selectors */}
              <div className="space-y-4">
                {product.options.map((option) => (
                  <div key={option.name}>
                    <div className="flex justify-between text-xs font-bold text-neutral-800 mb-2">
                      <span>{option.name}:</span>
                      <span className="text-neutral-500 font-normal">{selectedOptions[option.name]}</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {option.values.map((val) => {
                        const isSelected = selectedOptions[option.name] === val;
                        return (
                          <button
                            key={val}
                            type="button"
                            onClick={() => setSelectedOptions({ ...selectedOptions, [option.name]: val })}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                              isSelected
                                ? 'border-neutral-950 bg-neutral-950 text-white shadow-xs'
                                : 'border-neutral-200 bg-white text-neutral-800 hover:border-neutral-300'
                            }`}
                          >
                            {val}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              {/* Stock Indicator */}
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg border border-emerald-200/60">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>
                  In Stock • Ready to ship ({selectedVariant.inventoryQty} units available)
                </span>
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-3 pt-2">
                <div className="flex items-center border border-neutral-300 rounded-xl overflow-hidden bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2.5 text-neutral-600 hover:bg-neutral-100 text-sm font-bold"
                  >
                    -
                  </button>
                  <span className="w-10 text-center text-sm font-bold text-neutral-900">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2.5 text-neutral-600 hover:bg-neutral-100 text-sm font-bold"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  disabled={isAdding || addedSuccess}
                  className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-200 shadow-md ${
                    addedSuccess
                      ? 'bg-emerald-600 text-white'
                      : 'bg-neutral-950 hover:bg-neutral-800 text-white active:scale-95'
                  }`}
                >
                  {isAdding ? (
                    <span>Adding to Bag...</span>
                  ) : addedSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag!</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag • {formatPrice(selectedVariant.price * quantity)}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Informative Tabs */}
              <div className="pt-4 border-t border-neutral-200">
                <div className="flex border-b border-neutral-200 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setActiveTab('desc')}
                    className={`pb-2 mr-4 transition-colors border-b-2 ${
                      activeTab === 'desc' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    Description
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('specs')}
                    className={`pb-2 mr-4 transition-colors border-b-2 ${
                      activeTab === 'specs' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    Specifications
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('shipping')}
                    className={`pb-2 transition-colors border-b-2 ${
                      activeTab === 'shipping' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    Shipping & Guarantees
                  </button>
                </div>

                <div className="pt-3 text-xs text-neutral-600 leading-relaxed min-h-[60px]">
                  {activeTab === 'desc' && <p>{product.description}</p>}
                  {activeTab === 'specs' && (
                    <dl className="grid grid-cols-2 gap-2">
                      {Object.entries(product.specifications).map(([key, val]) => (
                        <div key={key}>
                          <dt className="font-semibold text-neutral-800">{key}:</dt>
                          <dd className="text-neutral-600">{val}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  {activeTab === 'shipping' && (
                    <div className="space-y-1.5 text-neutral-600">
                      <div className="flex items-center gap-2">
                        <Truck className="w-3.5 h-3.5 text-neutral-800" />
                        <span>Dispatched within 24 hours. Express 2-day delivery available.</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <RotateCcw className="w-3.5 h-3.5 text-neutral-800" />
                        <span>30-Day Hassle-Free returns with prepaid return labels.</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-3.5 h-3.5 text-neutral-800" />
                        <span>2-Year Comprehensive Manufacturer Warranty included.</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
