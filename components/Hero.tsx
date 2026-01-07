
import React, { useState, useEffect } from 'react';
import { Check, ArrowRight, User, DollarSign, Magnet, MousePointerClick } from 'lucide-react';
import { Button } from './Button';
import { Link, useRouter } from '@tanstack/react-router';

const benefits = [
  "Stop losing customers to competitors with a stronger online presence",
  "Earn more trust and credibility with professional organic content",
  "Attract higher-quality clients who value what you offer",
  "Create a smoother, more intuitive customer journey that drives action"
];

export const Hero: React.FC = () => {
  const router = useRouter();

  const handleScrollToNewsletter = () => {
    const section = document.getElementById('newsletter-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden min-h-screen flex items-center justify-center">
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Large flowing gradients - Dark Mode */}
        <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-brand-blue/20 rounded-full blur-[120px] animate-pulse-slow transform-gpu" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-brand-purple/20 rounded-full blur-[120px] animate-pulse-slow transform-gpu" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: High-End Copywriting */}
          <div className="flex flex-col space-y-6 sm:space-y-8 relative z-20">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-3 bg-brand-card/80 backdrop-blur-xl border border-white/10 rounded-full px-5 py-2 w-fit shadow-[0_0_20px_rgba(34,211,238,0.1)] animate-fade-in-up opacity-0 transition-all duration-300 max-w-full lg:max-w-none">
               <span className="flex h-2.5 w-2.5 rounded-full bg-brand-accent shadow-[0_0_8px_rgba(34,211,238,0.8)] flex-shrink-0"></span>
               <span className="text-xs sm:text-sm md:text-base font-bold text-brand-accent tracking-wide uppercase whitespace-normal lg:whitespace-nowrap text-left leading-none">
                 Organic content & personal brand for business founders
               </span>
            </div>
            
            {/* Headline: Cleaned up breaks to ensure "leads, sales" stay together */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-[1.1] lg:leading-[1.15] tracking-tight animate-fade-in-up opacity-0 transform-gpu backface-hidden pb-2" style={{animationDelay: '0.1s'}}>
              Frustrated that your <br className="hidden sm:block" /> business is not getting the <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-blue drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
                leads, sales, and revenue
              </span> <br className="hidden sm:block" /> it truly deserves?
            </h1>
            
            {/* Sub-paragraph Refined */}
            <p className="text-lg sm:text-xl md:text-2xl text-gray-400 leading-relaxed font-light max-w-2xl animate-fade-in-up opacity-0" style={{animationDelay: '0.2s'}}>
              Are you ready for an online presence that reflects your business's real value and attracts qualified leads with a full organic content funnel built to convert?
            </p>

            <div className="space-y-6 pt-2 animate-fade-in-up opacity-0" style={{animationDelay: '0.3s'}}>
              <p className="text-lg sm:text-xl font-bold text-white border-l-4 border-brand-accent pl-4">
                We build sustainable engines that help your business:
              </p>
              <ul className="space-y-3 sm:space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start group">
                    <div className="flex-shrink-0 mt-1.5 mr-4">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-brand-accent to-brand-blue text-brand-dark flex items-center justify-center shadow-glow-blue group-hover:scale-110 transition-transform duration-300">
                        <Check size={12} strokeWidth={4} />
                      </div>
                    </div>
                    <span className="text-gray-300 font-medium text-base sm:text-lg group-hover:text-white transition-colors">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-fade-in-up opacity-0" style={{animationDelay: '0.4s'}}>
              <Button
                variant="primary"
                className="group w-full sm:w-auto min-w-[280px] whitespace-nowrap"
                onClick={() => router.navigate({ to: '/booking' })}
              >
                Book a Free Review Session
                <ArrowRight className="ml-2 w-10 h-10 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                variant="secondary" 
                className="w-full sm:w-auto min-w-[280px] whitespace-nowrap"
                onClick={handleScrollToNewsletter}
              >
                Send Me Weekly Tips
              </Button>
            </div>
          </div>

          {/* Right Column: Magnetic Customer Journey Visual */}
          <div className="relative h-[350px] sm:h-[400px] lg:h-[500px] w-full mt-8 lg:-mt-10 select-none pointer-events-none lg:pointer-events-auto animate-fade-in-up opacity-0 transform-gpu backface-hidden" style={{animationDelay: '0.5s'}}>
             
             {/* Scene Container */}
             <div className="relative w-full h-full perspective-1000 transform-style-3d scale-75 sm:scale-90 lg:scale-95 origin-center">
                
                {/* Magnetic Field Lines (Background) */}
                <svg className="absolute inset-0 w-full h-full z-0 opacity-40" viewBox="0 0 600 600" preserveAspectRatio="none">
                   <defs>
                     <linearGradient id="gradient-line" x1="0%" y1="0%" x2="100%" y2="100%">
                       <stop offset="0%" stopColor="rgba(74, 222, 128, 0)" />
                       <stop offset="50%" stopColor="rgba(74, 222, 128, 0.5)" />
                       <stop offset="100%" stopColor="rgba(34, 211, 238, 0.8)" />
                     </linearGradient>
                   </defs>

                   {/* Background Curves representing organic flow */}
                   <path d="M 120 180 Q 250 250 300 300" fill="none" stroke="url(#gradient-line)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse-slow" />
                   <path d="M 120 420 Q 250 350 300 300" fill="none" stroke="url(#gradient-line)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse-slow" style={{animationDelay: '1s'}} />
                   <path d="M 60 300 Q 150 300 300 300" fill="none" stroke="url(#gradient-line)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse-slow" style={{animationDelay: '2s'} } />
                   <path d="M 200 100 Q 300 200 300 300" fill="none" stroke="url(#gradient-line)" strokeWidth="2" strokeDasharray="5,5" className="animate-pulse-slow" style={{animationDelay: '1.5s'}} />
                </svg>

                {/* The Magnet - Centered (Organic Authority) */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 animate-float-slow will-change-transform backface-hidden transform-gpu">
                   <div className="relative">
                      <div className="absolute inset-0 bg-brand-accent/30 blur-[60px] rounded-full"></div>
                      <Magnet 
                        size={180} 
                        strokeWidth={1}
                        className="text-white drop-shadow-[0_0_20px_rgba(34,211,238,0.8)] transform rotate-[80deg] w-[140px] h-[140px] sm:w-[160px] sm:h-[160px]" 
                        fill="rgba(11, 16, 33, 0.8)"
                      />
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] flex justify-center items-center pointer-events-none">
                         <div className="w-full h-full border-t-2 border-l-2 border-white/20 rounded-full animate-ping opacity-20 absolute" style={{ animationDuration: '3s' }} />
                         <div className="w-3/4 h-3/4 border-t-2 border-l-2 border-white/20 rounded-full animate-ping opacity-30 absolute delay-1000" style={{ animationDuration: '3s', animationDelay: '1.5s' }} />
                      </div>
                   </div>
                </div>

                {/* Floating Potential Clients */}
                <div className="absolute top-[25%] left-[10%] animate-float-delayed z-10 will-change-transform backface-hidden transform-gpu">
                   <div className="flex flex-col items-center group scale-90 sm:scale-100">
                      <div className="bg-brand-dark/80 backdrop-blur-md border border-green-400/50 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full mb-2 whitespace-nowrap shadow-[0_0_15px_rgba(74,222,128,0.3)] animate-bounce-subtle">
                         Found you on Google!
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-green-500/40 blur-lg rounded-full animate-pulse"></div>
                        <User className="w-10 h-10 sm:w-12 sm:h-12 text-green-400 relative z-10" strokeWidth={2.5} />
                        <ArrowRight className="absolute -right-6 top-1/2 -translate-y-1/2 text-white/50 w-4 h-4 rotate-45" />
                      </div>
                   </div>
                </div>

                <div className="absolute top-[45%] left-[0%] animate-float z-10 will-change-transform backface-hidden transform-gpu">
                   <div className="flex flex-col items-center group scale-90 sm:scale-100">
                      <div className="bg-brand-dark/80 backdrop-blur-md border border-green-400/50 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full mb-2 whitespace-nowrap shadow-[0_0_15px_rgba(34,211,238,0.3)] animate-bounce-subtle" style={{animationDelay: '1s'}}>
                         Great content!
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-green-500/40 blur-lg rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
                        <div className="flex">
                           <User className="w-10 h-10 sm:w-12 sm:h-12 text-green-400 relative z-10" strokeWidth={2.5} />
                           <MousePointerClick className="w-5 h-5 sm:w-6 sm:h-6 text-white absolute -right-2 top-0 drop-shadow-lg" />
                        </div>
                      </div>
                   </div>
                </div>

                <div className="absolute bottom-[25%] left-[10%] animate-float-delayed z-10 will-change-transform backface-hidden transform-gpu" style={{animationDelay: '1.5s'}}>
                   <div className="flex flex-col items-center group scale-90 sm:scale-100">
                      <div className="bg-brand-dark/80 backdrop-blur-md border border-green-400/50 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full mb-2 whitespace-nowrap shadow-[0_0_15px_rgba(34,211,238,0.3)] animate-bounce-subtle" style={{animationDelay: '0.2s'}}>
                         You're the expert!
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-green-500/40 blur-lg rounded-full animate-pulse" style={{animationDelay: '0.8s'}}></div>
                        <User className="w-10 h-10 sm:w-12 sm:h-12 text-green-400 relative z-10" strokeWidth={2.5} />
                        <Check className="absolute -right-2 -bottom-2 text-white bg-green-500 rounded-full p-0.5 w-5 h-5 shadow-lg" />
                      </div>
                   </div>
                </div>
                
                 <div className="absolute top-[5%] left-[45%] animate-float z-10 will-change-transform backface-hidden transform-gpu">
                   <div className="flex flex-col items-center group scale-90 sm:scale-100">
                      <div className="bg-brand-dark/80 backdrop-blur-md border border-green-400/50 text-green-400 text-xs font-bold px-3 py-1.5 rounded-full mb-2 whitespace-nowrap shadow-[0_0_15px_rgba(74,222,128,0.3)] animate-bounce-subtle" style={{animationDelay: '1.2s'}}>
                         Sustainable growth!
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-green-500/40 blur-lg rounded-full animate-pulse" style={{animationDelay: '0.3s'}}></div>
                        <User className="w-10 h-10 sm:w-12 sm:h-12 text-green-400 relative z-10" strokeWidth={2.5} />
                      </div>
                   </div>
                </div>

                <div className="absolute top-[35%] left-[35%] animate-float z-20 will-change-transform backface-hidden transform-gpu">
                   <div className="flex flex-col items-center group relative scale-90 sm:scale-100">
                      <div className="bg-gradient-to-r from-brand-accent to-brand-blue border border-white/20 text-white text-xs font-bold px-4 py-2 rounded-full mb-2 whitespace-nowrap shadow-[0_0_25px_rgba(34,211,238,0.6)]">
                         Ready to scale!
                      </div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-brand-accent/50 blur-xl rounded-full animate-pulse"></div>
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-brand-dark border-2 border-brand-accent flex items-center justify-center relative z-10 shadow-2xl">
                           <User className="w-7 h-7 sm:w-8 sm:h-8 text-brand-accent" strokeWidth={3} />
                           <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 bg-green-500 rounded-full flex items-center justify-center border-2 border-brand-dark animate-bounce" style={{animationDuration: '2s'}}>
                             <DollarSign size={14} className="text-white font-bold" />
                           </div>
                        </div>
                      </div>
                   </div>
                </div>

             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
