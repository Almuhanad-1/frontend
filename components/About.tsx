
import React, { useState, useEffect, useRef } from 'react';
import { CheckCircle2, Sparkles, User, Layout } from 'lucide-react';
import { Button } from './Button';
import { Link, useRouter } from '@tanstack/react-router';

export const About: React.FC = () => {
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
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden bg-brand-dark/50">
      
      {/* Background Accent */}
      <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-brand-accent/5 to-transparent pointer-events-none" />

      {/* Decorative vertical line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-32 w-0.5 bg-gradient-to-b from-brand-accent via-brand-accent/50 to-transparent shadow-[0_0_15px_rgba(34,211,238,0.3)] hidden lg:block overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-transparent via-white to-transparent opacity-100 blur-[2px] shadow-[0_0_20px_white] animate-drop-light" style={{ animationDelay: '1.25s' }}></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <div 
           className={`flex flex-col items-center text-center mb-20 relative transition-all duration-[1500ms] ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
        >
           <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent to-brand-accent lg:hidden"></div>
           <div className="relative z-10 bg-brand-dark border border-brand-accent rounded-lg p-3 shadow-[0_0_20px_rgba(34,211,238,0.3)] mb-6 rotate-3 hover:rotate-0 transition-transform duration-300">
              <CheckCircle2 className="w-8 h-8 text-brand-accent" />
           </div>
           <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
             Sounds like your business?
           </h2>
           <p className="text-xl text-brand-accent font-medium">
             Good news. This is exactly what Alt Founders was built for.
           </p>
        </div>

        {/* Content Section - Simplified to focus on text content without the photo carousel */}
        <div className="max-w-5xl mx-auto">
          <div 
             className={`flex flex-col space-y-12 transition-all duration-[1500ms] delay-300 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
          >
             <div className="text-center md:text-left">
               <h3 className="text-4xl font-bold text-white mb-6 flex items-center justify-center md:justify-start gap-3">
                 Alt Founders.
               </h3>
               <p className="text-gray-300 text-lg md:text-xl leading-relaxed border-l-4 border-brand-accent pl-6 text-left max-w-3xl">
                 We help business founders build a strong personal brand and a clear content system that attracts trust, authority, and the right opportunities for their business.
               </p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
               <div className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-accent/30 hover:bg-white/10 transition-all duration-300 flex flex-col items-start">
                  <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <User className="w-6 h-6 text-brand-accent" />
                  </div>
                  <h5 className="text-xl font-bold text-white mb-4 group-hover:text-brand-accent transition-colors">
                    Personal Branding Strategy
                  </h5>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                    We help founders clarify their positioning, voice, and message so their personal brand reflects their real value and earns trust at scale.
                  </p>
               </div>

               <div className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-accent/30 hover:bg-white/10 transition-all duration-300 flex flex-col items-start">
                  <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Layout className="w-6 h-6 text-brand-accent" />
                  </div>
                  <h5 className="text-xl font-bold text-white mb-4 group-hover:text-brand-accent transition-colors">
                    Organic Content Systems
                  </h5>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                    We create structured content that turns your ideas into consistent, high-quality content across the right platforms without relying on guesswork.
                  </p>
               </div>

               <div className="group p-8 rounded-3xl bg-white/5 border border-white/5 hover:border-brand-accent/30 hover:bg-white/10 transition-all duration-300 flex flex-col items-start">
                  <div className="w-12 h-12 rounded-2xl bg-brand-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6 text-brand-accent" />
                  </div>
                  <h5 className="text-xl font-bold text-white mb-4 group-hover:text-brand-accent transition-colors">
                    AI-Supported Execution
                  </h5>
                  <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                    As your brand grows, we introduce trained custom AI agents that support your content creation, consistency, and scale while maintaining your voice and credibility.
                  </p>
               </div>
             </div>

             <div className="flex justify-center md:justify-start pt-10">
               <Button
                variant="primary"
                className="w-full sm:w-[340px] whitespace-nowrap"
                onClick={() => router.navigate({ to: '/booking' })}
               >
                 Book a Free Review Session
               </Button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
