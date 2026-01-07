import React, { useState, useEffect, useRef } from "react";
import { Heart, Cloud } from "lucide-react";

const reviews = [
  {
    id: 2,
    name: "Bader Owdat",
    role: "Co-Founder at twins",
    company: "Twins Interior Design",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop", // Updated to Unsplash placeholder
    logo: (
      <div className="flex flex-col items-center leading-none select-none">
        <span className="text-2xl font-black text-yellow-500 tracking-tight uppercase">
          TWiNS
        </span>
        <span className="text-[0.5rem] tracking-[0.3em] text-gray-400 uppercase mt-0.5">
          INTERIOR DESIGN
        </span>
      </div>
    ),
    text: "They played a key role in elevating our digital presence and customer journey at Twins Interior Design. They successfully designed and optimized our full client experience across social media, our website, and paid advertising. This collaboration significantly increased audience trust and improved our lead conversions.",
  },
];

export const ClientReviews: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-transparent"
    >
      {/* Background Grid Accent */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none"></div>

      {/* Decorative Light Glow */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Area */}
        <div
          className={`flex flex-col mb-16 transition-all duration-1000 ease-out transform ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Heart Icon Badge */}
          <div className="mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.15)] group hover:scale-105 transition-transform duration-300">
              <Heart
                className="text-brand-accent fill-brand-accent group-hover:scale-110 transition-transform duration-300 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                size={32}
                strokeWidth={1.5}
              />
            </div>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Appreciation{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-brand-blue relative z-10">
                From Clients
              </span>
              {/* Vector Highlight - Connected Circle Loop */}
              <svg
                className="absolute -left-[15%] -top-[30%] w-[130%] h-[160%] z-0 pointer-events-none"
                viewBox="0 0 240 80"
                preserveAspectRatio="none"
              >
                <path
                  d="M 210 40 C 210 65 170 75 120 75 C 70 75 20 65 20 40 C 20 15 70 5 120 5 C 170 5 210 15 210 40 C 210 50 190 60 170 60"
                  fill="none"
                  stroke="url(#blueGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className={`${isVisible ? "animate-draw-line" : "opacity-0"}`}
                  style={{ strokeDasharray: 700, strokeDashoffset: 700 }}
                />
                <defs>
                  <linearGradient id="blueGradient" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h2>
        </div>

        {/* Reviews List */}
        <div className="space-y-6">
          {reviews.map((review, index) => (
            <div
              key={review.id}
              className={`relative rounded-2xl p-6 md:p-8 bg-brand-card/40 border border-white/5 backdrop-blur-sm hover:bg-brand-card/60 transition-all duration-500 hover:border-brand-accent/20 group transform ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Content Layout */}
              <div className="flex flex-col md:flex-row gap-6 md:items-start justify-between">
                {/* Left: Author Info with Image */}
                <div className="flex items-start gap-4">
                  {review.image && (
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-brand-accent/20 shadow-lg flex-shrink-0 group-hover:border-brand-accent transition-colors duration-300">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                  <div className="flex-shrink-0">
                    <h3 className="text-lg font-bold text-white group-hover:text-brand-accent transition-colors duration-300">
                      {review.name}
                    </h3>
                    <p className="text-gray-400 text-sm font-medium">
                      {review.role}
                    </p>
                  </div>
                </div>

                {/* Desktop Logo Position (Top Right) */}
                <div className="hidden md:block opacity-80 group-hover:opacity-100 transition-opacity">
                  {review.logo}
                </div>
              </div>

              {/* Mobile Logo Position (Inline) */}
              <div
                className={`md:hidden mt-4 mb-4 opacity-90 ${
                  review.image ? "pl-[4.5rem]" : ""
                }`}
              >
                {review.logo}
              </div>

              {/* Review Text */}
              <div
                className={`mt-4 md:mt-2 relative ${
                  review.image ? "md:pl-[4.5rem]" : ""
                }`}
              >
                <p className="text-gray-300 leading-relaxed relative z-10 text-base md:text-lg font-light">
                  "{review.text}"
                </p>
              </div>

              {/* Corner Accents */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/5 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-brand-accent/5 to-transparent rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
