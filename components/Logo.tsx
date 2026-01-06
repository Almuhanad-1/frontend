import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = "", showText = true }) => {
  return (
    <div className={`flex items-center ${className}`}>
      {showText && (
        <span className="text-xl sm:text-2xl md:text-3xl font-black tracking-tighter whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-brand-accent to-brand-blue drop-shadow-[0_0_12px_rgba(34,211,238,0.4)] transition-all duration-300 group-hover:drop-shadow-[0_0_20px_rgba(34,211,238,0.6)]">
          Alt Founders
        </span>
      )}
    </div>
  );
};