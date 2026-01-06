
import React, { useState, useEffect, useRef } from 'react';
import { Star } from 'lucide-react';

const needs = [
  {
    title: "A brand that reflects your business value",
    description: "When your business looks weaker online than it really is, customers get unsure, compare you to others, or choose a competitor instead. The longer this stays the same, the more trust and sales you end up losing."
  },
  {
    title: "Customers who trust you instantly",
    description: "When customers cannot understand or trust what you offer right away, they leave quickly. This hesitation makes you miss out on leads and chances to grow your business."
  },
  {
    title: "Smooth customer journey",
    description: "When customers struggle to find what they need or understand their next step, they get frustrated and move on. Every confusing touchpoint, from your content to your website, becomes a moment where you lose someone who could have become a customer."
  },
  {
    title: "A Website That Converts",
    description: "When your website does not communicate your value or guide customers to take action, the leads you worked hard to attract simply disappear. A weak website does more than slow you down, it directly limits your ability to grow."
  }
];

const funnelStages = [
  { id: 1, label: "Awareness", description: "Potential customers realize they have a problem and become aware of your brand as a solution." },
  { id: 2, label: "Interest", description: "They actively look for more information about your specific services and expertise." },
  { id: 3, label: "Consideration", description: "They compare you against competitors, looking for social proof and value alignment." },
  { id: 4, label: "Intent", description: "They show interest in buying, perhaps by checking pricing or booking a call." },
  { id: 5, label: "Evaluation", description: "They make a final decision based on trust, credibility, and the user experience." },
  { id: 6, label: "Purchase", description: "They commit and become a paying client." },
  { id: 7, label: "Loyalty", description: "Satisfied clients return and refer others." }
];

