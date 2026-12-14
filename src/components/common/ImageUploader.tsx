import React, { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Link, X, Check, Sparkles } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface ImageUploaderProps {
  label: string;
  currentImage?: string;
  onImageChange: (newImageUrl: string) => void;
  category?: string;
}

export const PRESET_IMAGE_LIBRARY = [
  {
    name: 'Streetwear Hoodie',
    category: 'Apparel',
    url: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Editorial Lookbook',
    category: 'Banner',
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80',
  },
  {
    name: 'Flagship Store Interior',
    category: 'Banner',
    url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    name: 'Studio Headphones',
    category: 'Audio',
    url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Luxury Chronograph',
    category: 'Luxury',
    url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Botanical Skincare Serum',
    category: 'Skincare',
    url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Organic Glass Pipette',
    category: 'Skincare',
    url: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
  },
  {
    name: 'Heritage Leather Backpack',
    category: 'Accessories',
    url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80',
  },
];

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  label,
  currentImage,
  onImageChange,
  category = 'General',
}) => {
  const [activeMode, setActiveMode] = useState<'upload' | 'url' | 'presets'>('upload');
  const [urlInput, setUrlInput] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileProcess = (file: File) => {
    if (!file.type.startsWith('image/')) {
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        onImageChange(result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (urlInput.trim()) {
      onImageChange(urlInput.trim());
      setUrlInput('');
    }
  };

  return (
    <div className="space-y-2 text-xs">
      <div className="flex items-center justify-between">
        <label className="font-bold text-neutral-700">{label}</label>
        {currentImage && (
          <button
            type="button"
            onClick={() => onImageChange('')}
            className="text-[11px] text-rose-600 hover:underline flex items-center gap-0.5"
          >
            <X className="w-3 h-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Preview Card if Image is Selected */}
      {currentImage ? (
        <div className="relative group rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100 aspect-[16/9] max-h-36">
          <SafeImage
            src={currentImage}
            alt={label}
            category={category}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-neutral-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-2.5 py-1 bg-white text-neutral-900 rounded-md font-bold text-[11px] shadow-sm hover:bg-neutral-100"
            >
              Replace
            </button>
            <button
              type="button"
              onClick={() => onImageChange('')}
              className="px-2.5 py-1 bg-rose-600 text-white rounded-md font-bold text-[11px] shadow-sm hover:bg-rose-700"
            >
              Remove
            </button>
          </div>
        </div>
      ) : null}

      {/* Tabs for Adding Image */}
      <div className="border border-neutral-200 rounded-xl p-2.5 bg-neutral-50/50 space-y-2">
        <div className="flex bg-neutral-200/70 p-0.5 rounded-lg text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setActiveMode('upload')}
            className={`flex-1 py-1 rounded-md transition-colors flex items-center justify-center gap-1 ${
              activeMode === 'upload' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>Upload File</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('url')}
            className={`flex-1 py-1 rounded-md transition-colors flex items-center justify-center gap-1 ${
              activeMode === 'url' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Link className="w-3 h-3" />
            <span>Image URL</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('presets')}
            className={`flex-1 py-1 rounded-md transition-colors flex items-center justify-center gap-1 ${
              activeMode === 'presets' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>Presets</span>
          </button>
        </div>

        {/* Upload Mode: Drag & Drop + Click */}
        {activeMode === 'upload' && (
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-lg p-3 text-center cursor-pointer transition-colors ${
              isDragging
                ? 'border-indigo-600 bg-indigo-50'
                : 'border-neutral-300 hover:border-indigo-400 bg-white'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  handleFileProcess(e.target.files[0]);
                }
              }}
              accept="image/*"
              className="hidden"
            />
            <Upload className="w-5 h-5 mx-auto text-neutral-400 mb-1" />
            <p className="font-semibold text-neutral-700 text-[11px]">
              Click to browse or drag & drop image
            </p>
            <p className="text-[10px] text-neutral-400 mt-0.5">
              Supports PNG, JPG, WebP, SVG
            </p>
          </div>
        )}

        {/* URL Mode */}
        {activeMode === 'url' && (
          <form onSubmit={handleUrlSubmit} className="flex gap-1.5">
            <input
              type="url"
              placeholder="https://example.com/image.jpg"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="flex-1 text-[11px] px-2.5 py-1.5 border border-neutral-300 rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-indigo-600"
            />
            <button
              type="submit"
              className="px-3 py-1.5 bg-indigo-600 text-white rounded-lg font-bold text-[11px] hover:bg-indigo-700 transition-colors"
            >
              Add
            </button>
          </form>
        )}

        {/* Presets Mode */}
        {activeMode === 'presets' && (
          <div className="grid grid-cols-4 gap-1.5 max-h-36 overflow-y-auto pr-1">
            {PRESET_IMAGE_LIBRARY.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onImageChange(preset.url)}
                className="group relative aspect-square rounded-lg overflow-hidden border border-neutral-200 hover:ring-2 hover:ring-indigo-600 transition-all text-left"
                title={preset.name}
              >
                <SafeImage
                  src={preset.url}
                  alt={preset.name}
                  category={preset.category}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-x-0 bottom-0 bg-neutral-950/70 p-0.5 text-[9px] text-white truncate px-1 font-medium">
                  {preset.name}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
