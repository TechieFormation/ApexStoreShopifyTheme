import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface AnnouncementBarProps {
  freeShippingThreshold: number;
  currentSubtotal: number;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({
  freeShippingThreshold,
  currentSubtotal,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const messages = [
    `⚡ FLASH SALE: Use code APEX15 for 15% OFF your first order`,
    currentSubtotal >= freeShippingThreshold
      ? `🎉 Congratulations! You have unlocked FREE Express Shipping!`
      : `🚚 Free Express Worldwide Shipping on orders over $${freeShippingThreshold}.00`,
    `✨ Shopify OS 2.0 Certified • Sub-second Core Web Vitals Guaranteed`,
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [messages.length]);

  return (
    <aside aria-label="Announcement Bar" className="bg-neutral-950 text-white text-xs py-2.5 px-4 border-b border-neutral-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden md:flex items-center gap-2 text-neutral-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Official Shopify Theme Store & ThemeForest Spec</span>
        </div>

        <div className="flex-1 flex items-center justify-center text-center font-medium">
          <div className="inline-flex items-center gap-2 animate-fade-in">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
            <span>{messages[currentIndex]}</span>
            <ArrowRight className="w-3 h-3 text-neutral-400 hidden sm:inline" />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-neutral-300">
          <span className="hover:text-white cursor-pointer transition-colors">Store Locator</span>
          <span className="text-neutral-600">•</span>
          <span className="hover:text-white cursor-pointer transition-colors">Help Center</span>
        </div>
      </div>
    </aside>
  );
};
