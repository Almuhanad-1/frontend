import React, { useState, useEffect } from 'react';
import { ChevronLeft, CheckCircle2, Loader2, Send, AlertCircle } from 'lucide-react';
import { Button } from './Button';
import { useNavigation } from './NavigationContext';

export const LeadCapturePage: React.FC = () => {
  const { navigateTo } = useNavigation();
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [formData, setFormData] = useState({ firstName: '', email: '' });
  const [errors, setErrors] = useState<{ firstName?: boolean; email?: boolean }>({});
  const [shake, setShake] = useState(false);

  const validate = () => {
    const newErrors: { firstName?: boolean; email?: boolean } = {};
    if (!formData.firstName.trim()) newErrors.firstName = true;
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = true;
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      return;
    }

    setStatus('sending');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('sent');
    }, 1500);
  };

  // Clear error when user types
  const handleInputChange = (field: 'firstName' | 'email', value: string) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: false });
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col items-center pt-24 pb-20 relative overflow-hidden">
      
      {/* Top Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-12 z-[110] bg-brand-card/90 border-b border-white/5 backdrop-blur-xl overflow-hidden">
          {/* Progress fill - Updated to Solid Premium Gradient without animation */}
          <div 
            className="absolute top-0 left-0 h-full transition-all duration-1000 ease-out shadow-[0_0_30px_rgba(34,211,238,0.4)] z-10"
            style={{ 
                width: '75%', 
                backgroundImage: 'linear-gradient(to right, #2563eb, #22d3ee)'
            }}
          ></div>
          
          <div className="absolute inset-0 flex items-center justify-center z-0">
              <span className="text-gray-400 font-bold text-xs md:text-sm tracking-[0.2em] uppercase select-none">
                Last step - almost there
              </span>
          </div>

          <div 
            className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none transition-all duration-1000 ease-out"
            style={{ clipPath: 'inset(0 25% 0 0)' }}
          >
              <span className="text-brand-dark font-black text-xs md:text-sm tracking-[0.2em] uppercase select-none">
                Last step - almost there
              </span>
          </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-6px); }
          40%, 80% { transform: translateX(6px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>

      {/* Back Button - Fixed Z-Index Issue */}
      <div className="fixed top-24 left-4 md:left-8 z-[150]">
         <button 
           onClick={() => navigateTo('blog')}
           className="flex items-center gap-2 text-gray-400 hover:text-brand-accent transition-all group px-5 py-2.5 bg-brand-card/60 backdrop-blur-md rounded-full border border-white/5 hover:border-brand-accent/30 shadow-xl pointer-events-auto"
         >
           <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
           <span className="font-bold text-sm tracking-wide">Back to Article</span>
         </button>
      </div>

      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid-pattern opacity-10 pointer-events-none"></div>

      {/* Main Content Card */}
      <div className={`w-full max-w-2xl px-4 mt-20 md:mt-12 animate-fade-in-up ${shake ? 'animate-shake' : ''}`}>
        <div className="bg-brand-card/40 backdrop-blur-2xl border-2 border-dashed border-white/10 rounded-[2.5rem] p-10 md:p-16 flex flex-col items-center text-center shadow-2xl relative">
            
            {/* Header Icon/Badge */}
            <div className="w-20 h-20 rounded-2xl bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center text-brand-accent mb-10 shadow-glow-blue rotate-3">
                <CheckCircle2 size={36} />
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
               "Get Leads" training sent to <br className="hidden md:block" /> your inbox
            </h1>

            <p className="text-gray-400 text-lg mb-12 max-w-md font-light leading-relaxed">
                Enter your details below to receive the <span className="text-white font-medium">Content Distribution Checklist</span> and your exclusive access to the free training.
            </p>

            <form onSubmit={handleSubmit} className="w-full space-y-6" noValidate>
                <div className="space-y-6">
                    {/* First Name Field */}
                    <div className="space-y-2 text-left">
                        <input 
                          type="text" 
                          placeholder="First Name" 
                          value={formData.firstName}
                          onChange={(e) => handleInputChange('firstName', e.target.value)}
                          className={`w-full h-16 px-6 bg-white/5 border ${errors.firstName ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-white/10'} rounded-2xl text-white text-lg placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-white/10 transition-all`}
                        />
                        {errors.firstName && (
                          <div className="flex items-center gap-1.5 text-red-400 text-[11px] font-bold uppercase tracking-wider animate-in fade-in slide-in-from-top-1 duration-200 pl-2">
                             <AlertCircle size={14} /> Please complete this required field.
                          </div>
                        )}
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2 text-left">
                        <input 
                          type="email" 
                          placeholder="Email*" 
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={`w-full h-16 px-6 bg-white/5 border ${errors.email ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-white/10'} rounded-2xl text-white text-lg placeholder-gray-500 focus:outline-none focus:border-brand-accent/50 focus:bg-white/10 transition-all`}
                        />
                        {errors.email && (
                          <div className="flex items-center gap-1.5 text-red-400 text-[11px] font-bold uppercase tracking-wider animate-in fade-in slide-in-from-top-1 duration-200 pl-2">
                             <AlertCircle size={14} /> Please complete this required field.
                          </div>
                        )}
                    </div>
                </div>

                <Button 
                   type="submit" 
                   variant="primary" 
                   className="w-full h-16 text-xl rounded-2xl mt-4 group overflow-hidden"
                   disabled={status === 'sending' || status === 'sent'}
                >
                   {status === 'sending' ? (
                     <Loader2 className="animate-spin mr-2" />
                   ) : status === 'sent' ? (
                     "Access Granted!"
                   ) : (
                     <span className="flex items-center gap-2">
                        Send <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                     </span>
                   )}
                   
                   {/* Button shimmer effect on hover */}
                   <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none"></div>
                </Button>
                
                <p className="text-[10px] text-gray-500 mt-10 uppercase tracking-[0.2em] opacity-60">
                   100% Secure. I respect your inbox.
                </p>
            </form>
        </div>
      </div>

    </div>
  );
};