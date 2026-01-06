
import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Zap, Activity } from 'lucide-react';

export const Testimonials: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scrollytelling Assembly
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden bg-transparent">
      <style>{`
        @keyframes float-subtle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-float-subtle {
          animation: float-subtle 6s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>
      
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>
      
      {/* Connector from previous section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-24 w-0.5 bg-gradient-to-b from-brand-accent via-brand-accent/20 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.3)] hidden lg:block overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-transparent via-white to-transparent opacity-100 blur-[2px] shadow-[0_0_20px_white] animate-drop-light" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-[1000ms] ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="inline-flex items-center justify-center p-3 mb-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm shadow-glow-purple">
             <div className="flex -space-x-3 mr-3">
                <div className="w-8 h-8 rounded-full border border-white/20 bg-brand-card flex items-center justify-center shadow-lg relative z-0 hover:z-10 transition-all hover:scale-110">
                   <Cpu size={14} className="text-brand-accent" />
                </div>
                <div className="w-8 h-8 rounded-full border border-white/20 bg-brand-card flex items-center justify-center shadow-lg relative z-0 hover:z-10 transition-all hover:scale-110">
                   <Zap size={14} className="text-brand-purple" />
                </div>
                <div className="w-8 h-8 rounded-full border border-white/20 bg-brand-card flex items-center justify-center shadow-lg relative z-0 hover:z-10 transition-all hover:scale-110">
                   <Activity size={14} className="text-green-400" />
                </div>
             </div>
             <span className="text-gray-300 text-sm font-bold uppercase tracking-widest">Digital Transformation</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight relative z-10 max-w-5xl mx-auto leading-tight">
            Just a small sample from the{' '}
            <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5BD8FD] to-[#3A72D2]">
                    business we are helping
                </span>
                {/* Animated Line Shape */}
                <svg 
                  className="absolute left-0 -bottom-3 w-full h-[14px]" 
                  viewBox="0 0 100 10" 
                  preserveAspectRatio="none"
                >
                  <path 
                    d="M 2 5 Q 50 12 98 5" 
                    stroke="url(#lineGradient)" 
                    strokeWidth="3" 
                    fill="none" 
                    strokeLinecap="round"
                    className={`${isVisible ? 'animate-draw-line' : 'opacity-0'}`}
                  />
                  <defs>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#5BD8FD" />
                      <stop offset="100%" stopColor="#3A72D2" />
                    </linearGradient>
                  </defs>
                </svg>
            </span>
          </h2>
        </div>

        {/* Clients Grid - First card restored, others are Coming Soon */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
          
          {/* Card 1: Twins Interior Design (REINSTATED) */}
          <div 
            className={`group relative h-auto min-h-[400px] flex flex-col p-8 rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(234,179,8,0.2)] hover:border-yellow-500/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} animate-float-subtle`}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
            
            {/* Logo Area */}
            <div className="h-20 mb-6 flex items-center border-b border-white/10 pb-6 group-hover:border-white/20 transition-colors">
              <div className="transform origin-left transition-transform duration-300 group-hover:scale-105">
                <div className="flex flex-col items-center leading-none select-none">
                  <span className="text-3xl font-black text-yellow-500 tracking-tight uppercase">TWiNS</span>
                  <span className="text-[0.6rem] tracking-[0.3em] text-gray-400 uppercase mt-1 w-full text-center">INTERIOR DESIGN</span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-grow space-y-4 relative z-10">
              <h3 className="text-lg font-bold text-white leading-snug min-h-[3rem]">
                Interior design for property owners
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                Designed and optimized the full customer journey across social media, website, and paid advertising touchpoints to increase trust, improve conversions, and support business growth.
              </p>
            </div>
          </div>

          {/* Card 2: Coming Soon */}
          <div 
            className={`group relative h-auto min-h-[400px] flex flex-col items-center justify-center p-8 rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(217,70,239,0.2)] hover:border-brand-purple/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} animate-float-subtle`}
            style={{ animationDelay: '1.5s' }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
            <div className="relative z-10 text-center">
              <span className="text-gray-500 text-xl font-bold uppercase tracking-[0.3em] group-hover:text-brand-purple transition-colors duration-300">
                Coming Soon
              </span>
              <div className="mt-4 flex justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                 <div className="w-12 h-1 bg-gradient-to-r from-transparent via-white to-transparent rounded-full"></div>
              </div>
            </div>
          </div>

          {/* Card 3: Coming Soon */}
          <div 
            className={`group relative h-auto min-h-[400px] flex flex-col items-center justify-center p-8 rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.2)] hover:border-brand-accent/50 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'} animate-float-subtle`}
            style={{ animationDelay: '3s' }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"></div>
            <div className="relative z-10 text-center">
              <span className="text-gray-500 text-xl font-bold uppercase tracking-[0.3em] group-hover:text-brand-accent transition-colors duration-300">
                Coming Soon
              </span>
              <div className="mt-4 flex justify-center opacity-20 group-hover:opacity-40 transition-opacity">
                 <div className="w-12 h-1 bg-gradient-to-r from-transparent via-white to-transparent rounded-full"></div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
