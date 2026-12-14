import React, { useState } from 'react';
import {
  X,
  Sliders,
  Layers,
  Palette,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Trash2,
  Plus,
  RotateCcw,
  Check,
  ChevronRight,
  Download,
  Settings2,
  Image as ImageIcon,
} from 'lucide-react';
import { ThemeSection, ThemeSettings, Product } from '../../types';
import { ImageUploader } from '../common/ImageUploader';

interface ThemeCustomizerSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  sections: ThemeSection[];
  onUpdateSections: (newSections: ThemeSection[]) => void;
  themeSettings: ThemeSettings;
  onUpdateThemeSettings: (newSettings: ThemeSettings) => void;
  onOpenAddSectionModal: () => void;
  onResetDefaults: () => void;
  products?: Product[];
  onUpdateProducts?: (newProducts: Product[]) => void;
}

export const ThemeCustomizerSidebar: React.FC<ThemeCustomizerSidebarProps> = ({
  isOpen,
  onClose,
  sections,
  onUpdateSections,
  themeSettings,
  onUpdateThemeSettings,
  onOpenAddSectionModal,
  onResetDefaults,
  products = [],
  onUpdateProducts,
}) => {
  const [activeTab, setActiveTab] = useState<'sections' | 'settings' | 'media'>('sections');
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string>(products[0]?.id || '');
  const [exportedJsonNotice, setExportedJsonNotice] = useState(false);

  if (!isOpen) return null;

  // Move section up
  const moveUp = (index: number) => {
    if (index === 0) return;
    const next = [...sections];
    const temp = next[index - 1];
    next[index - 1] = next[index];
    next[index] = temp;
    onUpdateSections(next);
  };

  // Move section down
  const moveDown = (index: number) => {
    if (index === sections.length - 1) return;
    const next = [...sections];
    const temp = next[index + 1];
    next[index + 1] = next[index];
    next[index] = temp;
    onUpdateSections(next);
  };

  // Toggle visibility
  const toggleVisibility = (id: string) => {
    const next = sections.map((sec) =>
      sec.id === id ? { ...sec, visible: !sec.visible } : sec
    );
    onUpdateSections(next);
  };

  // Delete section
  const deleteSection = (id: string) => {
    const next = sections.filter((sec) => sec.id !== id);
    onUpdateSections(next);
    if (selectedSectionId === id) setSelectedSectionId(null);
  };

  // Update specific section setting
  const updateSectionSetting = (id: string, key: string, value: any) => {
    const next = sections.map((sec) => {
      if (sec.id === id) {
        return {
          ...sec,
          settings: {
            ...sec.settings,
            [key]: value,
          },
        };
      }
      return sec;
    });
    onUpdateSections(next);
  };

  // Export templates/index.json
  const exportJson = () => {
    const templateJson = {
      name: 'Home page',
      sections: sections.reduce((acc, sec) => {
        acc[sec.id] = {
          type: sec.type,
          settings: sec.settings,
        };
        return acc;
      }, {} as Record<string, any>),
      order: sections.map((s) => s.id),
    };

    const blob = new Blob([JSON.stringify(templateJson, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'templates.index.json';
    a.click();
    URL.revokeObjectURL(url);

    setExportedJsonNotice(true);
    setTimeout(() => setExportedJsonNotice(false), 2000);
  };

  const selectedSection = sections.find((s) => s.id === selectedSectionId);

  return (
    <div className="fixed inset-y-0 left-0 z-50 w-full sm:w-96 bg-white shadow-2xl border-r border-neutral-200 flex flex-col justify-between animate-fade-in">
      {/* Header */}
      <div className="p-4 border-b border-neutral-200 bg-neutral-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Sliders className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold">Theme Editor (OS 2.0)</h3>
            <span className="text-[10px] text-neutral-400 block -mt-0.5">Live Section Customizer</span>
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

      {/* Tabs */}
      <div className="flex border-b border-neutral-200 bg-neutral-50 text-xs font-bold">
        <button
          type="button"
          onClick={() => {
            setActiveTab('sections');
            setSelectedSectionId(null);
          }}
          className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
            activeTab === 'sections'
              ? 'border-indigo-600 text-indigo-600 bg-white'
              : 'border-transparent text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Sections ({sections.length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('media');
            setSelectedSectionId(null);
          }}
          className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
            activeTab === 'media'
              ? 'border-indigo-600 text-indigo-600 bg-white'
              : 'border-transparent text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Images & Media</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveTab('settings');
            setSelectedSectionId(null);
          }}
          className={`flex-1 py-3 flex items-center justify-center gap-1.5 border-b-2 transition-colors ${
            activeTab === 'settings'
              ? 'border-indigo-600 text-indigo-600 bg-white'
              : 'border-transparent text-neutral-500 hover:text-neutral-900'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Settings</span>
        </button>
      </div>

      {/* Main Tab Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {activeTab === 'sections' && (
          <>
            {selectedSection ? (
              /* Selected Section Settings Editor */
              <div className="space-y-4 animate-fade-in">
                <button
                  type="button"
                  onClick={() => setSelectedSectionId(null)}
                  className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1"
                >
                  &larr; Back to Sections List
                </button>

                <div className="pb-2 border-b border-neutral-200">
                  <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Editing Schema</span>
                  <h4 className="text-sm font-bold text-neutral-900">{selectedSection.name}</h4>
                  <span className="text-[11px] font-mono text-neutral-500">type: {selectedSection.type}</span>
                </div>

                {/* Dynamic settings controls based on section type */}
                <div className="space-y-3 text-xs">
                  {selectedSection.settings.heading !== undefined && (
                    <div>
                      <label className="font-bold text-neutral-700 block mb-1">Section Heading</label>
                      <input
                        type="text"
                        value={selectedSection.settings.heading}
                        onChange={(e) => updateSectionSetting(selectedSection.id, 'heading', e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  )}

                  {selectedSection.settings.subheading !== undefined && (
                    <div>
                      <label className="font-bold text-neutral-700 block mb-1">Subheading</label>
                      <textarea
                        rows={2}
                        value={selectedSection.settings.subheading}
                        onChange={(e) => updateSectionSetting(selectedSection.id, 'subheading', e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  )}

                  {selectedSection.settings.primaryButtonText !== undefined && (
                    <div>
                      <label className="font-bold text-neutral-700 block mb-1">Primary Button Label</label>
                      <input
                        type="text"
                        value={selectedSection.settings.primaryButtonText}
                        onChange={(e) => updateSectionSetting(selectedSection.id, 'primaryButtonText', e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  )}

                  {selectedSection.settings.badgeText !== undefined && (
                    <div>
                      <label className="font-bold text-neutral-700 block mb-1">Badge Text</label>
                      <input
                        type="text"
                        value={selectedSection.settings.badgeText}
                        onChange={(e) => updateSectionSetting(selectedSection.id, 'badgeText', e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-600"
                      />
                    </div>
                  )}

                  {selectedSection.settings.discountCode !== undefined && (
                    <div>
                      <label className="font-bold text-neutral-700 block mb-1">Discount Code</label>
                      <input
                        type="text"
                        value={selectedSection.settings.discountCode}
                        onChange={(e) => updateSectionSetting(selectedSection.id, 'discountCode', e.target.value)}
                        className="w-full text-xs px-3 py-2 border border-neutral-300 rounded-lg uppercase font-mono"
                      />
                    </div>
                  )}

                  {/* Section Image / Media Controls */}
                  {(selectedSection.settings.image !== undefined || selectedSection.type === 'hero') && (
                    <div className="pt-2 border-t border-neutral-200">
                      <ImageUploader
                        label="Hero Spotlight / Main Image"
                        currentImage={selectedSection.settings.image}
                        onImageChange={(newUrl) => updateSectionSetting(selectedSection.id, 'image', newUrl)}
                        category="Apparel"
                      />
                    </div>
                  )}

                  {(selectedSection.settings.backgroundImage !== undefined || selectedSection.type === 'shoppable_lookbook') && (
                    <div className="pt-2 border-t border-neutral-200">
                      <ImageUploader
                        label="Editorial Background Image"
                        currentImage={selectedSection.settings.backgroundImage}
                        onImageChange={(newUrl) => updateSectionSetting(selectedSection.id, 'backgroundImage', newUrl)}
                        category="Banner"
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* Sections Order & List */
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-semibold text-neutral-500">
                  <span>Sections Hierarchy ({sections.length})</span>
                  <span>Drag & Order</span>
                </div>

                <div className="space-y-2">
                  {sections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className={`p-2.5 rounded-xl border transition-all flex items-center justify-between gap-2 ${
                        sec.visible ? 'bg-white border-neutral-200 shadow-xs' : 'bg-neutral-100 border-neutral-200 opacity-60'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => toggleVisibility(sec.id)}
                          className="p-1 text-neutral-400 hover:text-neutral-800 transition-colors"
                          title={sec.visible ? 'Hide section' : 'Show section'}
                        >
                          {sec.visible ? <Eye className="w-4 h-4 text-emerald-600" /> : <EyeOff className="w-4 h-4 text-neutral-400" />}
                        </button>

                        <span
                          onClick={() => setSelectedSectionId(sec.id)}
                          className="text-xs font-bold text-neutral-800 truncate cursor-pointer hover:text-indigo-600 flex-1"
                        >
                          {sec.name}
                        </span>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveUp(idx)}
                          className="p-1 text-neutral-400 hover:text-neutral-800 disabled:opacity-30"
                          title="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === sections.length - 1}
                          onClick={() => moveDown(idx)}
                          className="p-1 text-neutral-400 hover:text-neutral-800 disabled:opacity-30"
                          title="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setSelectedSectionId(sec.id)}
                          className="p-1 text-neutral-400 hover:text-indigo-600"
                          title="Configure settings"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSection(sec.id)}
                          className="p-1 text-neutral-400 hover:text-rose-600"
                          title="Delete section"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onOpenAddSectionModal}
                  className="w-full py-2.5 border-2 border-dashed border-neutral-300 hover:border-indigo-600 hover:bg-indigo-50/30 text-neutral-700 hover:text-indigo-600 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Section</span>
                </button>
              </div>
            )}
          </>
        )}

        {/* Media & Images Tab */}
        {activeTab === 'media' && (
          <div className="space-y-5 animate-fade-in text-xs">
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-3 text-indigo-950">
              <p className="font-bold text-xs">Store Media & Image Manager</p>
              <p className="text-[11px] text-indigo-700 mt-0.5">
                Upload custom product photos, drag & drop files, enter direct URLs, or choose from high-res presets. All images render with automatic fallbacks and no-referrer protection.
              </p>
            </div>

            {/* Product Image Customizer */}
            {products && products.length > 0 && (
              <div className="space-y-3">
                <label className="font-bold text-neutral-800 block text-xs">
                  Select Product to Add / Update Image
                </label>
                <select
                  value={selectedProductId || products[0]?.id}
                  onChange={(e) => setSelectedProductId(e.target.value)}
                  className="w-full text-xs p-2.5 bg-white border border-neutral-300 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-indigo-600"
                >
                  {products.map((prod) => (
                    <option key={prod.id} value={prod.id}>
                      {prod.title} ({prod.category})
                    </option>
                  ))}
                </select>

                {(() => {
                  const currentProduct = products.find((p) => p.id === (selectedProductId || products[0]?.id)) || products[0];
                  if (!currentProduct) return null;

                  const handleUpdateProductImage = (newUrl: string) => {
                    if (!onUpdateProducts) return;
                    const updated = products.map((p) => {
                      if (p.id === currentProduct.id) {
                        return {
                          ...p,
                          images: newUrl ? [newUrl, ...p.images.slice(1)] : p.images,
                        };
                      }
                      return p;
                    });
                    onUpdateProducts(updated);
                  };

                  return (
                    <div className="space-y-2 bg-white border border-neutral-200 rounded-xl p-3">
                      <ImageUploader
                        label={`Primary Photo: ${currentProduct.title}`}
                        currentImage={currentProduct.images[0]}
                        onImageChange={handleUpdateProductImage}
                        category={currentProduct.category}
                      />
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Section Images Quick Access */}
            <div className="space-y-3 pt-3 border-t border-neutral-200">
              <h4 className="font-bold text-neutral-800 text-xs">Section Banners & Hero Images</h4>
              {sections
                .filter((s) => s.type === 'hero' || s.type === 'shoppable_lookbook' || s.settings.image || s.settings.backgroundImage)
                .map((sec) => (
                  <div key={sec.id} className="p-3 bg-white border border-neutral-200 rounded-xl space-y-2">
                    <span className="text-[11px] font-bold text-neutral-700 block">{sec.name}</span>
                    <ImageUploader
                      label="Image Asset"
                      currentImage={sec.settings.image || sec.settings.backgroundImage}
                      onImageChange={(url) => {
                        const key = sec.settings.backgroundImage !== undefined || sec.type === 'shoppable_lookbook' ? 'backgroundImage' : 'image';
                        updateSectionSetting(sec.id, key, url);
                      }}
                      category={sec.type === 'hero' ? 'Apparel' : 'Banner'}
                    />
                  </div>
                ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-5 text-xs">
            {/* Typography */}
            <div className="space-y-2">
              <label className="font-bold text-neutral-800 block">Typography Pairing</label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { name: 'Plus Jakarta Sans', desc: 'Modern & Clean Tech/Apparel' },
                  { name: 'Outfit', desc: 'Futuristic & High-Precision' },
                  { name: 'Playfair Display', desc: 'Editorial Luxury & Horology' },
                ].map((f) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => onUpdateThemeSettings({ ...themeSettings, fontFamily: f.name as any })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      themeSettings.fontFamily === f.name
                        ? 'border-indigo-600 bg-indigo-50/50 text-indigo-950 font-bold'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    <div className="font-bold">{f.name}</div>
                    <div className="text-[10px] text-neutral-500">{f.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Corner Radius */}
            <div className="space-y-2">
              <label className="font-bold text-neutral-800 block">Corner Radius Archetype</label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['none', 'sm', 'md', 'lg'] as const).map((rad) => (
                  <button
                    key={rad}
                    type="button"
                    onClick={() => onUpdateThemeSettings({ ...themeSettings, borderRadius: rad })}
                    className={`py-2 px-1 text-center rounded-lg border text-xs capitalize font-semibold transition-all ${
                      themeSettings.borderRadius === rad
                        ? 'border-neutral-950 bg-neutral-950 text-white shadow-xs'
                        : 'border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50'
                    }`}
                  >
                    {rad}
                  </button>
                ))}
              </div>
            </div>

            {/* Free Shipping Threshold */}
            <div className="space-y-2">
              <label className="font-bold text-neutral-800 block">Free Shipping Threshold ($)</label>
              <input
                type="number"
                min={20}
                max={500}
                value={themeSettings.freeShippingThreshold}
                onChange={(e) =>
                  onUpdateThemeSettings({
                    ...themeSettings,
                    freeShippingThreshold: Number(e.target.value),
                  })
                }
                className="w-full px-3 py-2 border border-neutral-300 rounded-lg text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
              <p className="text-[11px] text-neutral-500">Updates the progress bar in the announcement bar and cart drawer.</p>
            </div>

            {/* Sticky Header */}
            <div className="pt-2 border-t border-neutral-200">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="font-bold text-neutral-800">Sticky Navigation Header</span>
                <input
                  type="checkbox"
                  checked={themeSettings.headerSticky}
                  onChange={(e) =>
                    onUpdateThemeSettings({ ...themeSettings, headerSticky: e.target.checked })
                  }
                  className="rounded text-indigo-600 focus:ring-indigo-500 w-4 h-4"
                />
              </label>
            </div>
          </div>
        )}
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-neutral-200 bg-neutral-50 space-y-2">
        <button
          type="button"
          onClick={exportJson}
          className="w-full py-2.5 px-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors shadow-xs"
        >
          {exportedJsonNotice ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>templates/index.json Exported!</span>
            </>
          ) : (
            <>
              <Download className="w-3.5 h-3.5" />
              <span>Export OS 2.0 index.json</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onResetDefaults}
          className="w-full py-2 px-3 text-neutral-600 hover:text-neutral-900 rounded-lg text-xs font-semibold flex items-center justify-center gap-1 transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset Sections to Default</span>
        </button>
      </div>
    </div>
  );
};
