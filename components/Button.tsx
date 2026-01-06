import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'nav';
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  className = '', 
  children, 
  ...props 
}) => {
  // Changed duration-300 to duration-200 and added ease-out for a "smooth and fast" feel.
  // Added active:scale-95 for a snappy click response.
  const baseStyles = "relative font-bold transition-all duration-200 ease-out active:scale-95 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent focus:ring-offset-brand-dark";
  
  const variants = {
    // Glowing Blue Gradient
    primary: "bg-gradient-to-r from-blue-600 to-brand-accent text-white border border-transparent shadow-glow-blue hover:shadow-none hover:scale-[1.02] py-4 px-8 text-lg rounded-full tracking-wide",
    
    // Transparent with Cyan/Blue Theme Border (Updated for speed)
    secondary: "bg-transparent text-white border border-brand-accent shadow-[0_0_15px_rgba(34,211,238,0.25)] hover:bg-brand-accent hover:text-brand-dark hover:shadow-[0_0_30px_rgba(34,211,238,0.8)] hover:scale-[1.05] py-4 px-8 text-lg rounded-full tracking-wide backdrop-blur-sm",
    
    // Nav Button - Small Accent
    nav: "bg-brand-accent/10 text-brand-accent border border-brand-accent/50 hover:bg-brand-accent hover:text-brand-dark py-2.5 px-6 text-sm rounded-full font-bold uppercase tracking-wide transition-all shadow-glow-blue",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};