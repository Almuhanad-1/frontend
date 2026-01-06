
import React, { useEffect, useState } from 'react';

export const Spotlight: React.FC = () => {
  const [position, setPosition] = useState({ x: 50, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      // Calculate scroll percentage
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Determine target position based on scroll
      // We want the light to generally stay in the center-top third of the viewport
      // but move slightly to give a "scanning" feel
      
      // Basic vertical movement: Keeps it around 30-40% down the screen relative to scroll
      const targetY = scrollY + (windowHeight * 0.4); 
      
      // Horizontal movement: Slight sway based on scroll
      const sway = Math.sin(scrollY * 0.002) * 20; // +/- 20% horizontal sway
      const targetX = 50 + sway;

      setPosition({ x: targetX, y: targetY });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0"
      style={{ height: '100%' }} // Ensure it covers full document height
    >
      <div 
        className="absolute w-[800px] h-[800px] rounded-full blur-[20px] transition-all duration-1000 ease-out will-change-transform"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, rgba(34, 211, 238, 0) 70%)',
          left: `${position.x}%`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
          border: '1px solid rgba(34, 211, 238, 0.08)' // Slightly stronger edge
        }}
      />
      
      {/* Secondary smaller, brighter core */}
      <div 
        className="absolute w-[450px] h-[450px] rounded-full blur-[10px] transition-all duration-700 ease-out will-change-transform delay-100"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.12) 0%, rgba(34, 211, 238, 0) 70%)',
          left: `${position.x}%`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)',
        }}
      />
    </div>
  );
};
