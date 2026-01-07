import React from 'react';
import { ArrowRight, ShieldAlert, EyeOff, Unlink, TrendingDown, HeartHandshake, Microscope, TrendingUp, ShieldCheck, Target, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { Link, useRouter } from '@tanstack/react-router';
import { Newsletter } from './Newsletter';

export const AboutPage: React.FC = () => {
  const router = useRouter();
  
  const partners = [
    {
      name: "Bader Owdat",
      role: "Co-Founder",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Mohammed Hosni",
      role: "Co-founder",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop"
    },
    {
      name: "Reel Elfai",
      role: "Co-founder",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&auto=format&fit=crop"
    }
  ];

  const values = [
    {
      title: "Committed to improving every part of your digital presence",
      description: "We approach every business as a long-term partner, not a project. Our focus is on improving how customers experience, understand, and trust your brand across every digital touchpoint, so your online presence supports real business growth.",
      icon: <HeartHandshake className="text-brand-accent" size={28} />,
      step: "01"
    },
    {
      title: "Guided by insight, not assumptions",
      description: "All recommendations come from research, customer behavior, and real data. Nothing is built on trends, subjective opinions, or guesswork. The strategy behind your content creation, website, and customer experience always has a reason.",
      icon: <Microscope className="text-brand-purple" size={28} />,
      step: "02"
    },
    {
      title: "Focused on meaningful business results",
      description: "Clarity, trust, and better-quality leads are at the center of every collaboration. Whether we're improving messaging, designing the journey, or refining your website, the goal is always the same: stronger performance and a smoother path for your customers.",
      icon: <TrendingUp className="text-green-400" size={28} />,
      step: "03"
    },
    {
      title: "Reliable, consistent, and easy to work with",
      description: "Clear communication and professionalism are non-negotiable. You'll always know what's happening, why it matters, and how it supports your goals. Our role is to make the process simple, structured, and supportive from start to finish.",
      icon: <ShieldCheck className="text-brand-blue" size={28} />,
      step: "04"
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-0 overflow-x-hidden">
      
      {/* ---------------- SECTION 1: HERO (PARTNERS) ---------------- */}
      <div className="text-center px-4 mb-16 animate-fade-in-up">
         <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
           Meet your <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-blue">Alt Founders Partners</span>
         </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 mb-32 relative z-20">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {partners.map((partner, index) => (
              <div 
                key={index} 
                className="flex flex-col animate-fade-in-up group"
                style={{ animationDelay: `${0.2 + (index * 0.1)}s` }}
              >
                <div className="aspect-[4/5] bg-brand-card relative p-3 border border-white/10 shadow-2xl transition-all duration-500 hover:border-brand-accent/50 group-hover:translate-y-[-8px]">
                   <div className="w-full h-full border border-white/5 relative overflow-hidden bg-brand-card">
                      <img 
                        src={partner.image} 
                        alt={partner.name}
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-noise opacity-20 pointer-events-none"></div>
                   </div>
                </div>
                <div className="mt-6 text-left">
                   <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-brand-accent transition-colors">
                     {partner.name}
                   </h3>
                   <p className="text-gray-400 font-medium text-base mt-1">
                     {partner.role}
                   </p>
                </div>
              </div>
            ))}
         </div>
      </div>

      {/* ---------------- SECTION 2: ORIGIN STORY ---------------- */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
         <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-purple/5 blur-[120px] rounded-full pointer-events-none" />
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center md:text-left">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
               <div className="flex flex-col space-y-8 animate-fade-in-up">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
                     We did not start Alt Founders because we wanted to build another business. We started because we kept seeing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-purple">same problem repeat itself.</span>
                  </h2>
                  <div className="space-y-6 text-lg text-gray-300 font-light leading-relaxed">
                     <p>Companies were investing heavily in content creation, websites, campaigns, and digital presence, yet their results showed very little improvement.</p>
                     <div className="pl-6 border-l-2 border-brand-accent/30">
                        <p className="text-brand-accent font-medium text-xl italic">The issue was not budget. It was impact.</p>
                     </div>
                     <p>Alt Founders was built to close that gap. Our mission is to transform digital presence into a high-performance growth engine that builds authority, earns trust, and delivers measurable results.</p>
                  </div>
                  <div className="pt-4">
                     <Button variant="primary" className="group w-full sm:w-[340px] whitespace-nowrap" onClick={() => router.navigate({ to: '/booking' })}>
                        Book a Free Review Session
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                     </Button>
                  </div>
               </div>
               <div className="relative h-[500px] w-full flex items-center justify-center animate-fade-in-up">
                  <div className="relative w-full max-w-md h-[450px] bg-brand-card/40 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex items-center justify-center group">
                     <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
                     <div className="relative z-10 w-48 h-64 bg-brand-dark/80 border border-white/20 rounded-xl shadow-2xl flex flex-col overflow-hidden transform transition-transform duration-700 group-hover:scale-105">
                        <div className="h-6 bg-white/5 border-b border-white/10 flex items-center px-3 gap-1.5">
                           <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                           <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                           <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                        </div>
                        <div className="p-4 space-y-3 opacity-50">
                           <div className="h-4 w-3/4 bg-white/20 rounded"></div>
                           <div className="h-20 w-full bg-white/10 rounded"></div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* ---------------- SECTION 3: MISSION & VALUES (ENHANCED JOURNEY) ---------------- */}
      <section className="py-24 lg:py-40 relative overflow-hidden bg-brand-dark/50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-28 animate-fade-in-up">
               <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-accent/10 border border-brand-accent/20 mb-6">
                  <Sparkles size={16} className="text-brand-accent" />
                  <span className="text-xs font-bold text-brand-accent tracking-widest uppercase">Our Philosophy</span>
               </div>
               <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight">
                  Our mission and values
               </h2>
            </div>

            <div className="relative">
               {/* Central Timeline Spine */}
               <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-brand-accent via-brand-purple to-brand-blue opacity-20"></div>
               
               {/* Animated Travel Light (Slower 6s Duration) */}
               <div className="absolute left-4 md:left-1/2 top-0 w-px h-full md:-translate-x-1/2 pointer-events-none overflow-hidden hidden md:block">
                  <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-transparent via-brand-accent to-transparent shadow-[0_0_30px_rgba(34,211,238,0.8)] animate-drop-light"></div>
                  <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-transparent via-brand-purple to-transparent shadow-[0_0_30px_rgba(217,70,239,0.8)] animate-drop-light" style={{ animationDelay: '3s' }}></div>
               </div>

               <div className="space-y-24 md:space-y-0">
                  {values.map((value, index) => (
                    <div 
                      key={index} 
                      className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
                    >
                      {/* Central Milestone Dot */}
                      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-dark border-2 border-brand-accent z-30 flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.3)] md:top-1/2 md:-translate-y-1/2">
                         <div className="w-4 h-4 rounded-full bg-brand-accent animate-pulse"></div>
                      </div>

                      {/* Visual Connecting Arm - Desktop Only */}
                      <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 h-px bg-gradient-to-r ${index % 2 === 0 ? 'from-brand-accent/30 to-transparent right-1/2 w-[10%]' : 'from-transparent to-brand-accent/30 left-1/2 w-[10%]'} pointer-events-none`}></div>

                      {/* Card Column */}
                      <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pr-24' : 'md:pl-24'}`}>
                        <div 
                           className="group relative bg-brand-card/40 backdrop-blur-xl border border-white/10 hover:border-brand-accent hover:shadow-glow-blue p-8 md:p-10 rounded-[2.5rem] transition-all duration-500 animate-fade-in-up shadow-glass-dark"
                           style={{ animationDelay: `${index * 0.1}s` }}
                        >
                           {/* Step Indicator Top-Right */}
                           <div className="absolute top-8 right-8 text-6xl font-black text-white/5 select-none pointer-events-none group-hover:text-brand-accent/5 transition-colors">
                              {value.step}
                           </div>

                           <div className="mb-6 flex items-center gap-4">
                              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:scale-110 group-hover:bg-brand-accent/5 group-hover:border-brand-accent/30 transition-all duration-300">
                                 {value.icon}
                              </div>
                              <div className="h-px flex-grow bg-white/10"></div>
                           </div>

                           <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-brand-accent transition-colors leading-tight">
                              {value.title}
                           </h3>
                           <p className="text-gray-400 font-light leading-relaxed group-hover:text-gray-100 transition-colors">
                              {value.description}
                           </p>

                           {/* Bottom Accent Glow */}
                           <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-brand-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </div>
                      </div>

                      {/* Empty Balanced Column */}
                      <div className="hidden md:block md:w-1/2"></div>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* ---------------- SECTION 4: TESTIMONIAL ---------------- */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="relative rounded-3xl bg-brand-card/80 backdrop-blur-2xl border border-white/10 p-8 md:p-12 shadow-2xl animate-fade-in-up">
              <div className="flex flex-col gap-8">
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
                    <div className="flex items-center gap-4">
                       <div className="w-16 h-16 rounded-full border-2 border-brand-accent p-0.5 shadow-glow-blue">
                          <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop" alt="Bader Owdat" className="w-full h-full rounded-full object-cover" />
                       </div>
                       <div>
                          <h3 className="text-xl font-bold text-white">Bader Owdat</h3>
                          <p className="text-gray-400 text-sm">Co-Founder at twins</p>
                       </div>
                    </div>
                    <div className="flex flex-col items-end leading-none">
                       <span className="text-2xl font-black text-yellow-500 uppercase">TWiNS</span>
                       <span className="text-[0.6rem] tracking-[0.3em] text-gray-400 uppercase">INTERIOR DESIGN</span>
                    </div>
                 </div>
                 <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-light italic">
                   "They played a key role in elevating our digital presence and customer journey at Twins Interior Design. They successfully designed and optimized our full client experience across social media, our website, and paid advertising. This collaboration significantly increased audience trust and improved our lead conversions."
                 </p>
              </div>
           </div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
};