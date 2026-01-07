import React, { useState, useEffect, useRef } from 'react';
import { TrendingUp, ArrowRight, BarChart3, PieChart } from 'lucide-react';
import { Button } from './Button';
import { Link, useRouter } from '@tanstack/react-router';

export const BetterResults: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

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
      { threshold: 0.2 }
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
      
      {/* Background Decor */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Connector from previous section */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-24 w-0.5 bg-gradient-to-b from-brand-accent via-brand-accent/20 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.3)] hidden lg:block overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-transparent via-white to-transparent opacity-100 blur-[2px] shadow-[0_0_20px_white] animate-drop-light" style={{ animationDelay: '3s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Right Column: Content */}
          <div 
             className={`flex flex-col space-y-8 lg:order-2 transition-all duration-[1500ms] ease-out transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <TrendingUp className="text-brand-accent" size={24} />
               </div>
               {/* Animated Bar Chart Icon */}
               <div className="flex items-end gap-1 h-8">
                  <div className="w-1.5 bg-brand-accent/30 rounded-t-sm animate-[height_2s_ease-in-out_infinite]" style={{ height: '40%' }}></div>
                  <div className="w-1.5 bg-brand-accent/60 rounded-t-sm animate-[height_2s_ease-in-out_infinite]" style={{ height: '70%', animationDelay: '0.2s' }}></div>
                  <div className="w-1.5 bg-brand-accent rounded-t-sm animate-[height_2s_ease-in-out_infinite]" style={{ height: '100%', animationDelay: '0.4s' }}></div>
               </div>
             </div>

             <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                  Your Business Deserves <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-500">Better Results</span>
                </h2>
                <p className="text-lg text-gray-300 leading-relaxed font-light">
                  Your business has worked too hard to keep losing customers or being limited by a weak online experience. It is time for your business to grow.
                </p>
             </div>

             <div className="pt-4">
                <Button
                  variant="primary"
                  className="w-full sm:w-auto"
                  onClick={() => router.navigate({ to: '/booking' })}
                >
                   Book a Free Review Session
                   <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
             </div>
          </div>

          {/* Left Column: Clear Icon Card (Simplified) */}
          <div 
             className={`relative h-[400px] w-full flex items-center justify-center lg:order-1 transition-all duration-[1500ms] delay-300 ease-out transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
             <div className="relative w-full max-w-sm aspect-square bg-brand-card/30 backdrop-blur-md border border-white/10 rounded-[2rem] flex items-center justify-center p-8 shadow-glass-dark group hover:border-brand-accent/30 transition-colors">
                
                {/* Background Grid */}
                <div className="absolute inset-0 bg-grid-pattern opacity-30 rounded-[2rem]"></div>
                
                {/* Icon 1: Trending Up (Top Right) */}
                <div className="absolute top-[30%] right-[25%] p-6 rounded-full bg-brand-accent/10 border border-brand-accent/20 shadow-[0_0_30px_rgba(34,211,238,0.2)] animate-float z-10 transition-transform group-hover:scale-110">
                   <TrendingUp className="w-12 h-12 text-brand-accent" strokeWidth={2} />
                </div>

                {/* Icon 2: Pie Chart (Bottom Left) */}
                <div className="absolute bottom-[30%] left-[25%] p-6 rounded-full bg-brand-purple/10 border border-brand-purple/20 shadow-[0_0_30px_rgba(217,70,239,0.2)] animate-float-delayed z-10 transition-transform group-hover:scale-110">
                   <PieChart className="w-12 h-12 text-brand-purple" strokeWidth={2} />
                </div>

             </div>
          </div>

        </div>
      </div>
      
      <style>{`
        @keyframes height {
           0%, 100% { height: 40%; }
           50% { height: 100%; }
        }
      `}</style>
    </section>
  );
};