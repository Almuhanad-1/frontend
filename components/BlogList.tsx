import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, ArrowUpRight, Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import {
  usePosts,
  useFeaturedPosts,
  useCategories,
} from "../lib/hooks/usePosts";
import { Newsletter } from "./Newsletter";

export const BlogList: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const { data: categoriesData } = useCategories();
  const { data: featuredData } = useFeaturedPosts();
  const { data: postsData, isLoading } = usePosts({
    category: activeCategory !== "All" ? activeCategory : undefined,
    page: currentPage,
    per_page: 9,
  });

  const categories = ["All", ...(categoriesData?.data || [])];
  const featuredPost = featuredData?.data?.[0];
  const pagination = postsData?.meta;

  const gridPosts = (postsData?.data || []).filter((p) => {
    if (featuredPost && p.id === featuredPost.id && currentPage === 1) return false;
    const matchesSearch = p.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    setCurrentPage(1); // Reset to first page when changing category
  };
  return (
    <div className="min-h-screen pt-28 pb-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative mb-12 animate-fade-in-up">
          <div className="w-full h-auto py-12 md:py-16 md:h-80 rounded-[2rem] bg-gradient-to-r from-[#6d28d9] via-[#8b5cf6] to-[#3b82f6] relative overflow-hidden flex flex-col items-center justify-center text-center px-4 shadow-glow-purple">
            <div className="absolute top-10 left-20 w-8 h-8 rounded-full border-2 border-white/20"></div>
            <div className="absolute bottom-10 right-20 w-12 h-12 rounded-full border-4 border-white/10"></div>
            <div className="absolute top-[-20%] right-[-5%] w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight drop-shadow-md mb-4 max-w-4xl leading-snug relative z-10">
              Personal Branding & Content Lessons{" "}
              <br className="hidden md:block" />
              <span className="underline decoration-brand-accent/50 underline-offset-4">
                Founders Can Use to Grow Their Business
              </span>
            </h1>
            <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base hidden sm:block relative z-10">
              Where positioning, credibility, and consistent content come
              together to help founders build authority and attract the right
              opportunities.
            </p>
          </div>

          <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 w-[90%] max-w-lg z-20">
            <div className="relative group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search
                  className="text-gray-400 group-focus-within:text-brand-accent transition-colors"
                  size={20}
                />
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

        <div
          className="mt-16 mb-8 overflow-hidden animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="max-w-7xl mx-auto overflow-x-auto scrollbar-hide py-6">
            <div className="flex justify-center min-w-max px-8 gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 relative ${
                    activeCategory === cat
                      ? "bg-brand-accent text-brand-dark shadow-[0_0_20px_rgba(34,211,238,0.6)] scale-105 z-10"
                      : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {featuredPost && activeCategory === "All" && !searchQuery && (
          <div
            className="mb-16 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <Link
              to={`/blog/${featuredPost.slug}`}
              className="group relative bg-brand-card/40 border border-white/10 rounded-3xl overflow-hidden hover:border-brand-accent/30 transition-all duration-500 hover:shadow-glass-dark block"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {featuredPost.featured_image && (
                    <img
                      src={featuredPost.featured_image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute top-6 left-6 z-20">
                    <span className="px-4 py-1.5 rounded-full bg-brand-dark/60 backdrop-blur-md border border-white/10 text-brand-accent text-xs font-bold uppercase tracking-wider">
                      {featuredPost.category.name}
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="mb-4 flex items-center gap-3 text-sm text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} />{" "}
                      {new Date(featuredPost.published_at).toLocaleDateString()}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-600"></span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} /> {featuredPost.read_time} min read
                    </span>
                  </div>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 leading-tight group-hover:text-brand-accent transition-colors">
                    {featuredPost.title}
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed mb-8 line-clamp-3">
                    {featuredPost.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {featuredPost.author.avatar_url && (
                        <img
                          src={featuredPost.author.avatar_url}
                          alt={featuredPost.author.name}
                          className="w-10 h-10 rounded-full border border-white/10"
                        />
                      )}
                      <div>
                        <p className="text-white text-sm font-bold">
                          {featuredPost.author.name}
                        </p>
                        <p className="text-gray-500 text-xs">Author</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-brand-accent group-hover:text-brand-dark group-hover:border-brand-accent transition-all duration-300">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        )}

        {isLoading ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">Loading posts...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {gridPosts.map((post, index) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group flex flex-col bg-brand-card/40 border border-white/10 rounded-3xl overflow-hidden hover:border-brand-accent/30 transition-all duration-500 hover:translate-y-[-5px] shadow-lg hover:shadow-glass-dark animate-fade-in-up"
                style={{ animationDelay: `${0.3 + index * 0.1}s` }}
              >
                <div className="relative h-56 overflow-hidden">
                  {post.featured_image && (
                    <img
                      src={post.featured_image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-lg bg-brand-dark/80 backdrop-blur-md border border-white/10 text-brand-accent text-xs font-bold uppercase tracking-wider">
                      {post.category.name}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="mb-3 flex items-center gap-2 text-xs text-gray-400">
                    <Calendar size={12} />{" "}
                    {new Date(post.published_at).toLocaleDateString()}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 line-clamp-2 leading-tight group-hover:text-brand-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                    {post.excerpt}
                  </p>
                  <div className="border-t border-white/5 pt-4 flex items-center justify-between mt-auto">
                    <div className="flex items-center gap-2.5">
                      {post.author.avatar_url && (
                        <img
                          src={post.author.avatar_url}
                          alt={post.author.name}
                          className="w-8 h-8 rounded-full border border-white/10"
                        />
                      )}
                      <span className="text-gray-300 text-xs font-medium">
                        {post.author.name}
                      </span>
                    </div>
                    <div className="text-brand-accent opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {!isLoading && gridPosts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">
              No posts found matching your criteria.
            </p>
            <button
              onClick={() => {
                setActiveCategory("All");
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="mt-4 text-brand-accent hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {!isLoading && pagination && pagination.last_page > 1 && (
          <div className="flex justify-center items-center gap-2 mt-16 mb-8">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                currentPage === 1
                  ? "border-white/10 text-gray-600 cursor-not-allowed"
                  : "border-white/10 text-gray-400 hover:text-white hover:border-brand-accent/50 hover:bg-white/5"
              }`}
            >
              <ChevronLeft size={18} />
              <span className="hidden sm:inline">Previous</span>
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: pagination.last_page }, (_, i) => i + 1).map((page) => {
                // Show first page, last page, current page, and pages around current
                const showPage =
                  page === 1 ||
                  page === pagination.last_page ||
                  (page >= currentPage - 1 && page <= currentPage + 1);

                const showEllipsis =
                  (page === currentPage - 2 && currentPage > 3) ||
                  (page === currentPage + 2 && currentPage < pagination.last_page - 2);

                if (!showPage && !showEllipsis) return null;

                if (showEllipsis) {
                  return (
                    <span key={page} className="text-gray-600 px-2">
                      ...
                    </span>
                  );
                }

                return (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-10 h-10 rounded-xl border transition-all ${
                      currentPage === page
                        ? "bg-brand-accent text-brand-dark border-brand-accent shadow-[0_0_15px_rgba(34,211,238,0.4)] font-bold"
                        : "border-white/10 text-gray-400 hover:text-white hover:border-brand-accent/50 hover:bg-white/5"
                    }`}
                  >
                    {page}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === pagination.last_page}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
                currentPage === pagination.last_page
                  ? "border-white/10 text-gray-600 cursor-not-allowed"
                  : "border-white/10 text-gray-400 hover:text-white hover:border-brand-accent/50 hover:bg-white/5"
              }`}
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
      <Newsletter />
    </div>
  );
};
