import React from 'react';
import { Truck, RotateCcw, ShieldCheck, Headphones } from 'lucide-react';

interface TrustBadgesSectionProps {
  settings?: Record<string, any>;
}

export const TrustBadgesSection: React.FC<TrustBadgesSectionProps> = () => {
  const pillars = [
    {
      icon: Truck,
      title: 'Express Worldwide Delivery',
      desc: 'Free 2-day delivery on all orders over $100.',
    },
    {
      icon: RotateCcw,
      title: '30-Day Risk-Free Returns',
      desc: 'Hassle-free exchanges with prepaid returns.',
    },
    {
      icon: ShieldCheck,
      title: 'Shopify Level 1 Security',
      desc: 'Encrypted 256-bit checkout with Shop Pay.',
    },
    {
      icon: Headphones,
      title: '24/7 Concierge Support',
      desc: 'Real human assistance via chat, email, and phone.',
    },
  ];

  return (
    <section className="py-8 bg-neutral-100/70 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            return (
              <div key={idx} className="flex items-start gap-3.5 p-3 rounded-xl bg-white border border-neutral-200 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-neutral-900 tracking-tight">{p.title}</h4>
                  <p className="text-[11px] text-neutral-500 mt-0.5 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
