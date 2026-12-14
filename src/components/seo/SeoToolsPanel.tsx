import React, { useState } from 'react';
import {
  X,
  Search,
  Globe,
  Smartphone,
  Monitor,
  CheckCircle2,
  AlertTriangle,
  Copy,
  Check,
  Zap,
  Code2,
  Sparkles,
} from 'lucide-react';

interface SeoToolsPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SeoToolsPanel: React.FC<SeoToolsPanelProps> = ({ isOpen, onClose }) => {
  const [devicePreview, setDevicePreview] = useState<'desktop' | 'mobile'>('desktop');
  const [pageTitle, setPageTitle] = useState('ApexStore | Premium Multi-Purpose Shopify OS 2.0 Theme');
  const [metaDesc, setMetaDesc] = useState(
    'Discover high-performance apparel, acoustic audio, and Swiss timepieces. Built with Shopify OS 2.0, sub-second loading speed, and free global shipping over $100.'
  );
  const [copiedSchema, setCopiedSchema] = useState(false);

  if (!isOpen) return null;

  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'ApexStore',
    url: 'https://apexstore-theme.myshopify.com',
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://apexstore-theme.myshopify.com/search?q={search_term_string}',
      'query-input': 'required name=search_term_string',
    },
    hasPart: [
      {
        '@type': 'Product',
        name: 'Apex Heavyweight 480GSM Boxy Hoodie',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2',
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          price: '98.00',
          availability: 'https://schema.org/InStock',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.9',
          reviewCount: '142',
        },
      },
    ],
  };

  const copySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonLdSchema, null, 2));
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2000);
  };

  const titleLength = pageTitle.length;
  const descLength = metaDesc.length;

  const getTitleStatus = () => {
    if (titleLength >= 35 && titleLength <= 60) return { text: 'Optimal Length', color: 'text-emerald-600 bg-emerald-50' };
    if (titleLength < 35) return { text: 'A bit short', color: 'text-amber-600 bg-amber-50' };
    return { text: 'May be truncated', color: 'text-rose-600 bg-rose-50' };
  };

  const getDescStatus = () => {
    if (descLength >= 120 && descLength <= 160) return { text: 'Optimal Length', color: 'text-emerald-600 bg-emerald-50' };
    if (descLength < 120) return { text: 'Short description', color: 'text-amber-600 bg-amber-50' };
    return { text: 'May be truncated (>160)', color: 'text-rose-600 bg-rose-50' };
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden animate-fade-in my-8 max-h-[90vh] flex flex-col justify-between">
        {/* Header */}
        <div className="p-5 border-b border-neutral-200 bg-neutral-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Search className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">Integrated Shopify SEO & Rich Results Suite</h3>
              <p className="text-xs text-neutral-400">Shopify Guidelines Compliance for Organic Rankings & SERP Click-Through</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Core Web Vitals Banner */}
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-600" />
                <h4 className="text-sm font-bold text-emerald-950">
                  Core Web Vitals & PageSpeed Architecture Score: 99 / 100
                </h4>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-600 text-white">
                Passing All Google Audits
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-white p-2.5 rounded-xl border border-emerald-100 shadow-xs">
                <span className="text-base font-black text-emerald-600">0.82s</span>
                <span className="block text-[10px] font-bold text-neutral-500 uppercase mt-0.5">LCP (Fast &lt;2.5s)</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-emerald-100 shadow-xs">
                <span className="text-base font-black text-emerald-600">0.01</span>
                <span className="block text-[10px] font-bold text-neutral-500 uppercase mt-0.5">CLS (Zero Shift)</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-emerald-100 shadow-xs">
                <span className="text-base font-black text-emerald-600">42ms</span>
                <span className="block text-[10px] font-bold text-neutral-500 uppercase mt-0.5">INP (Instant Resp.)</span>
              </div>
              <div className="bg-white p-2.5 rounded-xl border border-emerald-100 shadow-xs">
                <span className="text-base font-black text-emerald-600">1.1s</span>
                <span className="block text-[10px] font-bold text-neutral-500 uppercase mt-0.5">Speed Index</span>
              </div>
            </div>
          </div>

          {/* SERP Simulator */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-indigo-600" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                  Live Google SERP Snippet Preview
                </h4>
              </div>

              <div className="flex items-center gap-1 bg-neutral-100 p-1 rounded-lg">
                <button
                  type="button"
                  onClick={() => setDevicePreview('desktop')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
                    devicePreview === 'desktop' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDevicePreview('mobile')}
                  className={`px-2.5 py-1 rounded text-xs font-semibold flex items-center gap-1 transition-colors ${
                    devicePreview === 'mobile' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-500'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>
            </div>

            {/* Simulated Google Result Card */}
            <div className={`p-4 rounded-2xl border border-neutral-200 bg-white shadow-xs font-sans ${
              devicePreview === 'mobile' ? 'max-w-md mx-auto' : ''
            }`}>
              <div className="flex items-center gap-2 text-xs text-neutral-600 mb-1">
                <div className="w-4 h-4 rounded-full bg-neutral-900 text-white text-[9px] flex items-center justify-center font-bold">
                  A
                </div>
                <span className="font-medium text-neutral-800">ApexStore</span>
                <span className="text-neutral-400">https://apexstore.com &gt; collections</span>
              </div>

              <h5 className="text-base sm:text-lg text-[#1a0dab] hover:underline cursor-pointer font-medium leading-snug">
                {pageTitle}
              </h5>

              <p className="text-xs sm:text-sm text-[#4d5156] mt-1 leading-relaxed line-clamp-2">
                {metaDesc}
              </p>

              {/* Rich snippet badges */}
              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-neutral-100 text-[11px] text-neutral-600">
                <span className="text-amber-500 font-bold">★★★★★ 4.9 (142 reviews)</span>
                <span>•</span>
                <span>In Stock • Price Range: $64.00 – $495.00</span>
              </div>
            </div>
          </div>

          {/* Meta Tag Editor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label className="font-bold text-neutral-800">Page SEO Title Tag</label>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getTitleStatus().color}`}>
                  {titleLength}/60 chars ({getTitleStatus().text})
                </span>
              </div>
              <input
                type="text"
                value={pageTitle}
                onChange={(e) => setPageTitle(e.target.value)}
                className="w-full text-xs px-3 py-2.5 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label className="font-bold text-neutral-800">Meta Description</label>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${getDescStatus().color}`}>
                  {descLength}/160 chars ({getDescStatus().text})
                </span>
              </div>
              <textarea
                rows={2}
                value={metaDesc}
                onChange={(e) => setMetaDesc(e.target.value)}
                className="w-full text-xs px-3 py-2 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:outline-none"
              />
            </div>
          </div>

          {/* JSON-LD Schema Inspector */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-800 uppercase tracking-wider">
                <Code2 className="w-4 h-4 text-indigo-600" />
                <span>Generated Schema.org Structured Data (JSON-LD)</span>
              </div>
              <button
                type="button"
                onClick={copySchema}
                className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                {copiedSchema ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSchema ? 'Copied to Clipboard!' : 'Copy Script Tag'}</span>
              </button>
            </div>

            <pre className="p-3.5 bg-neutral-950 text-neutral-200 rounded-xl text-[11px] font-mono overflow-x-auto max-h-40 border border-neutral-800">
              {JSON.stringify(jsonLdSchema, null, 2)}
            </pre>
          </div>

          {/* SEO Health Checklist */}
          <div className="space-y-2 pt-2 border-t border-neutral-200">
            <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider">
              Automated Shopify Theme SEO Checklist
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 border border-neutral-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Unique &lt;title&gt; and &lt;meta description&gt;</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 border border-neutral-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Single Semantic &lt;h1&gt; Tag Per Layout</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 border border-neutral-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Auto-generated Canonical URLs & Robots Meta</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 border border-neutral-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>OpenGraph (og:image, og:title) and Twitter Cards</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 border border-neutral-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>All Images Render Explicit &lt;img alt&gt; Attributes</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-neutral-50 border border-neutral-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Schema.org Microdata for Product & FAQPage</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs">
          <span className="text-neutral-500">Shopify Online Store 2.0 SEO Standards Verified</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
