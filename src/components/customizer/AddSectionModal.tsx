import React from 'react';
import { X, Plus, LayoutTemplate, Grid, Sparkles, Flame, MessageSquare, HelpCircle, Mail, ShieldCheck, Image as ImageIcon } from 'lucide-react';
import { SectionType } from '../../types';

interface AddSectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddSection: (type: SectionType, name: string) => void;
}

export const AddSectionModal: React.FC<AddSectionModalProps> = ({
  isOpen,
  onClose,
  onAddSection,
}) => {
  if (!isOpen) return null;

  const sectionTemplates: { type: SectionType; name: string; desc: string; icon: any }[] = [
    {
      type: 'hero',
      name: 'Hero Split Banner',
      desc: 'High-impact above-the-fold banner with headline, CTA, and media spotlight.',
      icon: LayoutTemplate,
    },
    {
      type: 'featured_collection',
      name: 'Featured Collection Tabs',
      desc: 'Dynamic product reel with live category tabs, swatches, and quick view.',
      icon: Grid,
    },
    {
      type: 'bento_grid',
      name: 'Bento Collection Matrix',
      desc: 'Modern asymmetric grid highlighting key categories, promos, and story.',
      icon: Grid,
    },
    {
      type: 'shoppable_lookbook',
      name: 'Shoppable Editorial Lookbook',
      desc: 'Interactive lifestyle photo with clickable hotspot pins and quick shop cards.',
      icon: ImageIcon,
    },
    {
      type: 'flash_sale',
      name: 'Flash Deal Countdown Banner',
      desc: 'Urgency countdown clock, inventory claim bar, and highlighted deal item.',
      icon: Flame,
    },
    {
      type: 'product_grid',
      name: 'Full Catalog with Facets',
      desc: 'Complete product catalog with dynamic category, price, and in-stock filters.',
      icon: Grid,
    },
    {
      type: 'testimonials',
      name: 'Customer Reviews & UGC Grid',
      desc: 'Verified buyer testimonials, photo avatars, star ratings, and press logos.',
      icon: MessageSquare,
    },
    {
      type: 'trust_badges',
      name: 'Trust Badges & Value Props',
      desc: '4 key reassurance icons for shipping, returns, security, and concierge.',
      icon: ShieldCheck,
    },
    {
      type: 'faq',
      name: 'FAQ Accordion (Schema.org)',
      desc: 'Expandable questions with built-in Google FAQPage microdata.',
      icon: HelpCircle,
    },
    {
      type: 'newsletter',
      name: 'Newsletter Discount Capture',
      desc: 'Klaviyo-compatible email subscription bar with instant discount code.',
      icon: Mail,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden animate-fade-in">
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-200">
          <div>
            <h3 className="text-base font-bold text-neutral-900">Add OS 2.0 Section</h3>
            <p className="text-xs text-neutral-500">Choose from pre-built modular sections compliant with Shopify guidelines</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-neutral-700 rounded-lg hover:bg-neutral-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[60vh] overflow-y-auto">
          {sectionTemplates.map((template) => {
            const Icon = template.icon;
            return (
              <div
                key={template.type}
                onClick={() => {
                  onAddSection(template.type, template.name);
                  onClose();
                }}
                className="p-4 rounded-xl border border-neutral-200 hover:border-indigo-600 hover:bg-indigo-50/40 cursor-pointer transition-all flex items-start gap-3 group"
              >
                <div className="w-9 h-9 rounded-lg bg-neutral-100 group-hover:bg-indigo-600 group-hover:text-white text-neutral-700 flex items-center justify-center shrink-0 transition-colors">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-neutral-900 group-hover:text-indigo-600 truncate">
                      {template.name}
                    </h4>
                    <Plus className="w-3.5 h-3.5 text-neutral-400 group-hover:text-indigo-600" />
                  </div>
                  <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2">
                    {template.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
