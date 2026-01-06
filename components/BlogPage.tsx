
import React, { useState, useEffect } from 'react';
import { Search, ArrowUpRight, Calendar, User, Clock, ChevronLeft, Share2, Bookmark, List, AlignLeft, FileText, Download, Sparkles } from 'lucide-react';
import { useNavigation } from './NavigationContext';
import { Newsletter } from './Newsletter';
import { Button } from './Button';

// Helper to generate mock content with IDs for scrolling
const generateContent = (title: string) => ({
  intro: `In the rapidly evolving digital landscape, <strong>${title}</strong> has become a cornerstone of effective strategy for founders. Building a sustainable personal brand requires more than just posting; it requires a structured system that earns trust and drives growth.`,
  body: `
  <h2 id="the-core-problem" class="text-2xl font-bold text-white mb-4 mt-12 scroll-mt-40 relative group cursor-pointer">
    <span class="absolute -left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-brand-accent transition-opacity text-xl">#</span>
    The Core Problem
  </h2>
  
  <p class="mb-6 text-lg leading-relaxed text-gray-300">
    Most founders approach content backwards. They start with the "what" before fully understanding the "who" and the "why". 
    Whether it's your LinkedIn strategy or your company's content engine, the principle remains the same: positioning first, distribution second.
  </p>
  
  <blockquote class="border-l-4 border-brand-accent pl-6 my-8 italic text-xl text-gray-200 bg-white/5 py-4 pr-4 rounded-r-lg">
    "Your personal brand isn't what you say it is; it's the trust you build by showing up consistently with value."
  </blockquote>
  
  <h2 id="strategic-implementation" class="text-2xl font-bold text-white mb-4 mt-12 scroll-mt-40 relative group cursor-pointer">
     <span class="absolute -left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-brand-accent transition-opacity text-xl">#</span>
     Strategic Implementation
  </h2>
  
  <p class="mb-6 text-lg leading-relaxed text-gray-300">
    To truly build authority, you need to look at the leverage points. Recent studies show that consistent, value-driven interactions 
    increase brand credibility by over 40%. This isn't just a vanity metric; it's a roadmap for attracting high-intent opportunities.
  </p>
  
  <ul class="list-disc list-inside space-y-2 mb-8 text-gray-300 ml-4">
    <li>Focus on your unique angle, not just industry trends.</li>
    <li>Simplify complex ideas to make your expertise accessible.</li>
    <li>Prioritize authentic engagement to build a real community.</li>
  </ul>
  
  <p class="mb-6 text-lg leading-relaxed text-gray-300">
    By adopting these systems, you position yourself not just as a business owner, but as a thought leader in your space.
    The founders winning today are the ones designing intentional, organic funnels that resonate on a human level.
  </p>
`});

const articleSections = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'the-core-problem', title: 'The Core Problem' },
    { id: 'strategic-implementation', title: 'Strategic Implementation' }
];