export const BusinessNeeds: React.FC = () => {
  const [activeStage, setActiveStage] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let interval: any;
    
    if (!isPaused) {
      interval = setInterval(() => {
        setActiveStage((prev) => (prev >= 7 ? 1 : prev + 1));
      }, 4000); // 4 seconds per stage for reading time
    }

    return () => clearInterval(interval);
  }, [isPaused]);

  // Scrollytelling Entrance Animation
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
      { threshold: 0.2 } // Trigger when 20% visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 lg:py-32 overflow-hidden">
      <style>{`
        @keyframes funnel-float {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.01); }
        }
        .animate-funnel-float {
          animation: funnel-float 8s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>

      {/* Background Glow */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-purple/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Connector to Next Section - Visible on Desktop */}
      {/* Enhanced connector: Starts transparent, becomes solid and glowing at the bottom to connect to the next section */}
      <div className="hidden lg:block absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-48 bg-gradient-to-b from-brand-accent/0 via-brand-accent/50 to-brand-accent shadow-[0_0_15px_rgba(34,211,238,0.5)] z-20 overflow-hidden">
         {/* Shimmering white light animation */}
         <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-transparent via-white to-transparent opacity-100 blur-[2px] shadow-[0_0_20px_white] animate-drop-light"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Funnel (Visual) */}
          {/* Order-2 on mobile (bottom), Order-1 on Desktop (left) */}
          <div 
             className={`relative flex justify-center h-[600px] mt-10 lg:mt-0 order-2 lg:order-1 transition-all duration-[1500ms] ease-out transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}
          >
             
             {/* Animation Wrapper to keep Tooltip and Funnel synchronized */}
             <div className="relative w-full h-full flex justify-center animate-funnel-float">
               
               {/* Tooltip / Explanation Card - Moves vertically with stage */}
               <div 
                  className={`absolute right-0 z-20 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] transform ${activeStage ? 'opacity-100' : 'opacity-0 translate-y-4'}`}
                  style={{ top: `${(activeStage - 1) * 75 + 60}px` }}
               >
                 <div className="glass-panel-dark p-6 rounded-xl border border-brand-accent/30 max-w-[280px] shadow-[0_0_30px_rgba(139,92,246,0.3)] backdrop-blur-xl bg-brand-dark/80 relative overflow-hidden">
                    {/* Glowing border accent on left */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-brand-purple to-brand-accent"></div>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse shadow-[0_0_10px_#22d3ee]"></div>
                      <h4 className="text-white font-bold uppercase tracking-wider text-sm drop-shadow-md">
                        {activeStage ? funnelStages[activeStage - 1].label : ''}
                      </h4>
                      {!isPaused && (
                           <div className="ml-auto opacity-70">
                              <svg className="w-4 h-4 text-brand-muted/50" viewBox="0 0 24 24">
                                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none" />
                                  <path d="M 12 2 A 10 10 0 0 1 22 12" stroke="#22d3ee" strokeWidth="3" fill="none" className="animate-[spin_4s_linear_infinite]" />
                              </svg>
                           </div>
                      )}
                    </div>
                    <p className="text-gray-200 text-sm leading-relaxed min-h-[60px] font-light">
                      {activeStage ? funnelStages[activeStage - 1].description : ''}
                    </p>
                 </div>
               </div>

               {/* Funnel SVG */}
               <div 
                  className="relative w-full max-w-[500px] h-full drop-shadow-[0_0_50px_rgba(139,92,246,0.2)]"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
               >
                  <svg viewBox="0 0 400 600" className="w-full h-full overflow-visible" preserveAspectRatio="xMidYMid meet">
                    <defs>
                      {/* Linear Spectrum: Deep Purple -> Indigo -> Blue -> Cyan */}
                      
                      {/* 1. Awareness: Deepest Purple */}
                      <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4c1d95" /> 
                        <stop offset="50%" stopColor="#5b21b6" />
                        <stop offset="100%" stopColor="#4c1d95" />
                      </linearGradient>

                      {/* 2. Interest: Rich Purple */}
                      <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6d28d9" />
                        <stop offset="50%" stopColor="#7c3aed" />
                        <stop offset="100%" stopColor="#6d28d9" />
                      </linearGradient>

                      {/* 3. Consideration: Violet */}
                      <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#7c3aed" />
                        <stop offset="50%" stopColor="#8b5cf6" />
                        <stop offset="100%" stopColor="#7c3aed" />
                      </linearGradient>

                      {/* 4. Intent: Indigo */}
                      <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#4338ca" />
                        <stop offset="50%" stopColor="#4f46e5" />
                        <stop offset="100%" stopColor="#4338ca" />
                      </linearGradient>

                      {/* 5. Evaluation: Blue */}
                      <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#1d4ed8" />
                        <stop offset="50%" stopColor="#2563eb" />
                        <stop offset="100%" stopColor="#1d4ed8" />
                      </linearGradient>

                      {/* 6. Purchase: Sky Blue */}
                      <linearGradient id="grad6" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0284c7" />
                        <stop offset="50%" stopColor="#0ea5e9" />
                        <stop offset="100%" stopColor="#0284c7" />
                      </linearGradient>

                      {/* 7. Loyalty: Electric Cyan (Brand Accent) */}
                      <linearGradient id="grad7" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#0891b2" />
                        <stop offset="50%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#0891b2" />
                      </linearGradient>
                    </defs>

                    {/* Layer 1 (Awareness) */}
                    <g 
                      className={`transition-all duration-500 ease-out cursor-pointer group ${activeStage === 1 ? 'translate-x-4 filter drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]' : 'opacity-90 hover:opacity-100'}`}
                      onMouseEnter={() => setActiveStage(1)}
                    >
                        <path d="M 10,60 L 390,60 L 365,130 L 35,130 Z" fill="url(#grad1)" stroke="rgba(255,255,255,0.1)" />
                        {/* Top Cap matching Gradient 1 */}
                        <ellipse cx="200" cy="60" rx="190" ry="25" fill="#4c1d95" fillOpacity="1" />
                        {/* Inner darker cap for 3D depth */}
                        <ellipse cx="200" cy="60" rx="190" ry="25" fill="black" fillOpacity="0.2" />
                        
                        <text x="200" y="105" textAnchor="middle" fill="white" className="text-lg font-bold tracking-wide drop-shadow-md select-none pointer-events-none">Awareness</text>
                    </g>

                    {/* Layer 2 (Interest) */}
                    <g 
                      className={`transition-all duration-500 ease-out cursor-pointer group ${activeStage === 2 ? 'translate-x-4 filter drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]' : 'opacity-90 hover:opacity-100'}`}
                      onMouseEnter={() => setActiveStage(2)}
                    >
                        <path d="M 35,135 L 365,135 L 340,205 L 60,205 Z" fill="url(#grad2)" stroke="rgba(255,255,255,0.1)" />
                        <text x="200" y="180" textAnchor="middle" fill="white" className="text-lg font-bold tracking-wide drop-shadow-md select-none pointer-events-none">Interest</text>
                    </g>

                    {/* Layer 3 (Consideration) */}
                    <g 
                      className={`transition-all duration-500 ease-out cursor-pointer group ${activeStage === 3 ? 'translate-x-4 filter drop-shadow-[0_0_20px_rgba(139,92,246,0.6)]' : 'opacity-90 hover:opacity-100'}`}
                      onMouseEnter={() => setActiveStage(3)}
                    >
                        <path d="M 60,210 L 340,210 L 315,280 L 85,280 Z" fill="url(#grad3)" stroke="rgba(255,255,255,0.1)" />
                         <text x="200" y="255" textAnchor="middle" fill="white" className="text-base font-bold tracking-wide drop-shadow-md select-none pointer-events-none">Consideration</text>
                    </g>

                    {/* Layer 4 (Intent) */}
                    <g 
                      className={`transition-all duration-500 ease-out cursor-pointer group ${activeStage === 4 ? 'translate-x-4 filter drop-shadow-[0_0_20px_rgba(99,102,241,0.6)]' : 'opacity-90 hover:opacity-100'}`}
                      onMouseEnter={() => setActiveStage(4)}
                    >
                        <path d="M 85,285 L 315,285 L 290,355 L 110,355 Z" fill="url(#grad4)" stroke="rgba(255,255,255,0.1)" />
                         <text x="200" y="330" textAnchor="middle" fill="white" className="text-base font-bold tracking-wide drop-shadow-md select-none pointer-events-none">Intent</text>
                    </g>

                    {/* Layer 5 (Evaluation) */}
                    <g 
                      className={`transition-all duration-500 ease-out cursor-pointer group ${activeStage === 5 ? 'translate-x-4 filter drop-shadow-[0_0_20px_rgba(59,130,246,0.6)]' : 'opacity-90 hover:opacity-100'}`}
                      onMouseEnter={() => setActiveStage(5)}
                    >
                        <path d="M 110,360 L 290,360 L 265,430 L 135,430 Z" fill="url(#grad5)" stroke="rgba(255,255,255,0.1)" />
                         <text x="200" y="405" textAnchor="middle" fill="white" className="text-sm font-bold tracking-wide drop-shadow-md select-none pointer-events-none">Evaluation</text>
                    </g>

                    {/* Layer 6 (Purchase) */}
                    <g 
                      className={`transition-all duration-500 ease-out cursor-pointer group ${activeStage === 6 ? 'translate-x-4 filter drop-shadow-[0_0_20px_rgba(14,165,233,0.6)]' : 'opacity-90 hover:opacity-100'}`}
                      onMouseEnter={() => setActiveStage(6)}
                    >
                        <path d="M 135,435 L 265,435 L 240,505 L 160,505 Z" fill="url(#grad6)" stroke="rgba(255,255,255,0.1)" />
                         <text x="200" y="480" textAnchor="middle" fill="white" className="text-xs font-bold tracking-wide drop-shadow-md select-none pointer-events-none">Purchase</text>
                    </g>

                     {/* Layer 7 (Loyalty) */}
                     <g 
                      className={`transition-all duration-500 ease-out cursor-pointer group ${activeStage === 7 ? 'translate-x-4 filter drop-shadow-[0_0_20px_rgba(34,211,238,0.6)]' : 'opacity-90 hover:opacity-100'}`}
                      onMouseEnter={() => setActiveStage(7)}
                     >
                        <path d="M 160,510 L 240,510 L 200,590 Z" fill="url(#grad7)" stroke="rgba(255,255,255,0.1)" />
                         <text x="200" y="545" textAnchor="middle" fill="white" className="text-[10px] font-bold tracking-wide drop-shadow-md select-none pointer-events-none">Loyalty</text>
                    </g>
                    
                    {/* Gloss Overlay for 3D effect */}
                    <path d="M 10,60 Q 200,80 390,60" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="1" pointerEvents="none" />
                  </svg>
               </div>
             </div>
          </div>
          
          {/* Right Column: Content (Text) */}
          {/* Order-1 on mobile (top), Order-2 on Desktop (right) */}
          <div 
             className={`flex flex-col space-y-10 order-1 lg:order-2 transition-all duration-[1500ms] delay-300 ease-out transform ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}
          >
            <div className="space-y-4">
               <div className="inline-block border border-brand-accent/30 rounded px-3 py-1 bg-brand-accent/5 backdrop-blur-sm">
                 <span className="text-brand-accent uppercase tracking-[0.2em] text-sm font-bold">Business Needs</span>
               </div>
               <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                 What does your business need?
               </h2>
            </div>

            <div className="space-y-8">
              {needs.map((item, index) => (
                <div key={index} className="flex gap-5 group">
                   {/* Icon */}
                   <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-accent to-brand-blue flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:scale-110 transition-transform duration-300">
                         <Star className="text-brand-dark fill-brand-dark w-5 h-5" />
                      </div>
                   </div>
                   {/* Text */}
                   <div className="space-y-2">
                     <h3 className="text-xl font-bold text-white group-hover:text-brand-accent transition-colors duration-300">
                       {item.title}
                     </h3>
                     <p className="text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                       {item.description}
                     </p>
                   </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
