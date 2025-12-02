import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'light' | 'dark';
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'light' }) => {
  const isLight = variant === 'light';
  
  return (
    <div className={`
      inline-flex items-center justify-center px-4 py-2 rounded-full border text-sm font-medium mb-4
      ${isLight 
        ? 'bg-white/90 border-blue-200 text-blue-600 shadow-[0_0_0_2px_rgba(241,242,251,0.9)]' 
        : 'bg-transparent border-[#78bbff] text-[#78bbff] shadow-[0_0_0_2px_rgba(120,187,255,0.2)]'
      }
    `}>
      {children}
    </div>
  );
};