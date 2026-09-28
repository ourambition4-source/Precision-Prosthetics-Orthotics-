import React, { useState, useEffect } from 'react';
import { logoStore, LogoConfig } from '../services/logoStore';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'white';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  vertical?: boolean;
  onOpenUpload?: () => void;
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  variant = 'full',
  size = 'md',
  vertical = false,
  onOpenUpload
}) => {
  const [logoConfig, setLogoConfig] = useState<LogoConfig>(logoStore.getLogoConfig());

  useEffect(() => {
    const unsubscribe = logoStore.subscribe((newConfig) => {
      setLogoConfig(newConfig);
    });
    return () => unsubscribe();
  }, []);

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  const imageHeights = {
    sm: 'h-8 max-w-[130px]',
    md: 'h-10 sm:h-11 max-w-[170px]',
    lg: 'h-14 sm:h-16 max-w-[240px]',
    xl: 'h-20 sm:h-24 max-w-[320px]'
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl sm:text-3xl',
    xl: 'text-3xl sm:text-4xl'
  };

  const subtitleSizes = {
    sm: 'text-[8px]',
    md: 'text-[9.5px] sm:text-[10.5px]',
    lg: 'text-xs sm:text-sm',
    xl: 'text-sm sm:text-base'
  };

  // If a custom logo image has been uploaded by the user
  if (logoConfig.customLogoUrl) {
    const scaleFactor = (logoConfig.scalePercent || 100) / 100;

    if (variant === 'icon') {
      return (
        <div 
          onClick={onOpenUpload}
          className={`relative ${iconSizes[size]} shrink-0 rounded-full flex items-center justify-center overflow-hidden bg-white border border-slate-200/90 shadow-xs cursor-pointer ${className}`}
          title="PRECIZON Prosthetics & Orthotics (Click to change logo)"
        >
          <img 
            src={logoConfig.customLogoUrl} 
            alt="PRECIZON Logo" 
            className="w-full h-full object-contain p-1"
            style={{ transform: `scale(${scaleFactor})` }}
          />
        </div>
      );
    }

    return (
      <div 
        onClick={onOpenUpload}
        className={`flex items-center ${vertical ? 'flex-col justify-center space-y-2' : 'space-x-2'} ${
          onOpenUpload ? 'cursor-pointer group' : ''
        } ${className}`}
        title={onOpenUpload ? "Click to change or customize brand logo" : "PRECIZON Prosthetics & Orthotics"}
      >
        <div 
          className={`flex items-center justify-center overflow-hidden rounded-xl transition-all ${
            variant === 'white' 
              ? 'bg-white/95 px-2.5 py-1 shadow-md border border-white/20' 
              : 'p-0.5'
          }`}
        >
          <img 
            src={logoConfig.customLogoUrl} 
            alt="PRECIZON Prosthetics & Orthotics" 
            className={`${imageHeights[size]} object-contain transition-transform`}
            style={{ transform: `scale(${scaleFactor})` }}
          />
        </div>
      </div>
    );
  }

  // Use the supplied official PRECIZON logo as the default site branding.
  // Keep the older inline SVG below as a fallback implementation for easy rollback.
  if (true) {
    const defaultLogoSrc = '/assets/precizon_logo_official.png';
    const defaultImageSizes = {
      sm: 'w-12 h-12',
      md: 'w-16 h-16 sm:w-20 sm:h-20',
      lg: 'w-24 h-24 sm:w-28 sm:h-28',
      xl: 'w-32 h-32 sm:w-36 sm:h-36'
    };

    return (
      <div
        onClick={onOpenUpload}
        className={`flex ${vertical ? 'flex-col items-center text-center space-y-2' : 'items-center'} ${
          onOpenUpload ? 'cursor-pointer group' : ''
        } ${className}`}
        title={onOpenUpload ? "Click to customize brand logo" : "PRECIZON Prosthetics & Orthotics"}
      >
        <div className={`${variant === 'icon' ? iconSizes[size] : defaultImageSizes[size]} shrink-0 flex items-center justify-center overflow-hidden rounded-xl bg-white border border-white/30 shadow-md transition-transform ${onOpenUpload ? 'group-hover:scale-105' : ''}`}>
          <img
            src={defaultLogoSrc}
            alt="PRECIZON Prosthetics & Orthotics"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    );
  }

  // Default Vector SVG Logo
  return (
    <div 
      onClick={onOpenUpload}
      className={`flex ${vertical ? 'flex-col items-center text-center space-y-2' : 'items-center space-x-3'} ${
        onOpenUpload ? 'cursor-pointer group' : ''
      } ${className}`}
      title={onOpenUpload ? "Click to customize brand logo" : "PRECIZON Prosthetics & Orthotics"}
    >
      {/* Official PRECIZON Dynamic Human Mobility Emblem */}
      <div 
        className={`relative ${iconSizes[size]} shrink-0 rounded-full flex items-center justify-center overflow-hidden bg-white border transition-transform ${
          variant === 'white' 
            ? 'border-white/40 shadow-md ring-1 ring-white/20' 
            : 'border-slate-200/90 shadow-xs'
        } ${onOpenUpload ? 'group-hover:scale-105' : ''}`}
      >
        <svg 
          viewBox="0 0 200 210" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-[86%] h-[86%] drop-shadow-xs"
          aria-hidden="true"
        >
          {/* Head (Vibrant Lime Green #8DC63F) */}
          <circle cx="118" cy="56" r="19" fill="#8DC63F" />

          {/* Torso, Soaring Wing Arm, and Forward Leg (Vibrant Lime Green #8DC63F) */}
          <path 
            d="M 104,48 
               C 94,46 72,38 46,20 
               C 34,12 24,20 28,32 
               C 38,58 62,94 76,122 
               C 88,148 86,162 76,188 
               C 70,202 74,210 84,210 
               C 92,210 104,202 114,180 
               C 132,140 146,102 138,74 
               C 134,60 120,52 104,48 Z" 
            fill="#8DC63F" 
          />

          {/* Right Gesture Arm (Vibrant Lime Green #8DC63F) */}
          <path 
            d="M 136,76 
               C 144,78 154,86 156,94 
               C 158,102 152,108 142,106 
               C 134,104 130,94 128,86 Z" 
            fill="#8DC63F" 
          />

          {/* Trailing Biomechanical Prosthetic / Orthotic Leg (Deep Medical Teal #23889B) */}
          <path 
            d="M 106,156 
               L 136,208 
               C 142,218 152,224 156,214 
               C 160,202 150,168 124,134 
               Z" 
            fill="#23889B" 
          />
        </svg>
      </div>

      {/* Official PRECIZON Typography & Dual Contact Dots */}
      {variant !== 'icon' && (
        <div className={`leading-tight select-none ${vertical ? 'text-center' : 'text-left'}`}>
          <div className={`flex items-center ${vertical ? 'justify-center' : ''} space-x-0.5`}>
            {/* PRECIZO */}
            <span className={`block font-extrabold tracking-[0.08em] ${
              variant === 'white' ? 'text-white' : 'text-[#23889B]'
            } ${titleSizes[size]}`}>
              PRECIZO
            </span>

            {/* The 'N' with the signature Two-Tone Contact Dots (Left: Lime Green #8DC63F, Right: Teal #23889B) */}
            <span className="relative inline-block">
              <span className={`block font-extrabold tracking-[0.08em] ${
                variant === 'white' ? 'text-white' : 'text-[#23889B]'
              } ${titleSizes[size]}`}>
                N
              </span>
              <span 
                className="absolute -top-1.5 sm:-top-2 left-1/2 -translate-x-1/2 flex items-center space-x-0.5 sm:space-x-1 pointer-events-none"
                aria-hidden="true"
              >
                {/* Left Dot: Lime Green */}
                <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#8DC63F] shadow-xs" />
                {/* Right Dot: Deep Teal */}
                <span className={`w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full shadow-xs ${
                  variant === 'white' ? 'bg-[#75AAA7]' : 'bg-[#23889B]'
                }`} />
              </span>
            </span>
          </div>

          {/* Subtitle: PROSTHETICS & ORTHOTICS */}
          <span className={`block font-semibold tracking-[0.24em] uppercase ${
            variant === 'white' ? 'text-slate-200' : 'text-[#182126]'
          } ${subtitleSizes[size]}`}>
            PROSTHETICS &amp; ORTHOTICS
          </span>
        </div>
      )}
    </div>
  );
};