// Mock Data updated to match new categories
const posts = [
  {
    id: 1,
    title: "The Content Engine: How to Stay Consistent Without Burning Out",
    excerpt: "Most founders struggle with consistency because they rely on willpower. We explore how to build a content system that works even when you don't...",
    category: "Content Systems",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    author: {
      name: "Mohammed Hosni",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop",
      date: "Jun 27, 2025",
      readTime: "5 min read"
    },
    featured: true,
    ...generateContent("The Content Engine")
  },
  {
    id: 2,
    title: "Why Trust is the New Currency for Modern Founders",
    excerpt: "It's no longer about who has the loudest voice. The founders winning today are the ones earning trust through transparent, authority-building content...",
    category: "Personal Branding",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600&auto=format&fit=crop",
    author: {
      name: "Sarah Jenks",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
      date: "Jun 21, 2025",
      readTime: "4 min read"
    },
    featured: false,
    ...generateContent("Trust & Authority")
  },
  {
    id: 3,
    title: "The Psychology of Positioning: Being the Only, Not the Best",
    excerpt: "Trying to be the 'best' puts you in a price war. Being the 'only' allows you to set your own terms. Learn how to position your brand for authority...",
    category: "Personal Branding",
    image: "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?q=80&w=600&auto=format&fit=crop",
    author: {
      name: "Mike Chen",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop",
      date: "Jul 16, 2025",
      readTime: "6 min read"
    },
    featured: false,
    ...generateContent("Psychology of Positioning")
  },
  {
    id: 4,
    title: "Multi-Channel Distribution: Reaching More Without Doing More",
    excerpt: "Learn how one core idea can be transformed into multiple pieces of content across LinkedIn, Twitter, and your newsletter...",
    category: "Content Systems",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600&auto=format&fit=crop",
    author: {
      name: "Amanda Bjornson",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=100&auto=format&fit=crop",
      date: "Jul 31, 2025",
      readTime: "3 min read"
    },
    featured: false,
    ...generateContent("Multi-Channel Strategy")
  },
  {
    id: 5,
    title: "Building an Organic Funnel That Converts High-Ticket Leads",
    excerpt: "Your content shouldn't just be 'good'. It should guide your ideal clients through a journey from stranger to high-intent lead...",
    category: "Founder Authority",
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=600&auto=format&fit=crop",
    author: {
      name: "Jay Jay Okocha",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=100&auto=format&fit=crop",
      date: "May 13, 2025",
      readTime: "8 min read"
    },
    featured: false,
    ...generateContent("Organic Funnels")
  },
  {
    id: 6,
    title: "AI & The Modern Founder: Leveraging Tech Without Losing Voice",
    excerpt: "AI is a tool, not a replacement. Here is how to use AI to scale your content production while keeping your personal touch intact...",
    category: "Content Systems",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=600&auto=format&fit=crop",
    author: {
      name: "Atan Ake",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop",
      date: "Jun 14, 2025",
      readTime: "5 min read"
    },
    featured: false,
    ...generateContent("AI Scaling")
  },
  {
    id: 7,
    title: "Authority Archetypes: Finding Your Founder Voice",
    excerpt: "Are you a Visionary, a Tactical Expert, or a Curator? Finding your archetype is the first step to building a brand that feels natural...",
    category: "Personal Branding",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=600&auto=format&fit=crop",
    author: {
      name: "Anna Pawlowicz",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop",
      date: "Jun 01, 2025",
      readTime: "4 min read"
    },
    featured: false,
    ...generateContent("Brand Voice")
  }
];

// Updated categories to match website focus
const categories = ["All", "Personal Branding", "Content Systems", "Founder Authority"];

