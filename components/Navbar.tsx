
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Menu, X } from 'lucide-react';
import { Button } from './Button';
import { NavItem } from '../types';
import { useNavigation } from './NavigationContext';
import { Logo } from './Logo';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { navigateTo, currentPage } = useNavigation();

  // Dynamic Nav Items based on current page
  const navItems: NavItem[] = [
    { label: 'Home', href: '#', isActive: currentPage === 'home' },
    { label: 'Services', href: '#', isActive: currentPage === 'services' },
    { label: 'About', href: '#', isActive: currentPage === 'about' },
    { label: 'Blog', href: '#', isActive: currentPage === 'blog' },
  ];

  const handleNavClick = (label: string) => {
    if (label === 'Home') navigateTo('home');
    if (label === 'Services') navigateTo('services');
    if (label === 'About') navigateTo('about');
    if (label === 'Blog') navigateTo('blog');
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled 
            ? 'bg-brand-dark/80 backdrop-blur-xl border-b border-white/5 py-3 shadow-lg shadow-brand-accent/5' 
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <div 
              className="flex-shrink-0 flex items-center group cursor-pointer z-50"
              onClick={() => navigateTo('home')}
            >
              <Logo className="h-8 md:h-10 hover:scale-105 transition-transform duration-300" />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-6 xl:space-x-10">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item.label)}
                  className={`relative py-1 text-sm uppercase tracking-widest font-medium transition-colors duration-300 group ${
                    item.isActive 
                      ? 'text-brand-accent' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                  {item.isActive && (
                      <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-accent shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
                  )}
                  <span className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-accent to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] origin-center opacity-80"></span>
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button variant="nav" onClick={() => navigateTo('booking')}>
                Book a Free Review Session
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center z-50">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-brand-accent focus:outline-none transition-colors"
                aria-expanded={isOpen}
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && createPortal(
        <div className="lg:hidden fixed inset-0 z-[99] bg-[#0e1224]/98 backdrop-blur-2xl border-t border-white/10 animate-in slide-in-from-top-5 duration-200 pt-24">
          <div className="px-6 pb-8 space-y-4 flex flex-col h-full overflow-y-auto">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.label)}
                className={`block w-full text-left py-5 text-2xl border-b border-white/5 transition-all ${
                  item.isActive 
                    ? 'font-bold text-brand-accent pl-4 border-l-4 border-brand-accent bg-white/5' 
                    : 'font-medium text-gray-400 hover:pl-2 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-6 mt-auto pb-8">
              <Button 
                variant="primary" 
                className="w-full justify-center h-14 text-lg"
                onClick={() => {
                  setIsOpen(false);
                  navigateTo('booking');
                }}
              >
                Book a Free Review Session
              </Button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
