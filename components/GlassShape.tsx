import React from 'react';

interface GlassShapeProps {
  className?: string;
  delay?: number;
}

export const GlassShape: React.FC<GlassShapeProps> = ({ className = '', delay = 0 }) => {
  return (
    <div 
      className={`glass-shape absolute rounded-full mix-blend-screen ${className}`}
      style={{
        animation: `float 6s ease-in-out infinite ${delay}s`
      }}
    />
  );
};