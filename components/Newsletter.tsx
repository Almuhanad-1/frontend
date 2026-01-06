
import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Mail, Loader2 } from 'lucide-react';
import { Button } from './Button';

export const Newsletter: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState<'name' | 'email' | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    const subject = encodeURIComponent("Newsletter Signup Request");
    const body = encodeURIComponent(`New subscriber details:\n\nName: ${formData.name}\nEmail: ${formData.email}`);
    const mailtoUrl = `mailto:desinger.pain@gmail.com?subject=${subject}&body=${body}`;
    
    const link = document.createElement('a');
    link.href = mailtoUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    setStatus('sent');
    setFormData({ name: '', email: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section id="newsletter-section" ref={sectionRef} className="relative py-12 md:py-24 lg:py-32 overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[400px] md:h-[600px] bg-brand-accent/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 3D Perspective Container */}
        <div 
           className={`relative w-full md:aspect-[2/1] lg:aspect-[2.5/1] transition-all duration-[1500ms] ease-out transform ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}
        >
            {/* Clipped SVG Container to prevent lines sticking out of rounded corners */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none border border-white/10">
                <svg className="w-full h-full" preserveAspectRatio="none">
                   <defs>
                      <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                         <stop offset="0%" stopColor="rgba(34, 211, 238, 0.05)" />
                         <stop offset="50%" stopColor="rgba(34, 211, 238, 0.4)" />
                         <stop offset="100%" stopColor="rgba(34, 211, 238, 0.05)" />
                      </linearGradient>
                   </defs>
                   
                   {/* Diagonal Connection Lines - Adjusted to match the 10% md:inset perfectly */}
                   {/* Top Left */}
                   <line x1="0" y1="0" x2="10%" y2="10%" stroke="url(#line-gradient)" strokeWidth="1" className="opacity-40" />
                   
                   {/* Top Right */}
                   <line x1="100%" y1="0" x2="90%" y2="10%" stroke="url(#line-gradient)" strokeWidth="1" className="opacity-40" />
                   
                   {/* Bottom Right */}
                   <line x1="100%" y1="100%" x2="90%" y2="90%" stroke="url(#line-gradient)" strokeWidth="1" className="opacity-40" />
                   
                   {/* Bottom Left */}
                   <line x1="0" y1="100%" x2="10%" y2="90%" stroke="url(#line-gradient)" strokeWidth="1" className="opacity-40" />
                </svg>
            </div>

            {/* Inner Content "Room" */}
            <div className="
               relative w-auto mx-4 my-8 p-6
               md:absolute md:inset-[10%] md:w-auto md:h-auto md:m-0 md:p-12
               bg-brand-card/60 backdrop-blur-xl border border-white/10 shadow-glass-dark rounded-2xl 
               flex items-center justify-center 
               overflow-hidden group
            ">
               
               {/* Inner Glow */}
               <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-50 pointer-events-none"></div>
               
               {/* Content Container */}
               <div className="relative z-10 w-full max-w-3xl text-center space-y-6 md:space-y-8">
                  
                  <div className="space-y-4">
                     <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                        Get clear, actionable guidance for <br className="hidden md:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-500">
                           your personal brand and content system
                        </span>
                     </h2>
                     <p className="text-gray-300 text-sm md:text-lg font-light max-w-2xl mx-auto leading-relaxed">
                        Each week, you will receive practical tips on personal branding, organic content strategy, and authority building that drives trust and conversions.
                     </p>
                  </div>

                  {/* Form */}
                  <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto pt-2 items-center">
                     
                     {/* Name Input */}
                     <div className={`relative flex-1 w-full group/input ${focus === 'name' ? 'scale-[1.02]' : ''} transition-transform`}>
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                           <User size={18} className={`transition-colors ${focus === 'name' ? 'text-brand-accent' : 'text-gray-500'}`} />
                        </div>
                        <input 
                           type="text" 
                           placeholder="Name" 
                           value={formData.name}
                           onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                           onFocus={() => setFocus('name')}
                           onBlur={() => setFocus(null)}
                           className="w-full h-[58px] bg-black/30 border border-white/10 rounded-xl pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-black/50 transition-all"
                           required
                        />
                     </div>

                     {/* Email Input */}
                     <div className={`relative flex-1 w-full group/input ${focus === 'email' ? 'scale-[1.02]' : ''} transition-transform`}>
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                           <Mail size={18} className={`transition-colors ${focus === 'email' ? 'text-brand-accent' : 'text-gray-500'}`} />
                        </div>
                        <input 
                           type="email" 
                           placeholder="Email" 
                           value={formData.email}
                           onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                           onFocus={() => setFocus('email')}
                           onBlur={() => setFocus(null)}
                           className="w-full h-[58px] bg-black/30 border border-white/10 rounded-xl pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-black/50 transition-all"
                           required
                        />
                     </div>

                     {/* Button */}
                     <Button 
                        type="submit" 
                        variant="primary" 
                        className="whitespace-nowrap px-8 md:px-10 h-[58px] w-full md:w-auto text-base md:text-lg"
                        disabled={status === 'sending' || status === 'sent'}
                     >
                        {status === 'sending' ? (
                          <span className="flex items-center gap-2">
                            <Loader2 className="animate-spin" size={20} /> Opening...
                          </span>
                        ) : status === 'sent' ? (
                          'Opened!'
                        ) : (
                          'Join Now'
                        )}
                     </Button>
                  </form>
                  
               </div>
            </div>

        </div>
      </div>
    </section>
  );
};
