import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ShieldCheck } from 'lucide-react';

interface FaqSectionProps {
  settings?: Record<string, any>;
}

export const FaqSection: React.FC<FaqSectionProps> = ({ settings }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How fast will my order ship, and what are the delivery timeframes?',
      a: 'All orders placed before 2:00 PM EST are fulfilled and dispatched the same business day from our automated fulfillment centers. Domestic express orders arrive within 2–3 business days, while international express shipments arrive in 4–6 business days with live doorstep tracking.',
    },
    {
      q: 'What is your 30-day return policy and exchange procedure?',
      a: 'We offer an unconditional 30-day trial window. If you are not completely satisfied with fit or feel, generate a prepaid return shipping label via our self-serve Returns Portal for an instant full refund or one-click exchange.',
    },
    {
      q: 'Are customs duties and international import taxes included at checkout?',
      a: 'Yes. Powered by Shopify Markets Global Engine, all import duties, VAT, and local customs charges are calculated and included in the checkout price—guaranteeing no surprise fees upon delivery.',
    },
    {
      q: 'How does ApexStore ensure high Core Web Vitals and SEO rankings?',
      a: 'ApexStore is developed strictly according to official Shopify Theme Store Guidelines. It eliminates jQuery, implements native loading="lazy" for all images, renders valid Schema.org Product/FAQ microdata, and scores 98+ on Google PageSpeed Insights.',
    },
    {
      q: 'Can this theme be customized using Shopify Online Store 2.0 drag-and-drop sections?',
      a: 'Yes! Every page layout is powered by native JSON templates (`index.json`, `product.json`, `collection.json`) allowing merchants to reorder, add, duplicate, or delete sections and blocks freely without writing a single line of code.',
    },
  ];

  return (
    <section id="faq" className="py-16 bg-white border-b border-neutral-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block mb-1">
            Verified Customer Support
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
            {settings?.heading || 'Frequently Asked Questions'}
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 mt-1">
            Complies with Google Schema.org FAQPage structured data for rich SERP answer cards.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-neutral-200 rounded-2xl overflow-hidden transition-colors duration-200 bg-neutral-50/40 hover:bg-neutral-50"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-bold text-neutral-900 flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-indigo-600 shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-indigo-600' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 animate-fade-in">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-8 p-4 rounded-xl bg-neutral-100/70 border border-neutral-200 text-center flex items-center justify-center gap-2 text-xs text-neutral-600">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Still have questions? Chat live with our 24/7 concierge team in the bottom corner.</span>
        </div>
      </div>
    </section>
  );
};
