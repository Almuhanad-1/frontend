import React, { useState, useEffect, useRef } from "react";
import {
  Check,
  ArrowRight,
  PenTool,
  Magnet,
  MessageSquare,
  Shield,
  MousePointerClick,
  Zap,
  Cloud,
  Calendar,
  Smile,
  Box,
  X,
  Frown,
  Star,
  Sparkles,
  ChevronRight,
  Workflow,
  Target,
  CheckCircle2,
  User,
  Users,
  Crosshair,
  Cpu,
  Activity,
} from "lucide-react";
import { Button } from "./Button";
import { Link, useRouter } from "@tanstack/react-router";
import { Newsletter } from "./Newsletter";

// ScrollReveal Component for smooth scroll animations
const ScrollReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: string;
}> = ({ children, className = "", delay = "0s" }) => {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
      } ${className}`}
      style={{ transitionDelay: delay }}
    >
      {children}
    </div>
  );
};

export const ServicesPage: React.FC = () => {
  const router = useRouter();
  const [activeFunnelStage, setActiveFunnelStage] = useState<number>(6);

  const positivePoints = [
    {
      title: "Attracts the right opportunities and people",
      desc: "A clear personal brand and consistent content help the right clients, partners, and talent understand your value and approach you with intent.",
    },
    {
      title: "Guiding customers smoothly from discovery to action",
      desc: "A well-structured journey shows customers exactly what you offer and the steps they need to take, reducing hesitation and increasing conversions.",
    },
    {
      title: "Building trust across every touchpoint",
      desc: "Your LinkedIn, content, website, and public presence reinforce each other, creating a strong and trustworthy founder brand.",
    },
    {
      title: "Creating a consistent experience across all touchpoints",
      desc: "Every post, message, and piece of content feels aligned, intentional, and unmistakably you.",
    },
    {
      title: "Turning traffic into qualified leads",
      desc: "A supportive and intuitive experience helps your audience feel guided, making it more likely they will take the next step and become leads.",
    },
    {
      title: "Showing the real quality and professionalism of your business",
      desc: "A strong digital presence allows customers to immediately see the level of work you deliver and understand why your business stands out.",
    },
  ];

  const negativePoints = [
    {
      title: "You attract low-intent or wrong-fit customers",
      desc: "Unclear positioning brings in people who are not ready to buy, creating wasted time, frustration, and lost opportunities.",
    },
    {
      title: "The journey feels confusing or unclear",
      desc: "A well-structured journey shows customers exactly what you offer and the steps they need to take, reducing hesitation and increasing conversions.",
    },
    {
      title: "Your online presence looks inconsistent or outdated",
      desc: "Mixed messages, outdated visuals, or mismatched experiences make customers question your professionalism and the quality of your service or product.",
    },
    {
      title: "You lose customers you already paid or worked to reach",
      desc: "Even high-quality traffic slips away if the experience feels unclear, costing your business potential customers and revenue.",
    },
    {
      title: "Your business looks smaller or less credible online",
      desc: "If your online presence doesn't match the quality of your services, customers may underestimate your ability and choose competitors instead.",
    },
    {
      title: "Social media, ads, and website feel disconnected",
      desc: "A fragmented experience confuses customers, interrupts their decision-making, and reduces the chances of them becoming leads.",
    },
  ];

  const outcomes = [
    {
      title: "Increase the number and quality of leads the business brings in",
      desc: "The business begins attracting more relevant, high-intent prospects who demonstrate a clearer understanding of the value you provide.",
    },
    {
      title: "Messaging that connects and converts",
      desc: "Your value will be understood immediately, creating a stronger emotional connection with the customers most likely to buy.",
    },
    {
      title: "A business online presence that instantly builds trust",
      desc: "Every interaction reinforces credibility and professionalism, creating a stronger sense of confidence for potential customers evaluating the business.",
    },
    {
      title: "Higher conversion at every stage of the customer journey",
      desc: "Each part of the journey, from initial discovery to final decision, becomes more effective and leads to stronger conversion rates and improved results.",
    },
    {
      title:
        "A smoother, more intuitive customer experience across all touchpoints",
      desc: "Customers move through the business with greater clarity and ease, resulting in fewer drop-offs and a more consistent overall experience.",
    },
    {
      title:
        "A website that works seamlessly with the rest of your customer experience",
      desc: "From first impression to final decision, your site fits naturally into how customers learn about you, evaluate you, and choose to work with you.",
    },
  ];

  return (
    <div className="min-h-screen pt-24 lg:pt-32">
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
      {/* Hero Section */}
      <section className="relative pb-20 overflow-hidden">
        {/* Background Ambience */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-accent/10 rounded-full blur-[120px] animate-pulse-slow"></div>
          <div
            className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-purple/10 rounded-full blur-[120px] animate-pulse-slow"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header Section - Left Aligned */}
          <div className="flex flex-col items-start text-left mb-8 lg:mb-10 max-w-full animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-4 py-1.5 w-fit shadow-glow-blue mb-6">
              <PenTool size={14} className="text-brand-accent" />
              <span className="text-xs font-bold text-brand-accent tracking-widest uppercase">
                Services
              </span>
            </div>

            {/* Headline Spanning wide without breaks */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight">
              Organic content &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-blue">
                personal brand
              </span>{" "}
              for business founders
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left Column: Copy */}
            <div
              className="flex flex-col space-y-8 relative z-20 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="p-6 rounded-2xl bg-white/5 border-l-4 border-brand-accent backdrop-blur-sm">
                <p className="text-lg text-gray-200 font-medium leading-relaxed">
                  Struggling to build an online presence that grows your
                  business?
                </p>
              </div>

              <div className="space-y-6 pt-2">
                <p className="text-xl font-bold text-white">
                  Let’s design a digital customer experience that helps your
                  business:
                </p>
                <ul className="space-y-4">
                  {[
                    "Attract better, more qualified customers",
                    "Communicate value clearly at every touchpoint",
                    "Build trust faster across your digital presence",
                    "Create smoother paths that lead customers to action",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="flex-shrink-0 mt-1 mr-4">
                        <div className="w-6 h-6 rounded-full bg-brand-accent/20 border border-brand-accent/50 flex items-center justify-center text-brand-accent shadow-[0_0_10px_rgba(34,211,238,0.3)] group-hover:scale-110 transition-transform duration-300">
                          <Check size={14} strokeWidth={3} />
                        </div>
                      </div>
                      <span className="text-gray-300 text-lg group-hover:text-white transition-colors">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  variant="primary"
                  className="group w-full sm:w-[340px] whitespace-nowrap"
                  onClick={() => router.navigate({ to: "/booking" })}
                >
                  Book a Free Review Session
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>

            {/* Right Column: Clear Icon Composition (Target) */}
            <div
              className="relative h-[500px] lg:h-[600px] w-full flex items-center justify-center perspective-1000 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              {/* Simplified, Clean Target Visualization */}
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Outer Orbit */}
                <div className="absolute w-[400px] h-[400px] rounded-full border border-white/5 animate-spin-slow"></div>

                {/* Main Target Container */}
                <div className="relative z-10 w-72 h-72 flex items-center justify-center">
                  {/* Glowing Background */}
                  <div className="absolute inset-0 bg-brand-accent/5 rounded-full blur-3xl"></div>

                  {/* Large Target Icon */}
                  <div className="absolute inset-0 text-brand-accent opacity-20">
                    <Crosshair strokeWidth={0.5} className="w-full h-full" />
                  </div>

                  {/* Center Focus */}
                  <div className="relative bg-brand-card/80 backdrop-blur-md border border-brand-accent/50 p-8 rounded-full shadow-[0_0_40px_rgba(34,211,238,0.2)] animate-pulse-slow">
                    <Target
                      className="w-20 h-20 text-brand-accent"
                      strokeWidth={1.5}
                    />
                  </div>

                  {/* User Icon (Centered) */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <User
                      className="w-8 h-8 text-white drop-shadow-md"
                      fill="white"
                    />
                  </div>

                  {/* Floating Labels */}
                  <div className="absolute -top-6 bg-brand-dark border border-white/10 px-4 py-2 rounded-full shadow-lg flex items-center gap-2 animate-bounce-subtle">
                    <Magnet size={16} className="text-brand-purple" />
                    <span className="text-xs font-bold text-white tracking-wide">
                      ATTRACT
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Needs & Pains Comparison Section */}
      <section className="py-24 lg:py-32 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[150px] pointer-events-none"></div>

        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <div className="text-center mb-20 space-y-4">
            {/* Frown Icon - Restored Background Box */}
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.15)] hover:bg-white/10 transition-colors">
                <Frown
                  size={40}
                  className="text-brand-accent drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                />
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-400 uppercase tracking-widest">
              The businesses Needs & Pains
            </h2>
            <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
              You Know the Feeling...
            </h3>
          </div>

          {/* Comparison Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0 border border-white/10 rounded-3xl overflow-hidden bg-brand-card/30 backdrop-blur-sm">
            {/* Left Column: Positive (Desires) */}
            <div className="p-8 lg:p-12 relative group">
              {/* Green Glow Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <h4 className="text-2xl font-bold text-white mb-10 relative z-10 pl-6 border-l-4 border-green-500">
                You're here because you want a business that...
              </h4>

              <div className="space-y-10 relative z-10">
                {positivePoints.map((point, idx) => (
                  <div key={idx} className="flex gap-5">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 border border-green-500/20 shadow-[0_0_15px_rgba(74,222,128,0.2)]">
                        <Check size={16} strokeWidth={3} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h5 className="text-lg font-bold text-white leading-tight">
                        {point.title}
                      </h5>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Negative (Reality) */}
            <div className="p-8 lg:p-12 relative group border-t lg:border-t-0 lg:border-l border-white/10">
              {/* Red Glow Hover */}
              <div className="absolute inset-0 bg-gradient-to-bl from-red-500/5 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <h4 className="text-2xl font-bold text-white mb-10 relative z-10 pl-6 border-l-4 border-red-500/80">
                But your current business experience is actually...
              </h4>

              <div className="space-y-10 relative z-10">
                {negativePoints.map((point, idx) => (
                  <div key={idx} className="flex gap-5">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center text-red-400 border border-red-500/20 shadow-[0_0_15px_rgba(248,113,113,0.2)]">
                        <X size={16} strokeWidth={3} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h5 className="text-lg font-bold text-white leading-tight">
                        {point.title}
                      </h5>
                      <p className="text-gray-400 text-sm leading-relaxed">
                        {point.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Footer */}
          <div className="flex justify-center mt-16">
            <Button
              variant="primary"
              className="w-full sm:w-[340px] whitespace-nowrap"
              onClick={() => router.navigate({ to: "/booking" })}
            >
              Book a Free Review Session
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </ScrollReveal>
      </section>

      {/* Outcome Section */}
      <section className="py-24 lg:py-32 relative overflow-hidden bg-brand-dark/50">
        {/* Background Decor */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-grid-pattern opacity-10 pointer-events-none"></div>

        <ScrollReveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header - Increased Margin */}
          <div className="text-center mb-24 space-y-4">
            {/* Sparkles Icon - Restored Background Box */}
            <div className="mb-6 flex justify-center animate-bounce-subtle">
              <div className="w-20 h-20 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.15)] hover:bg-white/10 transition-colors">
                <Sparkles
                  size={40}
                  className="text-brand-accent drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                />
              </div>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight max-w-4xl mx-auto">
              After we partner together, your business will have...
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Column: Outcomes List */}
            <div className="space-y-10">
              {outcomes.map((item, idx) => (
                <div key={idx} className="flex gap-5 group">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-6 h-6 flex items-center justify-center">
                      {/* Changed Star to Brand Accent */}
                      <Star
                        className="text-brand-accent fill-brand-accent drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]"
                        size={24}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    {/* Hover color changed to Brand Accent */}
                    <h3 className="text-xl font-bold text-white group-hover:text-brand-accent transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Testimonial Card */}
            <div className="relative w-full lg:ml-auto lg:max-w-[80%]">
              {/* Inner Rectangle Shape Only */}
              <div className="bg-brand-card border border-white/5 rounded-2xl p-6 lg:p-8 flex flex-col justify-between relative overflow-hidden group hover:border-brand-accent/30 transition-all duration-500 shadow-glass-dark">
                {/* Background Glow - Changed to Cyan */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

                <div className="relative z-10">
                  {/* Quote Text */}
                  <div className="flex flex-col gap-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-8">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full border-2 border-brand-accent p-0.5 shadow-glow-blue">
                          <img
                            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
                            alt="Bader Owdat"
                            className="w-full h-full rounded-full object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">
                            Bader Owdat
                          </h3>
                          <p className="text-gray-400 text-sm">
                            Co-Founder at twins
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end leading-none">
                        <span className="text-2xl font-black text-yellow-500 uppercase">
                          TWiNS
                        </span>
                        <span className="text-[0.6rem] tracking-[0.3em] text-gray-400 uppercase">
                          INTERIOR DESIGN
                        </span>
                      </div>
                    </div>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-light italic">
                      "They played a key role in elevating our digital presence
                      and customer journey at Twins Interior Design. They
                      successfully designed and optimized our full client
                      experience across social media, our website, and paid
                      advertising. This collaboration significantly increased
                      audience trust and improved our lead conversions."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Newsletter Section */}
      <Newsletter />
    </div>
  );
};
