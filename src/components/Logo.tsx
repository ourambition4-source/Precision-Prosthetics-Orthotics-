import React, { useState } from 'react';
import companyLogoImg from '../assets/images/company_logo_1789633143040.jpg';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'white';
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  variant = 'full',
  size = 'md'
}) => {
  const [imageError, setImageError] = useState(false);

  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12'
  };

  const titleSizes = {
    sm: 'text-base',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl sm:text-3xl'
  };

  const subtitleSizes = {
    sm: 'text-[9px]',
    md: 'text-[11px] sm:text-xs',
    lg: 'text-xs sm:text-sm'
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Precision Engineered Official Logo Mark */}
      <div className={`relative ${iconSizes[size]} shrink-0 rounded-xl flex items-center justify-center shadow-xs overflow-hidden ${
        variant === 'white' 
          ? 'bg-white/10 text-sky-300 border border-white/20' 
          : 'bg-white text-slate-900 border border-slate-200/90 shadow-xs'
      }`}>
        {!imageError ? (
          <img
            src={companyLogoImg}
            alt="Precision Prosthetics and Orthotics Logo"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
          />
        ) : (
          <svg 
            viewBox="0 0 48 48" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full p-1.5"
          >
            {/* Biomechanical Precision Grid Crosshairs */}
            <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="2 3" />
            <line x1="24" y1="3" x2="24" y2="45" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
            <line x1="3" y1="24" x2="45" y2="24" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />

            {/* Dynamic Stylized "P" with Caliper / Prosthetic Limb Axis Arc */}
            <path 
              d="M15 36V12H26C31.5228 12 36 16.0294 36 21C36 25.9706 31.5228 30 26 30H15" 
              stroke={variant === 'white' ? '#38bdf8' : '#0284c7'} 
              strokeWidth="3.5" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
            
            {/* Kinetic Articulation Node */}
            <circle cx="26" cy="21" r="3" fill={variant === 'white' ? '#ffffff' : '#38bdf8'} />
            
            {/* Inner Precision Alignment Beam */}
            <path 
              d="M20 21H26" 
              stroke="white" 
              strokeWidth="2" 
              strokeLinecap="round" 
            />

            {/* Lower Dynamic Kinetic Energy Return Spring Path */}
            <path 
              d="M15 28L28 38" 
              stroke={variant === 'white' ? '#7dd3fc' : '#0ea5e9'} 
              strokeWidth="2.5" 
              strokeLinecap="round" 
            />
            
            {/* Alignment calibration ticks */}
            <circle cx="15" cy="12" r="1.5" fill="#38bdf8" />
            <circle cx="15" cy="36" r="1.5" fill="#38bdf8" />
            <circle cx="28" cy="38" r="1.5" fill="#38bdf8" />
          </svg>
        )}
      </div>

      {/* Brand Typography */}
      {variant !== 'icon' && (
        <div className="leading-tight select-none">
          <span className={`block font-extrabold tracking-tight ${
            variant === 'white' ? 'text-white' : 'text-slate-900'
          } ${titleSizes[size]}`}>
            PRECISION
          </span>
          <span className={`block font-semibold tracking-wider uppercase ${
            variant === 'white' ? 'text-sky-400' : 'text-sky-800'
          } ${subtitleSizes[size]}`}>
            Prosthetics & Orthotics
          </span>
        </div>
      )}
    </div>
  );
};

