import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  dark = false,
}) => {
  const isCenter = align === 'center';

  return (
    <div className={`space-y-3.5 ${isCenter ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl text-left'} ${className}`}>
      {eyebrow && (
        <span 
          className={`inline-block text-xs font-bold tracking-wider uppercase ${
            dark ? 'text-sky-300' : 'text-slate-600'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight ${
          dark ? 'text-white' : 'text-slate-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p 
          className={`text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
