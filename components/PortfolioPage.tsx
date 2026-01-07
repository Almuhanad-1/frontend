import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Play, Eye, Smartphone, Search, Clock, Layers, ChevronLeft, Hash, Target, Lightbulb, Users, Layout, PenTool, Award, ShieldCheck, ShieldAlert, FileText, Pencil, Goal, HelpCircle, Compass, Watch, Briefcase, Check, Frown, Heart, User, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { Link, useRouter } from '@tanstack/react-router';
import { Newsletter } from './Newsletter';
import { Spotlight } from './Spotlight';

// ------------------- UTILS -------------------

interface ScrollRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  delay?: string;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, className = "", delay = "0s", ...props }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`}
      style={{ transitionDelay: delay, ...props.style }}
      {...props}
    >
      {children}
    </div>
  );
};

// ------------------- DATA -------------------

const caseStudies = [
  {
    id: 1,
    name: "Mawa3idi",
    subName: "مواعيدي ومهامي",
    role: "My appointments and tasks",
    overview: "Led the UX/UI design for a web app for Arabic users (15+), enabling them to easily manage tasks and appointments.",
    result: "Helped users improve productivity by reducing distractions and eliminating multitasking, addressing 55% struggling with focus.",
    tags: ["Task Management", "Productivity", "Arabic UI"],
    image: "https://images.unsplash.com/photo-1544396821-4dd40b938ad3?q=80&w=1200&auto=format&fit=crop", 
    color: "from-purple-500 to-indigo-600",
    icon: <Clock className="w-5 h-5" />,
    stats: "55%",
    isVideo: true
  },
  {
    id: 2,
    name: "Cambly App",
    subName: "UX/UI Redesign",
    role: "Cambly App – UX/UI Redesign",
    overview: "Redesigned the Cambly app to enhance UX, solving key usability challenges with a design thinking approach to improve retention and user control.",
    result: "Cambly implemented my solution, letting users reuse time and improve flexibility. This adoption reinforced the alignment of my strategies with Cambly's vision, highlighting the effectiveness of my UX approach.",
    tags: ["EdTech", "Mobile App", "Redesign"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop", 
    color: "from-yellow-400 to-orange-500",
    icon: <Smartphone className="w-5 h-5" />,
    stats: "Retention",
    isVideo: false
  },
  {
    id: 3,
    name: "Gold Wrist",
    subName: "Luxury E-commerce Store",
    role: "Gold Wrist – Luxury E-commerce Store",
    overview: "Designed a responsive luxury e-commerce store, enhancing user experience and shopping efficiency through a design thinking approach.",
    result: "Improved navigation and conversion by optimizing the shopping flow for better product discovery.",
    tags: ["E-Commerce", "Luxury", "Web Design"],
    image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?q=80&w=1200&auto=format&fit=crop", 
    color: "from-emerald-600 to-teal-800",
    icon: <Watch className="w-5 h-5" />,
    stats: "Conversion",
    isVideo: false
  }
];

const uiProjects = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop", 
      title: "Dashboard Interface"
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800&auto=format&fit=crop", 
      title: "Mobile Application"
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop", 
      title: "SaaS Platform"
    }
];

const mawa3idiSteps = [
  { id: 1, title: "Project Overview", desc: "About This Product.", icon: <Hash /> },
  { id: 2, title: "Problems", desc: "These Are The Problems I Discovered After The User Research.", icon: <ShieldCheck /> },
  { id: 3, title: "Solutions", desc: "These Are My Effective Solutions To The Problems I've Found.", icon: <Lightbulb /> },
  { id: 4, title: "Discovery", desc: "User Persona - Valuable Insights Revealed.", icon: <Search /> },
  { id: 5, title: "User Questionnaire", desc: "A Treasure Trove Of Quantitative And Qualitative Insights.", icon: <Users /> },
  { id: 6, title: "Overcoming Obstacles", desc: "Experiences Faced, Wisdom Earned.", icon: <Target /> },
  { id: 7, title: "Information Architecture", desc: "Elevating Seamless User Experience.", icon: <Layers /> },
  { id: 8, title: "Design System", desc: "Crafting A High-Quality Design System.", icon: <Layout /> },
  { id: 9, title: "Visual Design", desc: "Translating Solutions And User Needs Into A Seamless User Interface.", icon: <PenTool /> },
  { id: 10, title: "From Challenge To Triumph", desc: "Unveiling The Final High-Quality Results.", icon: <Award /> },
];

const camblySteps = [
  { id: 1, title: "Project Overview", desc: "About Cambly App.", icon: <Hash /> },
  { id: 2, title: "Problems", desc: "The Problems That Encouraged Me To Undertake A UX/UI Redesign For This App.", icon: <ShieldAlert /> },
  { id: 3, title: "Solutions", desc: "My Impactful Solutions Address These Product Problems And Enhance User Satisfaction.", icon: <Lightbulb /> },
  { id: 4, title: "User Research", desc: "Design Methodology & Objectives.", icon: <Search /> },
  { id: 5, title: "User Persona", desc: "Understanding The Target Audience.", icon: <User /> },
  { id: 6, title: "Questionnaire", desc: "Quantitative And Qualitative Insights.", icon: <HelpCircle /> }, 
  { id: 7, title: "Sketches", desc: "Initial Concepts & Wireframes.", icon: <Pencil /> },
  { id: 8, title: "Visual Design", desc: "Elevating Seamless User Experience.", icon: <Layout /> },
  { id: 9, title: "Outcomes", desc: "Outcomes Of This Redesign Journey", icon: <Award /> },
];

const goldWristSteps = [
  { id: 1, title: "Project Overview", desc: "About this store.", icon: <Hash /> },
  { id: 2, title: "Problems", desc: "The Main Problems This Product Aims To Solve.", icon: <ShieldAlert /> },
  { id: 3, title: "Users & Audience", desc: "Exploring Store Audiences And Their Valuable Data.", icon: <Users /> },
  { id: 4, title: "My Role & Team Size", desc: "What Was My Role And How Big Was The Team?", icon: <Briefcase /> },
  { id: 5, title: "Project Goals", desc: "What Key Objectives Guided My Efforts?", icon: <Goal /> },
  { id: 6, title: "Design Process", desc: "The Executed Processes And The Accomplished Results.", icon: <Compass /> },
  { id: 7, title: "Accomplishments", desc: "Showcasing Noteworthy Achievements.", icon: <Award /> },
];

// ------------------- COMPONENTS -------------------

export const PortfolioPage: React.FC = () => {
  const router = useRouter();
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  useEffect(() => {
    if (selectedProject !== null) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [selectedProject]);

  const handleProjectClick = (id: number) => {
    setSelectedProject(id);
  };

  const handleBack = () => {
    setSelectedProject(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  if (selectedProject !== null) {
    const isCambly = selectedProject === 2;
    const isGoldWrist = selectedProject === 3;
    const isMawa3idi = selectedProject === 1;
    
    let activeSteps = mawa3idiSteps;
    let projectData = caseStudies[0];

    if (isCambly) {
        activeSteps = camblySteps;
        projectData = caseStudies[1];
    }
    if (isGoldWrist) {
        activeSteps = goldWristSteps;
        projectData = caseStudies[2];
    }
    
    const bgClass = isCambly ? 'bg-[#0a0a20]' : isGoldWrist ? 'bg-[#03131a]' : 'bg-brand-dark';
    const accentGradient = isCambly 
      ? 'from-pink-500 to-blue-500' 
      : isGoldWrist 
        ? 'from-emerald-400 to-yellow-400' 
        : 'from-brand-purple to-brand-accent';

    let heroTitle;
    if (isCambly) {
        heroTitle = <h1 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">Redesigning The UX & UI For <br/><span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>The Cambly App</span></h1>;
    } else if (isGoldWrist) {
        heroTitle = <h1 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">UX/UI Design Solutions For <br/><span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>Gold Wrist</span></h1>;
    } else {
        heroTitle = <h1 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">Design Solutions For <br/><span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>Appointments & Tasks</span></h1>;
    }

    return (
      <div className={`min-h-screen pt-24 pb-0 overflow-x-hidden animate-fade-in-up relative ${bgClass}`}>
        
        <Spotlight />

        {/* Back Button Container - Fixed Z-150 */}
        <div className="fixed top-28 left-0 w-full z-[150] px-4 md:px-8 pointer-events-none">
           <button 
             onClick={handleBack}
             className="pointer-events-auto flex items-center gap-2 bg-brand-card/80 backdrop-blur-md border border-white/10 px-5 py-2.5 rounded-full text-white hover:text-brand-dark transition-all shadow-xl group hover:bg-brand-accent cursor-pointer"
           >
             <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform pointer-events-none" />
             <span className="font-bold text-sm pointer-events-none select-none">Back to Portfolio</span>
           </button>
        </div>

        <div className="relative pt-20 pb-16 lg:pt-32 lg:pb-24 text-center px-4">
           <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-opacity-10 rounded-full blur-[120px] pointer-events-none ${isCambly ? 'bg-pink-500' : isGoldWrist ? 'bg-emerald-500' : 'bg-brand-blue'}`}></div>
           
           <div className="relative z-10 max-w-5xl mx-auto">
             {isGoldWrist && (
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide mb-2">
                  A Responsive ECommerce Watch Store
                </h2>
             )}
             {isCambly && (
               <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide mb-2">
                 Mobile App Redesign & Experience
               </h2>
             )}
             {isMawa3idi && (
               <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wide mb-2">
                 Web Application For Productivity
               </h2>
             )}
             {heroTitle}
             <div className={`h-1.5 w-32 md:w-64 bg-gradient-to-r ${accentGradient} mx-auto mt-4 rounded-full`}></div>
           </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32 relative z-10">
           <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Case Study <span className={`text-transparent bg-clip-text bg-gradient-to-r ${accentGradient}`}>Content Parts.</span>
              </h2>
              <p className="text-gray-400 mt-4 text-lg">
                Key project phases and deliverables.
              </p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8 px-4">
              {activeSteps.map((step) => (
                <div 
                  key={step.id}
                  className="group relative bg-[#1e1b4b]/40 border border-white/10 p-8 pt-12 rounded-2xl hover:bg-[#1e1b4b]/60 hover:border-brand-accent/50 transition-all duration-300 shadow-lg hover:shadow-[0_0_30px_rgba(34,211,238,0.15)] backdrop-blur-sm"
                >
                   <div className={`absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 transform rotate-45 bg-gradient-to-br ${isGoldWrist ? 'from-emerald-500 to-teal-700' : 'from-brand-purple to-brand-blue'} border-2 border-brand-dark shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 z-20`}>
                      <div className="transform -rotate-45 flex flex-col items-center">
                        <span className="text-[10px] text-white/80 font-medium uppercase tracking-widest">Step</span>
                        <span className="text-xl font-bold text-white leading-none">{step.id.toString().padStart(2, '0')}</span>
                      </div>
                   </div>
                   <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-8 w-px h-8 bg-gradient-to-b from-transparent ${isGoldWrist ? 'to-emerald-500' : 'to-brand-purple'} opacity-50`}></div>
                   <div className="text-center space-y-3 relative z-10">
                      <h3 className="text-xl font-bold text-white group-hover:text-brand-accent transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-gray-400 text-sm leading-relaxed group-hover:text-gray-300">
                        {step.desc}
                      </p>
                   </div>
                   <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-brand-dark rotate-45 border-r border-b border-white/10 group-hover:border-brand-accent/50 transition-colors"></div>
                </div>
              ))}
           </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
           <div className="text-center pt-12">
              <Button variant="primary" onClick={() => router.navigate({ to: '/booking' })}>Start Your Own Project</Button>
           </div>
        </div>
      </div>
    );
  }

  // ---------------- MAIN LISTING PAGE ----------------
  return (
    <div className="min-h-screen pt-24 pb-0 overflow-x-hidden">
      
      {/* 1. Ultra-Premium Hero Section */}
      <div className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden flex flex-col items-center justify-center text-center">
         {/* Background Spotlights */}
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-accent/5 rounded-full blur-[150px] pointer-events-none"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none"></div>

         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center animate-fade-in-up flex flex-col items-center">
            
            {/* Badge: SELECTED WORKS */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-card/50 border border-brand-accent/30 shadow-[0_0_15px_rgba(34,211,238,0.2)] backdrop-blur-md mb-8">
                <Layers className="w-4 h-4 text-brand-accent" />
                <span className="text-xs font-bold tracking-widest text-gray-200 uppercase">Selected Works</span>
            </div>

            {/* Main Heading - Stacked */}
            <h1 className="flex flex-col items-center justify-center font-extrabold tracking-tight leading-none mb-6">
               <span className="text-5xl md:text-7xl lg:text-8xl text-white drop-shadow-2xl">
                 My Impactful
               </span>
               <span className="relative text-5xl md:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-blue pb-2 pt-2">
                 Case Studies
                 {/* Underline - One continuous complete line */}
                 <svg className="absolute -bottom-2 left-0 w-full h-3 md:h-4 text-brand-accent" viewBox="0 0 300 15" preserveAspectRatio="none">
                    <path d="M5,5 Q150,15 295,5" pathLength="100" stroke="url(#gradient-line)" strokeWidth="4" fill="none" className="animate-draw-line" strokeLinecap="round"/>
                     <defs>
                        <linearGradient id="gradient-line" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0" stopColor="#22d3ee" />
                          <stop offset="1" stopColor="#3b82f6" />
                        </linearGradient>
                     </defs>
                 </svg>
               </span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 font-light leading-relaxed mt-4">
               Solving complex problems with data-driven design and intuitive user experiences.
            </p>
         </div>
      </div>

      {/* 2. Alternating Case Study Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 space-y-32">
         {caseStudies.map((project, index) => (
            <ScrollReveal key={project.id} className={`group relative flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-20 items-center`} style={{ transitionDelay: `${index * 0.1}s` }}>
               
               {/* Image Column */}
               <div className={`lg:col-span-7 relative w-full h-[400px] md:h-[500px] lg:h-[600px] ${index % 2 === 1 ? 'lg:order-last' : ''}`}>
                  {/* Background Glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-20 blur-[80px] rounded-full transform scale-90 group-hover:scale-110 transition-transform duration-700 pointer-events-none`}></div>
                  
                  {/* Container with overflow fix and hardware acceleration */}
                  <div 
                    onClick={() => handleProjectClick(project.id)} 
                    className="relative h-full w-full bg-brand-card/80 border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-700 transform group-hover:-translate-y-2 cursor-pointer z-10 hover:shadow-[0_0_50px_rgba(34,211,238,0.2)] isolation-auto backface-hidden transform-gpu"
                    style={{ 
                      isolation: 'isolate',
                      WebkitMaskImage: '-webkit-radial-gradient(white, black)'
                    }}
                  >
                     <img 
                       src={project.image} 
                       alt={project.name} 
                       className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-90 group-hover:opacity-100 backface-hidden transform-gpu" 
                     />
                     
                     {/* Overlay Button */}
                     <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-[2px]">
                        <div className="px-8 py-4 rounded-full bg-white/10 border border-white/20 backdrop-blur-md flex items-center gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 shadow-xl">
                           {project.isVideo ? <Play className="w-6 h-6 text-white fill-white" /> : <Eye className="w-6 h-6 text-white" />}
                           <span className="text-white font-bold tracking-wide text-lg">View Case Study</span>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Text Column */}
               <div className="lg:col-span-5 flex flex-col space-y-8 relative z-10">
                  <div className="flex items-center gap-4">
                     <div className={`p-4 rounded-2xl bg-gradient-to-br ${project.color} bg-opacity-20 border border-white/10 shadow-lg`}>
                        <div className="text-white scale-125">{project.icon}</div>
                     </div>
                     <div>
                        <h2 className="text-4xl font-bold text-white leading-none mb-1">{project.name}</h2>
                        {project.subName && <span className="text-brand-accent text-sm font-bold tracking-widest uppercase">{project.subName}</span>}
                     </div>
                  </div>
                  
                  <div>
                     <h3 className="text-xl text-gray-200 font-semibold pl-4 border-l-4 border-brand-accent py-1">
                        {project.role}
                     </h3>
                  </div>
                  
                  <div className="space-y-4">
                     <p className="text-gray-300 leading-relaxed font-light text-lg">
                        {project.overview}
                     </p>
                     
                     {/* Stats Badge - Updated to show full result text */}
                     {project.stats && (
                        <div className="flex items-start gap-3 px-5 py-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                           <span className={`font-bold text-transparent bg-clip-text bg-gradient-to-r ${project.color} whitespace-nowrap mt-0.5`}>Impact:</span>
                           <span className="text-white font-medium leading-relaxed">{project.result}</span>
                        </div>
                     )}
                  </div>

                  <div className="pt-6">
                     <Button variant="secondary" className="w-full sm:w-auto flex items-center gap-2 group/btn" onClick={() => handleProjectClick(project.id)}>
                        View Full Case
                        <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                     </Button>
                  </div>
               </div>

            </ScrollReveal>
         ))}
      </div>

      {/* 3. NEW SECTION: UI That Keeps Users Hooked */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white inline-block relative">
                UI That Keeps <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-blue">
                    Users Hooked
                    {/* Updated Underline - Single Continuous Line */}
                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-accent" viewBox="0 0 200 10" preserveAspectRatio="none">
                        <path d="M2,5 Q100,10 198,5" pathLength="100" stroke="url(#hooked-gradient-line)" strokeWidth="3" fill="none" className="animate-draw-line" strokeLinecap="round"/>
                        <defs>
                            <linearGradient id="hooked-gradient-line" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0" stopColor="#22d3ee" />
                                <stop offset="1" stopColor="#3b82f6" />
                            </linearGradient>
                        </defs>
                    </svg>
                </span>
            </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {uiProjects.map((project, index) => (
                <ScrollReveal 
                   key={project.id} 
                   delay={`${index * 0.1}s`} 
                   className="group relative rounded-3xl overflow-hidden border border-white/10 aspect-square bg-brand-card shadow-lg hover:shadow-glow-blue transition-all duration-300 hover:-translate-y-2 cursor-pointer isolation-auto transform-gpu"
                   style={{ isolation: 'isolate', WebkitMaskImage: '-webkit-radial-gradient(white, black)' }}
                >
                    
                    {/* Background Grid Pattern inside card */}
                    <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none"></div>

                    <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100 transform-gpu backface-hidden" />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-90"></div>
                    
                    {/* Button Overlay (Centered Bottom) */}
                    <div className="absolute bottom-10 left-0 w-full flex justify-center z-20">
                        <div className="px-8 py-3 rounded-full bg-gradient-to-r from-blue-600 to-brand-accent text-white font-bold text-sm shadow-lg transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-md border border-white/20">
                            See More
                        </div>
                    </div>
                </ScrollReveal>
            ))}
        </div>
      </div>
      
      <Newsletter />
    </div>
  );
};