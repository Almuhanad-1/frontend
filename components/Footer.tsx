import React, { useState, useEffect, useRef } from 'react';
import { Button } from './Button';
import { Loader2, CheckCircle } from 'lucide-react';
import { Link, useMatchRoute } from '@tanstack/react-router';
import { Logo } from './Logo';
import { useSubscribeMutation } from '../lib/hooks/useMutations';

export const Footer: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);
  const matchRoute = useMatchRoute();

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { mutate: subscribe, isPending, isSuccess, isError, error } = useSubscribeMutation();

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      if (footerRef.current) observer.unobserve(footerRef.current);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !name.trim()) return;

    subscribe(
      { name, email, type: 'newsletter' },
      {
        onSuccess: () => {
          setName('');
          setEmail('');
        },
      }
    );
  };

  const handleNavClick = (targetPath: string) => {
    const isCurrentPage = matchRoute({ to: targetPath });
    if (isCurrentPage) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer ref={footerRef} className="relative bg-brand-dark pt-20 pb-10 border-t border-white/10 overflow-hidden">
      
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-blue/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-brand-purple/10 blur-[100px] rounded-full pointer-events-none translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Section: Brand & Bio - Centered */}
        <div className={`max-w-3xl mx-auto flex flex-col items-center text-center transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Link to="/" className="mb-8 cursor-pointer group" onClick={() => handleNavClick('/')}>
             <Logo className="h-12 md:h-16 group-hover:scale-105 transition-transform duration-300" />
          </Link>
          <p className="text-gray-400 text-lg leading-relaxed font-light">
            We help business founders build a strong personal brand and a clear content system that attracts trust, authority, and the right opportunities for their business.
          </p>
        </div>

        {/* Middle Section: Navigation Links (Centered) */}
        <div className={`flex justify-center py-12 md:py-16 transition-all duration-1000 delay-200 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
           <nav className="flex flex-wrap justify-center gap-8 md:gap-16">
                <Link
                  to="/"
                  onClick={() => handleNavClick('/')}
                  className="text-lg font-medium transition-all duration-300 hover:-translate-y-1 text-gray-400 hover:text-white"
                >
                  Home
                </Link>
                <Link
                  to="/services"
                  onClick={() => handleNavClick('/services')}
                  className="text-lg font-medium transition-all duration-300 hover:-translate-y-1 text-gray-400 hover:text-white"
                >
                  Services
                </Link>
                <Link
                  to="/about"
                  onClick={() => handleNavClick('/about')}
                  className="text-lg font-medium transition-all duration-300 hover:-translate-y-1 text-gray-400 hover:text-white"
                >
                  About
                </Link>
                <Link
                  to="/blog"
                  onClick={() => handleNavClick('/blog')}
                  className="text-lg font-medium transition-all duration-300 hover:-translate-y-1 text-gray-400 hover:text-white"
                >
                  Blog
                </Link>
           </nav>
        </div>

        {/* Bottom Section: Newsletter & Socials */}
        <div className={`flex flex-col lg:flex-row justify-center lg:justify-between items-center lg:items-end gap-12 border-t border-white/5 pt-12 transition-all duration-1000 delay-300 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            
            {/* Left: Newsletter Form */}
            <div className="w-full lg:w-auto space-y-6 text-center lg:text-left">
               <p className="text-gray-300 font-light text-base md:text-lg">
                 Get practical personal branding and content guidance every week
               </p>
               
               <form className="flex flex-col gap-3 justify-center lg:justify-start items-stretch" onSubmit={handleSubmit}>
                  <div className="flex flex-col sm:flex-row gap-3">
                     <div className="relative group w-full sm:w-auto flex-1">
                        <input
                          type="text"
                          placeholder="Your name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 h-12 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-white/10 transition-all"
                          required
                          disabled={isPending || isSuccess}
                        />
                     </div>
                     <div className="relative group w-full sm:w-auto flex-1">
                        <input
                          type="email"
                          placeholder="Your email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 h-12 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-white/10 transition-all"
                          required
                          disabled={isPending || isSuccess}
                        />
                     </div>
                  </div>
                  <Button
                    type="submit"
                    variant="primary"
                    className="h-12 px-6 text-base w-full min-w-[120px]"
                    disabled={isPending || isSuccess}
                  >
                     {isPending ? (
                       <span className="flex items-center gap-2">
                         <Loader2 className="animate-spin" size={18} /> Subscribing...
                       </span>
                     ) : isSuccess ? (
                       <span className="flex items-center gap-2">
                         <CheckCircle size={18} /> Subscribed!
                       </span>
                     ) : (
                       'Join Now'
                     )}
                  </Button>
               </form>

               {isError && (
                 <p className="text-red-400 text-sm">
                   {error?.message || 'Failed to subscribe. Please try again.'}
                 </p>
               )}
            </div>

            {/* Right: Social Icons (YouTube, WhatsApp) */}
            <div className="flex flex-col sm:flex-row items-center gap-8 w-full lg:w-auto justify-center lg:justify-end">
               <div className="flex gap-4">
                  
                  {/* YouTube */}
                  <a 
                    href="https://www.youtube.com/channel/UCprKxUkR6a8GYicQdwh1ZiQ" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-accent/10 hover:border-brand-accent/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300 group"
                    aria-label="YouTube"
                  >
                     <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current group-hover:scale-110 transition-transform">
                        <title>YouTube</title>
                        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                     </svg>
                  </a>

                  {/* WhatsApp */}
                  <a 
                    href="https://wa.me/+971506434620" 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-brand-accent/10 hover:border-brand-accent/50 hover:shadow-[0_0_15px_rgba(34,211,238,0.2)] transition-all duration-300 group"
                    aria-label="WhatsApp"
                  >
                     <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current group-hover:scale-110 transition-transform">
                        <title>WhatsApp</title>
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                     </svg>
                  </a>

               </div>
            </div>

        </div>
        
        {/* Copyright */}
        <div className="text-center mt-16 text-gray-600 text-sm">
           © 2026 Alt Founders. All rights reserved.
        </div>

      </div>
    </footer>
  );
};