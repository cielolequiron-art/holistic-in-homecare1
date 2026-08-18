import React from 'react';

interface SectionDividerProps {
  variant?: 'curve' | 'wave' | 'slope';
  fromColor?: string;
  toColor?: string;
  className?: string;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  variant = 'curve',
  fromColor = '#FAF8F5',
  toColor = '#FAF5ED',
  className = '',
}) => {
  return (
    <div className={`relative w-full overflow-hidden leading-none pointer-events-none ${className}`} style={{ height: '40px' }} aria-hidden="true">
      <svg 
        viewBox="0 0 1200 120" 
        preserveAspectRatio="none" 
        className="relative block w-full h-full text-[#E6E0D5]/50"
      >
        {variant === 'curve' && (
          <path 
            d="M0,0 C200,90 400,-20 600,40 C800,100 1000,10 1200,50 L1200,120 L0,120 Z" 
            fill={toColor} 
          />
        )}
        {variant === 'wave' && (
          <path 
            d="M0,40 C300,100 600,-20 1200,60 L1200,120 L0,120 Z" 
            fill={toColor} 
          />
        )}
        {variant === 'slope' && (
          <path 
            d="M0,80 L1200,20 L1200,120 L0,120 Z" 
            fill={toColor} 
          />
        )}
      </svg>
    </div>
  );
};
