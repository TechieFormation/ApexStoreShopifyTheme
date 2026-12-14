import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight, ShieldCheck, Tag } from 'lucide-react';

interface NewsletterSectionProps {
  settings?: Record<string, any>;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ settings }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const heading = settings?.heading || 'Join the VIP Syndicate & Unlock 15% Off';
  const subheading = settings?.subheading || 'Subscribe for early access to limited capsule releases, archival sales, and private community events.';
  const discountCode = settings?.discountCode || 'APEX15';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  return (
    <section className="py-16 bg-neutral-950 text-white border-b border-neutral-800 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-6">
        <div className="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center mx-auto border border-white/15 backdrop-blur">
          <Mail className="w-6 h-6 text-indigo-400" />
        </div>

        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            {heading}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-2">
            {subheading}
          </p>
        </div>

        {subscribed ? (
          <div className="p-6 bg-white/10 border border-emerald-500/40 rounded-2xl max-w-md mx-auto space-y-2 animate-fade-in backdrop-blur-md">
            <div className="flex items-center justify-center gap-2 text-emerald-400 font-bold text-sm">
              <CheckCircle2 className="w-5 h-5" />
              <span>You're on the VIP list!</span>
            </div>
            <p className="text-xs text-neutral-300">
              Use your exclusive welcome discount code at checkout:
            </p>
            <div className="p-2.5 bg-neutral-900 border border-neutral-700 rounded-xl flex items-center justify-between font-mono font-bold text-emerald-400 text-sm">
              <span>{discountCode}</span>
              <span className="text-[10px] text-neutral-400 uppercase font-sans">15% Discount</span>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="w-full text-xs sm:text-sm px-4 py-3.5 bg-neutral-900/90 border border-neutral-700 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 bg-white text-neutral-950 hover:bg-neutral-100 font-bold text-xs sm:text-sm rounded-xl transition-all shadow-lg flex items-center justify-center gap-1.5 shrink-0 hover:scale-105"
            >
              <span>Claim 15% Off</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        <div className="flex items-center justify-center gap-4 text-[11px] text-neutral-500">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
            <span>Klaviyo Synced • GDPR Compliant</span>
          </div>
          <span>•</span>
          <span>Unsubscribe anytime in 1 click</span>
        </div>
      </div>
    </section>
  );
};
