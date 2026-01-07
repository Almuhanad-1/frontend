import React, { useState } from 'react';
import { Link, useRouter } from '@tanstack/react-router';
import { User, Mail, Globe, MessageSquare, Loader2, Send, ChevronLeft, CheckCircle } from 'lucide-react';
import { Button } from './Button';
import { Spotlight } from './Spotlight';
import { useBookingMutation } from '../lib/hooks/useMutations';

export const BookSession: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [focus, setFocus] = useState<string | null>(null);
  const { mutate: submitBooking, isPending, isSuccess, isError, error } = useBookingMutation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    submitBooking(formData, {
      onSuccess: () => {
        setFormData({ name: '', email: '', company: '', message: '' });
        setTimeout(() => {
          router.navigate({ to: '/' });
        }, 2000);
      },
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-4 sm:px-6 relative overflow-hidden">
      
      {/* Animation Light Circle (Spotlight) */}
      <Spotlight />

      {/* Back Button */}
      <div className="fixed top-28 left-4 md:left-8 z-[150]">
         <Link
           to="/"
           className="flex items-center gap-2 bg-brand-card/80 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full text-white hover:text-brand-dark transition-all shadow-xl group hover:bg-brand-accent cursor-pointer pointer-events-auto"
         >
           <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform pointer-events-none" />
           <span className="font-bold text-sm pointer-events-none select-none">Back</span>
         </Link>
      </div>

      {/* Background Ambience */}
      <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/20 rounded-full blur-[120px] animate-pulse-slow pointer-events-none" />

      <div className="w-full max-w-2xl relative z-10 animate-fade-in-up">
        
        {/* Card */}
        <div className="bg-brand-card/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-glass-dark relative overflow-hidden">
          
          {/* Decorative Top Border */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-accent to-transparent opacity-50"></div>

          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Book Your Free <span className="text-brand-accent">Review Session</span>
            </h1>
            <p className="text-gray-400 leading-relaxed">
              Tell us about your business, and let's find the best way to improve your digital presence.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Name */}
            <div className={`relative group transition-all duration-300 ${focus === 'name' ? 'scale-[1.01]' : ''}`}>
               <div className="absolute top-4 left-4 text-gray-500 group-focus-within:text-brand-accent transition-colors pointer-events-none">
                 <User size={20} />
               </div>
               <input
                 type="text"
                 placeholder="Your Name"
                 value={formData.name}
                 onChange={(e) => setFormData({...formData, name: e.target.value})}
                 onFocus={() => setFocus('name')}
                 onBlur={() => setFocus(null)}
                 className="w-full bg-black/40 border border-white/10 rounded-xl py-4 h-16 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-black/60 transition-all"
                 required
                 disabled={isPending || isSuccess}
               />
            </div>

            {/* Email */}
            <div className={`relative group transition-all duration-300 ${focus === 'email' ? 'scale-[1.01]' : ''}`}>
               <div className="absolute top-4 left-4 text-gray-500 group-focus-within:text-brand-accent transition-colors pointer-events-none">
                 <Mail size={20} />
               </div>
               <input
                 type="email"
                 placeholder="Email Address"
                 value={formData.email}
                 onChange={(e) => setFormData({...formData, email: e.target.value})}
                 onFocus={() => setFocus('email')}
                 onBlur={() => setFocus(null)}
                 className="w-full bg-black/40 border border-white/10 rounded-xl py-4 h-16 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-black/60 transition-all"
                 required
               />
            </div>

            {/* Company */}
            <div className={`relative group transition-all duration-300 ${focus === 'company' ? 'scale-[1.01]' : ''}`}>
               <div className="absolute top-4 left-4 text-gray-500 group-focus-within:text-brand-accent transition-colors pointer-events-none">
                 <Globe size={20} />
               </div>
               <input
                 type="text"
                 placeholder="Company Name (Optional)"
                 value={formData.company}
                 onChange={(e) => setFormData({...formData, company: e.target.value})}
                 onFocus={() => setFocus('company')}
                 onBlur={() => setFocus(null)}
                 className="w-full bg-black/40 border border-white/10 rounded-xl py-4 h-16 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-black/60 transition-all"
                 disabled={isPending || isSuccess}
               />
            </div>

            {/* Message Body */}
            <div className={`relative group transition-all duration-300 ${focus === 'message' ? 'scale-[1.01]' : ''}`}>
               <div className="absolute top-4 left-4 text-gray-500 group-focus-within:text-brand-accent transition-colors pointer-events-none">
                 <MessageSquare size={20} />
               </div>
               <textarea
                 placeholder="Briefly describe your business goals and the specific challenges you'd like to solve..."
                 value={formData.message}
                 onChange={(e) => setFormData({...formData, message: e.target.value})}
                 onFocus={() => setFocus('message')}
                 onBlur={() => setFocus(null)}
                 className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-black/60 transition-all min-h-[160px] resize-y"
                 required
                 disabled={isPending || isSuccess}
               />
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full text-lg h-14 mt-4"
              disabled={isPending || isSuccess}
            >
               {isPending ? (
                 <span className="flex items-center gap-2">
                   <Loader2 className="animate-spin" size={24} /> Sending...
                 </span>
               ) : isSuccess ? (
                 <span className="flex items-center gap-2">
                    <CheckCircle size={24} /> Request Sent!
                 </span>
               ) : (
                 <span className="flex items-center gap-2">
                   Send Request <Send size={20} />
                 </span>
               )}
            </Button>

            {isError && (
              <p className="text-red-400 text-sm mt-4 text-center">
                {error?.message || 'Failed to submit booking. Please try again.'}
              </p>
            )}
            
          </form>
        </div>
      </div>
    </div>
  );
};