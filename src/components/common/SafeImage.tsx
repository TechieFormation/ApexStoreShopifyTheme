import React, { useState } from 'react';

// Generates an inline SVG data URI representing a styled product placeholder
export const getFallbackSvg = (title: string = 'ApexStore Product', category: string = 'General'): string => {
  const safeTitle = (title || 'ApexStore Product').replace(/[<>&'"]/g, '');
  const safeCat = (category || 'Collection').replace(/[<>&'"]/g, '');
  
  const gradients: Record<string, [string, string]> = {
    Apparel: ['#1e1b4b', '#312e81'],
    Audio: ['#0f172a', '#1e293b'],
    Luxury: ['#1c1917', '#292524'],
    Skincare: ['#064e3b', '#065f46'],
    Accessories: ['#3b0764', '#581c87'],
    Banner: ['#111827', '#1f2937'],
    General: ['#18181b', '#27272a'],
  };

  const [c1, c2] = gradients[category] || gradients.General;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" width="100%" height="100%">
    <defs>
      <linearGradient id="g_${safeCat}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c1}" />
        <stop offset="100%" stop-color="${c2}" />
      </linearGradient>
    </defs>
    <rect width="600" height="750" fill="url(#g_${safeCat})" />
    <g transform="translate(300, 320)" text-anchor="middle">
      <circle r="64" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" stroke-width="2" />
      <path d="M-20 -10 L0 -30 L20 -10 L10 -10 L10 20 L-10 20 L-10 -10 Z" fill="rgba(255,255,255,0.85)" />
    </g>
    <text x="300" y="440" text-anchor="middle" fill="#818cf8" font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" letter-spacing="2">${safeCat.toUpperCase()}</text>
    <text x="300" y="480" text-anchor="middle" fill="#ffffff" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="800">${safeTitle.slice(0, 26)}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

interface VectorArtworkProps {
  category: string;
  title?: string;
}

export const VectorArtwork: React.FC<VectorArtworkProps> = ({ category, title }) => {
  const cat = category || 'General';
  const displayTitle = (title || 'ApexStore Product').slice(0, 30);

  // Category Theme Colors & Visuals
  switch (cat) {
    case 'Apparel':
      return (
        <svg viewBox="0 0 600 750" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="apBg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#2a2e39" />
              <stop offset="100%" stopColor="#0e1015" />
            </radialGradient>
            <linearGradient id="apFab" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#373c46" />
              <stop offset="100%" stopColor="#181a1f" />
            </linearGradient>
          </defs>
          <rect width="600" height="750" fill="url(#apBg)" />
          {/* Subtle Grid */}
          <g opacity="0.04" stroke="#ffffff" strokeWidth="1">
            <line x1="150" y1="0" x2="150" y2="750" />
            <line x1="300" y1="0" x2="300" y2="750" />
            <line x1="450" y1="0" x2="450" y2="750" />
          </g>
          {/* Hoodie Silhouette */}
          <g transform="translate(60, 40) scale(0.6)">
            <path d="M 240 280 Q 400 300 560 280 L 545 740 L 255 740 Z" fill="url(#apFab)" stroke="#4b5563" strokeWidth="2" />
            <path d="M 300 245 Q 400 115 500 245 Q 400 290 300 245 Z" fill="#20232b" stroke="#4b5563" strokeWidth="2" />
            <path d="M 230 290 L 110 520 L 170 550 L 255 390 Z" fill="#252830" />
            <path d="M 570 290 L 690 520 L 630 550 L 545 390 Z" fill="#20232a" />
            <path d="M 285 550 L 330 520 L 470 520 L 515 550 L 505 690 L 295 690 Z" fill="#1b1d22" stroke="#374151" strokeWidth="2" />
            <line x1="370" y1="280" x2="360" y2="440" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" />
            <line x1="430" y1="280" x2="440" y2="440" stroke="#9ca3af" strokeWidth="4" strokeLinecap="round" />
          </g>
          {/* Label Card */}
          <rect x="180" y="590" width="240" height="28" rx="14" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1" />
          <text x="300" y="609" fill="#c7d2fe" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800" letterSpacing="1.5" textAnchor="middle">APEX HEAVYWEIGHT APPAREL</text>
          <text x="300" y="645" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" textAnchor="middle">{displayTitle}</text>
        </svg>
      );

    case 'Audio':
      return (
        <svg viewBox="0 0 600 750" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="auBg" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#1e2433" />
              <stop offset="100%" stopColor="#090b10" />
            </radialGradient>
            <linearGradient id="auMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <rect width="600" height="750" fill="url(#auBg)" />
          {/* Sound wave rings */}
          <g opacity="0.1" stroke="#38bdf8" strokeWidth="2" fill="none">
            <circle cx="300" cy="340" r="180" />
            <circle cx="300" cy="340" r="230" strokeDasharray="6,8" />
          </g>
          {/* Headphones Graphic */}
          <g transform="translate(10, -20) scale(0.72)">
            <path d="M 230 460 C 230 200, 570 200, 570 460" fill="none" stroke="url(#auMetal)" strokeWidth="32" strokeLinecap="round" />
            <path d="M 290 320 C 340 260, 460 260, 510 320" fill="none" stroke="#0f172a" strokeWidth="24" strokeLinecap="round" />
            {/* Left Earcup */}
            <g transform="translate(225, 500) rotate(-10)">
              <ellipse cx="0" cy="0" rx="45" ry="75" fill="#1e293b" stroke="#475569" strokeWidth="3" />
              <circle cx="0" cy="0" r="24" fill="#0f172a" />
              <circle cx="0" cy="0" r="3" fill="#38bdf8" />
            </g>
            {/* Right Earcup */}
            <g transform="translate(575, 500) rotate(10)">
              <ellipse cx="0" cy="0" rx="45" ry="75" fill="#1e293b" stroke="#475569" strokeWidth="3" />
              <circle cx="0" cy="0" r="24" fill="#0f172a" />
              <circle cx="0" cy="0" r="3" fill="#38bdf8" />
            </g>
          </g>
          {/* Label */}
          <rect x="190" y="590" width="220" height="28" rx="14" fill="rgba(56, 189, 248, 0.15)" stroke="#38bdf8" strokeWidth="1" />
          <text x="300" y="609" fill="#bae6fd" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800" letterSpacing="1.5" textAnchor="middle">HI-RES SPATIAL AUDIO</text>
          <text x="300" y="645" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" textAnchor="middle">{displayTitle}</text>
        </svg>
      );

    case 'Luxury':
      return (
        <svg viewBox="0 0 600 750" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="luxBg" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#26221d" />
              <stop offset="100%" stopColor="#0a0908" />
            </radialGradient>
            <linearGradient id="luxGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#ca8a04" />
              <stop offset="100%" stopColor="#713f12" />
            </linearGradient>
            <linearGradient id="luxStrap" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#542e16" />
              <stop offset="100%" stopColor="#3b1d0c" />
            </linearGradient>
          </defs>
          <rect width="600" height="750" fill="url(#luxBg)" />
          {/* Watch Graphic */}
          <g transform="translate(0, -30)">
            {/* Straps */}
            <rect x="250" y="60" width="100" height="200" fill="url(#luxStrap)" />
            <rect x="250" y="440" width="100" height="200" fill="url(#luxStrap)" />
            {/* Case */}
            <circle cx="300" cy="350" r="140" fill="#334155" stroke="url(#luxGold)" strokeWidth="4" />
            <circle cx="300" cy="350" r="125" fill="#0f172a" />
            {/* Subdials */}
            <circle cx="260" cy="350" r="25" fill="#1e293b" stroke="#ca8a04" strokeWidth="1" />
            <circle cx="340" cy="350" r="25" fill="#1e293b" stroke="#ca8a04" strokeWidth="1" />
            {/* Hands */}
            <line x1="300" y1="350" x2="265" y2="300" stroke="url(#luxGold)" strokeWidth="4" strokeLinecap="round" />
            <line x1="300" y1="350" x2="330" y2="260" stroke="url(#luxGold)" strokeWidth="3" strokeLinecap="round" />
            <circle cx="300" cy="350" r="5" fill="#fef08a" />
          </g>
          {/* Label */}
          <rect x="180" y="590" width="240" height="28" rx="14" fill="rgba(234, 179, 8, 0.15)" stroke="#eab308" strokeWidth="1" />
          <text x="300" y="609" fill="#fef08a" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800" letterSpacing="1.5" textAnchor="middle">SWISS AUTOMATIC CALIBRE</text>
          <text x="300" y="645" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" textAnchor="middle">{displayTitle}</text>
        </svg>
      );

    case 'Skincare':
      return (
        <svg viewBox="0 0 600 750" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="skBg" cx="50%" cy="45%" r="65%">
              <stop offset="0%" stopColor="#142c23" />
              <stop offset="100%" stopColor="#060c0a" />
            </radialGradient>
            <linearGradient id="skAmber" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#92400e" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
          </defs>
          <rect width="600" height="750" fill="url(#skBg)" />
          {/* Dropper Bottle */}
          <g transform="translate(10, 0)">
            <path d="M 270 180 Q 270 120 300 120 Q 330 120 330 180 Z" fill="#1c1917" />
            <rect x="260" y="180" width="80" height="35" rx="4" fill="#ca8a04" />
            {/* Body */}
            <path d="M 270 240 L 220 300 L 220 540 Q 220 570 250 570 L 350 570 Q 380 570 380 540 L 380 300 L 330 240 Z" fill="url(#skAmber)" stroke="#f59e0b" strokeWidth="1.5" />
            {/* Label */}
            <rect x="240" y="360" width="120" height="150" rx="6" fill="#fafaf9" />
            <text x="300" y="395" fill="#065f46" fontFamily="system-ui, sans-serif" fontSize="8" fontWeight="900" letterSpacing="1.5" textAnchor="middle">FLORA ORGANICS</text>
            <text x="300" y="430" fill="#1c1917" fontFamily="system-ui, sans-serif" fontSize="12" fontWeight="800" textAnchor="middle">RADIANCE</text>
            <text x="300" y="450" fill="#1c1917" fontFamily="system-ui, sans-serif" fontSize="12" fontWeight="800" textAnchor="middle">NECTAR</text>
            <circle cx="300" cy="480" r="10" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" />
          </g>
          {/* Label */}
          <rect x="180" y="590" width="240" height="28" rx="14" fill="rgba(16, 185, 129, 0.15)" stroke="#10b981" strokeWidth="1" />
          <text x="300" y="609" fill="#a7f3d0" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800" letterSpacing="1.5" textAnchor="middle">100% BOTANICAL ACTIVE</text>
          <text x="300" y="645" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" textAnchor="middle">{displayTitle}</text>
        </svg>
      );

    case 'Accessories':
      return (
        <svg viewBox="0 0 600 750" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="acBg" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#26211d" />
              <stop offset="100%" stopColor="#0a0908" />
            </radialGradient>
          </defs>
          <rect width="600" height="750" fill="url(#acBg)" />
          {/* Aviators / Gear Graphic */}
          <g transform="translate(0, 40)">
            <ellipse cx="230" cy="300" rx="60" ry="50" fill="#0f172a" stroke="#ca8a04" strokeWidth="3" />
            <ellipse cx="370" cy="300" rx="60" ry="50" fill="#0f172a" stroke="#ca8a04" strokeWidth="3" />
            <path d="M 230 250 Q 300 240 370 250" fill="none" stroke="#ca8a04" strokeWidth="3" />
            <path d="M 285 300 Q 300 290 315 300" fill="none" stroke="#ca8a04" strokeWidth="3" />
            {/* Bag Body */}
            <path d="M 210 390 L 390 390 L 380 540 L 220 540 Z" fill="#1e1e1e" stroke="#3d3a36" strokeWidth="2" />
            <line x1="240" y1="440" x2="360" y2="440" stroke="#f97316" strokeWidth="3" />
          </g>
          {/* Label */}
          <rect x="180" y="590" width="240" height="28" rx="14" fill="rgba(249, 115, 22, 0.15)" stroke="#f97316" strokeWidth="1" />
          <text x="300" y="609" fill="#fed7aa" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800" letterSpacing="1.5" textAnchor="middle">TECHNICAL GEAR & ACCESSORIES</text>
          <text x="300" y="645" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" textAnchor="middle">{displayTitle}</text>
        </svg>
      );

    case 'Banner':
    default:
      return (
        <svg viewBox="0 0 600 750" className="w-full h-full object-cover" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <radialGradient id="bnBg" cx="50%" cy="40%" r="65%">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#090d16" />
            </radialGradient>
          </defs>
          <rect width="600" height="750" fill="url(#bnBg)" />
          {/* Architectural Arch */}
          <path d="M 180 550 L 180 250 A 120 120 0 0 1 420 250 L 420 550 Z" fill="none" stroke="#6366f1" strokeWidth="2" opacity="0.6" />
          <circle cx="300" cy="340" r="70" fill="rgba(99, 102, 241, 0.1)" stroke="#818cf8" strokeWidth="1" />
          {/* Brand Mark */}
          <text x="300" y="348" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="24" fontWeight="900" letterSpacing="4" textAnchor="middle">APEX</text>
          {/* Label */}
          <rect x="180" y="590" width="240" height="28" rx="14" fill="rgba(99, 102, 241, 0.15)" stroke="#6366f1" strokeWidth="1" />
          <text x="300" y="609" fill="#c7d2fe" fontFamily="system-ui, sans-serif" fontSize="11" fontWeight="800" letterSpacing="1.5" textAnchor="middle">CURATED COLLECTION</text>
          <text x="300" y="645" fill="#ffffff" fontFamily="system-ui, sans-serif" fontSize="15" fontWeight="700" textAnchor="middle">{displayTitle}</text>
        </svg>
      );
  }
};

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  category?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt = '',
  className = '',
  fallbackSrc,
  category = 'General',
  loading = 'lazy',
  ...props
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // If there's an error or no src provided, render the clean inline SVG vector artwork!
  // This guarantees that the browser NEVER shows a broken image box or plain ALT text!
  if (hasError || !src) {
    if (fallbackSrc && !hasError) {
      return (
        <img
          src={fallbackSrc}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`${className} object-cover`}
          {...props}
        />
      );
    }

    return (
      <div 
        className={`${className} flex items-center justify-center overflow-hidden bg-neutral-900 select-none`}
        role="img"
        aria-label={alt || `${category} visual`}
      >
        <VectorArtwork category={category} title={alt} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => {
        setHasError(true);
      }}
      onLoad={() => setIsLoaded(true)}
      className={`${className} ${!isLoaded ? 'opacity-90' : 'opacity-100'} transition-opacity duration-300`}
      {...props}
    />
  );
};