export const BlogPage: React.FC = () => {
  const { navigateTo } = useNavigation();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [activeSection, setActiveSection] = useState('introduction');

  const featuredPost = posts.find(p => p.featured);
  const gridPosts = posts.filter(p => !p.featured).filter(p => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handlePostClick = (post: typeof posts[0]) => {
    setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBack = () => {
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(id);
    }
  };

  useEffect(() => {
    if (!selectedPost) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setActiveSection(entry.target.id);
            }
        });
    }, { rootMargin: '-100px 0px -70% 0px' });

    const sections = document.querySelectorAll('.scroll-mt-40');
    sections.forEach(section => observer.observe(section));

    return () => observer.disconnect();
  }, [selectedPost]);

  if (selectedPost) {
    return (
      <div className="min-h-screen pt-24 pb-0 bg-brand-dark">
        <div className="fixed top-0 left-0 w-full h-1 z-50 bg-brand-dark">
            <div className="h-full bg-brand-accent w-1/3 animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-10">
            <button 
                onClick={handleBack}
                className="flex items-center gap-2 text-gray-400 hover:text-brand-accent transition-all mb-8 group"
            >
                <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 border border-white/5">
                   <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform"/> 
                </div>
                <span className="font-medium">Back to Articles</span>
            </button>
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="hidden lg:block lg:col-span-3 relative order-1">
                    <div className="sticky top-32 animate-fade-in-up">
                        <div className="bg-brand-card/20 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-lg">
                            <h4 className="text-white font-bold mb-6 flex items-center gap-2 text-lg">
                                <AlignLeft size={20} className="text-brand-accent" /> Table of Contents
                            </h4>
                            <div className="relative border-l border-white/10 ml-2 space-y-4">
                                {articleSections.map((section) => (
                                    <div key={section.id} className="relative pl-6">
                                        <div className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-brand-accent shadow-[0_0_10px_#22d3ee] transition-all duration-300 ${activeSection === section.id ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`}></div>
                                        <button 
                                            onClick={() => scrollToSection(section.id)}
                                            className={`text-base text-left transition-all duration-300 hover:text-white block w-full ${activeSection === section.id ? 'text-brand-accent font-medium translate-x-1' : 'text-gray-400'}`}
                                        >
                                            {section.title}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-9 order-2 animate-fade-in-up">
                    <div className="mb-10 text-center md:text-left scroll-mt-40" id="introduction">
                        <span className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-widest uppercase text-brand-dark bg-brand-accent rounded-full shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                            {selectedPost.category}
                        </span>
                        <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                            {selectedPost.title}
                        </h1>
                        <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light" dangerouslySetInnerHTML={{ __html: selectedPost.intro }} />
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-gray-400 text-sm border-y border-white/10 py-6">
                             <div className="flex items-center gap-3">
                                 <img src={selectedPost.author.avatar} alt={selectedPost.author.name} className="w-10 h-10 rounded-full border border-white/10"/>
                                 <div className="text-left">
                                    <span className="block text-white font-bold">{selectedPost.author.name}</span>
                                    <span className="text-xs">Author</span>
                                 </div>
                             </div>
                             <div className="hidden md:block w-px h-8 bg-white/10"></div>
                             <div className="flex items-center gap-2">
                                 <Calendar size={16} className="text-brand-accent"/> {selectedPost.author.date}
                             </div>
                             <div className="flex items-center gap-2">
                                 <Clock size={16} className="text-brand-purple"/> {selectedPost.author.readTime}
                             </div>
                        </div>
                    </div>

                    <div className="rounded-3xl overflow-hidden mb-8 border border-white/10 shadow-2xl relative group">
                        <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay z-10 opacity-20 group-hover:opacity-0 transition-opacity"></div>
                        <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105" />
                    </div>

                    <div className="mb-12 p-10 md:p-12 rounded-3xl bg-brand-card/40 border border-brand-accent/30 backdrop-blur-xl relative overflow-hidden shadow-glow-blue group text-center">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-accent to-brand-blue opacity-40"></div>
                        <div className="flex flex-col items-center gap-8 relative z-10 max-w-3xl mx-auto">
                            <div className="space-y-4">
                                <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight">
                                    Want my blueprint to get more traffic to your content using free traffic multipliers?
                                </h3>
                                <p className="text-gray-300 text-lg leading-relaxed">
                                    Download my <span onClick={() => navigateTo('lead-capture')} className="text-brand-accent font-bold underline decoration-brand-accent/30 underline-offset-4 cursor-pointer hover:text-white transition-colors">Content Distribution Checklist</span> with the list multipliers, social media multipliers, and content multipliers I use. Inside you'll get links to examples for every free traffic multiplier.
                                </p>
                            </div>
                            <div className="w-full sm:w-auto">
                                <Button 
                                  variant="primary" 
                                  className="w-full sm:w-[300px] whitespace-nowrap py-5 text-xl"
                                  onClick={() => navigateTo('lead-capture')}
                                >
                                    Download Checklist
                                </Button>
                            </div>
                        </div>
                        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-accent/10 transition-colors"></div>
                    </div>

                    <div className="lg:hidden mb-12 bg-brand-card/30 border border-white/10 rounded-2xl p-6">
                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                            <List size={20} className="text-brand-accent" /> In this article
                        </h4>
                        <div className="space-y-3 pl-2">
                            {articleSections.map((section) => (
                                <button 
                                    key={section.id}
                                    onClick={() => scrollToSection(section.id)}
                                    className={`block text-sm text-left transition-colors ${activeSection === section.id ? 'text-brand-accent font-bold' : 'text-gray-400'}`}
                                >
                                    {section.title}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="prose prose-lg prose-invert max-w-none text-gray-300 mb-20 leading-relaxed">
                        <div dangerouslySetInnerHTML={{ __html: selectedPost.body }} />
                    </div>
                </div>
            </div>
        </div>

        <Newsletter />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative mb-12 animate-fade-in-up">
           <div className="w-full h-auto py-12 md:py-16 md:h-80 rounded-[2rem] bg-gradient-to-r from-[#6d28d9] via-[#8b5cf6] to-[#3b82f6] relative overflow-hidden flex flex-col items-center justify-center text-center px-4 shadow-glow-purple">
              <div className="absolute top-10 left-20 w-8 h-8 rounded-full border-2 border-white/20"></div>
              <div className="absolute bottom-10 right-20 w-12 h-12 rounded-full border-4 border-white/10"></div>
              <div className="absolute top-[-20%] right-[-5%] w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight drop-shadow-md mb-4 max-w-4xl leading-snug relative z-10">
                 Personal Branding & Content Lessons <br className="hidden md:block" />
                 <span className="underline decoration-brand-accent/50 underline-offset-4">Founders Can Use to Grow Their Business</span>
              </h1>
              <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base hidden sm:block relative z-10">
                 Where positioning, credibility, and consistent content come together to help founders build authority and attract the right opportunities.
              </p>
           </div>

           <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-20">
              <div className="relative group">
                 <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <Search className="text-gray-400 group-focus-within:text-brand-accent transition-colors" size={20} />
                 </div>
                 <input 
                   type="text" 
                   placeholder="Search articles..." 
                   className="w-full h-14 pl-12 pr-4 rounded-2xl bg-brand-card border border-white/10 text-white shadow-xl focus:outline-none focus:border-brand-accent/50 focus:ring-1 focus:ring-brand-accent/50 transition-all placeholder-gray-500"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}
                 />
              </div>
           </div>
        </div>

        {/* 2. Category Filter Pills - Fixed Glow Clipping by adding py-6 */}
        <div className="mt-16 mb-8 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
           <div className="max-w-7xl mx-auto overflow-x-auto scrollbar-hide py-6">
              <div className="flex justify-center min-w-max px-8 gap-4">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative ${
                        activeCategory === cat 
                          ? 'bg-brand-accent text-brand-dark shadow-[0_0_20px_rgba(34,211,238,0.6)] scale-105 z-10' 
                          : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
              </div>
           </div>
        </div>

        {featuredPost && activeCategory === "All" && !searchQuery && (
           <div className="mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div 
                className="group relative bg-brand-card/40 border border-white/10 rounded-3xl overflow-hidden hover:border-brand-accent/30 transition-all duration-500 hover:shadow-glass-dark cursor-pointer"
                onClick={() => handlePostClick(featuredPost)}
              >
                 <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className="relative h-64 lg:h-auto overflow-hidden">
                       <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                       <img 
                         src={featuredPost.image} 
                         alt={featuredPost.title} 
                         className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                       />
                       <div className="absolute top-6 left-6 z-20">
                          <span className="px-4 py-1.5 rounded-full bg-brand-dark/60 backdrop-blur-md border border-white/10 text-brand-accent text-xs font-bold uppercase tracking-wider">
                            {featuredPost.category}
                          </span>
                       </div>
                    </div>
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                       <div className="mb-4 flex items-center gap-3 text-sm text-gray-400">
                          <span className="flex items-center gap-1.5"><Calendar size={14} /> {featuredPost.author.date}</span>
                          <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                          <span className="flex items-center gap-1.5"><Clock size={14} /> {featuredPost.author.readTime}</span>
                       </div>
                       <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight group-hover:text-brand-accent transition-colors">
                          {featuredPost.title}
                       </h2>
                       <p className="text-gray-300 text-lg leading-relaxed mb-8 line-clamp-3">
                          {featuredPost.excerpt}
                       </p>
                       <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-3">
                             <img src={featuredPost.author.avatar} alt={featuredPost.author.name} className="w-10 h-10 rounded-full border border-white/10" />
                             <div>
                                <p className="text-white text-sm font-bold">{featuredPost.author.name}</p>
                                <p className="text-gray-500 text-xs">Author</p>
                             </div>
                          </div>
                          <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-brand-accent group-hover:text-brand-dark group-hover:border-brand-accent transition-all duration-300">
                             <ArrowUpRight size={20} />
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {gridPosts.map((post, index) => (
              <div 
                key={post.id} 
                className="group flex flex-col bg-brand-card/40 border border-white/10 rounded-3xl overflow-hidden hover:border-brand-accent/30 transition-all duration-500 hover:translate-y-[-5px] shadow-lg hover:shadow-glass-dark animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${0.3 + (index * 0.1)}s` }}
                onClick={() => handlePostClick(post)}
              >
                 <div className="relative h-56 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                    <div className="absolute top-4 left-4">
                       <span className="px-3 py-1 rounded-lg bg-brand-dark/80 backdrop-blur-md border border-white/10 text-brand-accent text-xs font-bold uppercase tracking-wider">
                         {post.category}
                       </span>
                    </div>
                 </div>
                 <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-3 flex items-center gap-2 text-xs text-gray-400">
                       <Calendar size={12} /> {post.author.date}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 leading-tight group-hover:text-brand-accent transition-colors">
                       {post.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                       {post.excerpt}
                    </p>
                    <div className="border-t border-white/5 pt-4 flex items-center justify-between mt-auto">
                       <div className="flex items-center gap-2.5">
                          <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full border border-white/10" />
                          <span className="text-gray-300 text-xs font-medium">{post.author.name}</span>
                       </div>
                       <button className="text-brand-accent opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                          <ArrowUpRight size={18} />
                       </button>
                    </div>
                 </div>
              </div>
           ))}
        </div>
        
        {gridPosts.length === 0 && (
            <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No posts found matching your criteria.</p>
                <button 
                    onClick={() => {setActiveCategory("All"); setSearchQuery("");}}
                    className="mt-4 text-brand-accent hover:underline"
                >
                    Clear filters
                </button>
            </div>
        )}
      </div>
      <Newsletter />
    </div>
  );
};
