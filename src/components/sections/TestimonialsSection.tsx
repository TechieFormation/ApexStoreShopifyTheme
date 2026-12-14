import React from 'react';
import { Star, CheckCircle2, Quote } from 'lucide-react';
import { SafeImage } from '../common/SafeImage';

interface TestimonialsSectionProps {
  settings?: Record<string, any>;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ settings }) => {
  const reviews = [
    {
      name: 'Marcus Vance',
      role: 'Verified Buyer • New York',
      rating: 5,
      title: 'Outstanding quality and fit',
      content: 'The 480GSM French Terry hoodie is genuinely on par with luxury designer houses charging $400+. Boxy cut, dense ribs, and the collar stays crisp after several cold washes.',
      product: 'Apex Heavyweight Hoodie',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    },
    {
      name: 'Elena Rostova',
      role: 'Verified Buyer • London',
      rating: 5,
      title: 'Flawless sound stage & spatial audio',
      content: 'I work in audio mixing and the Vertex headphones deliver astonishing low-end fidelity without muddying the vocals. Noise cancellation handled a 10-hour flight seamlessly.',
      product: 'Vertex Pro Spatial ANC',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    },
    {
      name: 'Julian Montgomery',
      role: 'Verified Buyer • Zurich',
      rating: 5,
      title: 'True horological craftsmanship',
      content: 'The finish on the 316L steel case and the sunburst dial reflects light gorgeously. The Swiss automatic movement is ticking at +2 seconds a day. Exceptional value.',
      product: 'Lumina Grand Chronograph',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    },
  ];

  const pressLogos = ['VOGUE', 'GQ', 'HYPEBEAST', 'WIRED', 'MONOCLE'];

  return (
    <section id="testimonials" className="py-16 bg-neutral-900 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center gap-1 text-amber-400 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-amber-400" />
            ))}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {settings?.heading || 'Loved by Over 45,000+ Verified Buyers'}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-400 mt-1">
            Real feedback from customers across the globe backed by Judge.me & Loox integration.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 flex flex-col justify-between space-y-4 hover:border-neutral-700 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-neutral-700" />
                </div>

                <h4 className="text-sm font-bold text-white leading-snug">"{rev.title}"</h4>
                <p className="text-xs text-neutral-300 leading-relaxed">{rev.content}</p>
              </div>

              <div className="pt-4 border-t border-neutral-800/80 flex items-center gap-3">
                <SafeImage src={rev.avatar} alt="" category="Avatar" className="w-10 h-10 rounded-full object-cover border border-neutral-700" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white truncate">{rev.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  </div>
                  <p className="text-[11px] text-neutral-400 truncate">{rev.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Press Bar */}
        <div className="pt-8 border-t border-neutral-800 text-center">
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-widest block mb-4">
            Featured In Top International Press
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-60">
            {pressLogos.map((brand) => (
              <span key={brand} className="text-sm sm:text-base font-black tracking-widest text-neutral-400">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
