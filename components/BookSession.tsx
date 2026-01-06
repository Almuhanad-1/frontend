import React, { useState } from 'react';
import { User, Mail, Globe, MessageSquare, Loader2, Send, ChevronLeft } from 'lucide-react';
import { Button } from './Button';
import { useNavigation } from './NavigationContext';
import { Spotlight } from './Spotlight';

export const BookSession: React.FC = () => {
  const { navigateTo, previousPage } = useNavigation();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    website: '',
    message: ''
  });
  const [focus, setFocus] = useState<string | null>(null);

  const handleSubmit = ( Leeds: React.FormEvent) => {
    Leeds.preventDefault();
    setStatus('sending');

    // Prepare mailto link
    const subject = encodeURIComponent(`Session Request: ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Website/Social Links:\n${formData.website}\n\n` +
      `Message:\n${formData.message}`
    );
    
    const mailtoUrl = `mailto:desinger.pain@gmail.com?subject=${subject}&body=${body}`;
    
    // Trigger mailto
    const link = document.createElement('a');
    link.href = mailtoUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Simulate success state
    setStatus('sent');
    setTimeout(() => {
      setStatus('idle');
      navigateTo('home');
    }, 2000);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 flex items-center justify-center px-4 sm:px-6 relative overflow-hidden">
      
      {/* Animation Light Circle (Spotlight) */}
      <Spotlight />

      {/* Back Button - Updated to Fixed/Higher Z-Index */}
      <div className="fixed top-28 left-4 md:left-8 z-[150]">
         <button 
           onClick={() => navigateTo(previousPage)}
           className="flex items-center gap-2 bg-brand-card/80 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full text-white hover:text-brand-dark transition-all shadow-xl group hover:bg-brand-accent cursor-pointer pointer-events-auto"
         >
           <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform pointer-events-none" />
           <span className="font-bold text-sm pointer-events-none select-none">Back</span>
         </button>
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

            {/* Website / Social URL - Converted to Textarea */}
            <div className={`relative group transition-all duration-300 ${focus === 'website' ? 'scale-[1.01]' : ''}`}>
               <div className="absolute top-4 left-4 text-gray-500 group-focus-within:text-brand-accent transition-colors pointer-events-none">
                 <Globe size={20} />
               </div>
               <textarea
                 placeholder="Website or Social Media Links (Optional)"
                 value={formData.website}
                 onChange={(e) => setFormData({...formData, website: e.target.value})}
                 onFocus={() => setFocus('website')}
                 onBlur={() => setFocus(null)}
                 className="w-full bg-black/40 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-black/60 transition-all min-h-[80px] resize-y"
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
               />
            </div>

            <Button 
              type="submit" 
              variant="primary" 
              className="w-full text-lg h-14 mt-4"
              disabled={status === 'sending' || status === 'sent'}
            >
               {status === 'sending' ? (
                 <span className="flex items-center gap-2">
                   <Loader2 className="animate-spin" size={24} /> Processing...
                 </span>
               ) : status === 'sent' ? (
                 <span className="flex items-center gap-2 text-green-400">
                    Request Sent!
                 </span>
               ) : (
                 <span className="flex items-center gap-2">
                   Send Request <Send size={20} />
                 </span>
               )}
            </Button>
            
          </form>
        </div>
      </div>
    </div>
  );
};