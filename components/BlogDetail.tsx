import React, { useState, useEffect } from "react";
import { Link, useParams } from "@tanstack/react-router";
import { ChevronLeft, Calendar, Clock, AlignLeft } from "lucide-react";
import { usePost, usePostSections } from "../lib/hooks/usePostDetails";
import { Newsletter } from "./Newsletter";
import { Button } from "./Button";

export const BlogDetail: React.FC = () => {
  const { slug } = useParams({ from: "/blog/$slug" });
  const { data: postData, isLoading } = usePost(slug);
  const post = postData?.data;
  const { data: sectionsData } = usePostSections(slug);
  const [activeSection, setActiveSection] = useState("introduction");

  const sections = sectionsData?.data || [];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    if (!post) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -70% 0px" }
    );

    const sectionElements = document.querySelectorAll(".scroll-mt-40");
    sectionElements.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [post]);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex items-center justify-center">
        <p className="text-gray-400 text-lg">Loading post...</p>
      </div>
    );
  }

  console.log(post);

  if (!post) {
    return (
      <div className="min-h-screen pt-24 pb-20 flex flex-col items-center justify-center">
        <p className="text-gray-400 text-lg mb-4">Post not found</p>
        <Link to="/blog" className="text-brand-accent hover:underline">
          Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-0 bg-brand-dark">
      <div className="fixed top-0 left-0 w-full h-1 z-50 bg-brand-dark">
        <div className="h-full bg-brand-accent w-1/3 animate-pulse"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-10">
        <Link
          to="/blog"
          className="flex items-center gap-2 text-gray-400 hover:text-brand-accent transition-all mb-8 group inline-flex"
        >
          <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 border border-white/5">
            <ChevronLeft
              size={20}
              className="group-hover:-translate-x-0.5 transition-transform"
            />
          </div>
          <span className="font-medium">Back to Articles</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {sections.length > 0 && (
            <div className="hidden lg:block lg:col-span-3 relative order-1">
              <div className="sticky top-32 animate-fade-in-up">
                <div className="bg-brand-card/20 border border-white/10 rounded-2xl p-6 backdrop-blur-md shadow-lg">
                  <h4 className="text-white font-bold mb-6 flex items-center gap-2 text-lg">
                    <AlignLeft size={20} className="text-brand-accent" /> Table
                    of Contents
                  </h4>
                  <div className="relative border-l border-white/10 ml-2 space-y-4">
                    <div className="relative pl-6">
                      <div
                        className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-brand-accent shadow-[0_0_10px_#22d3ee] transition-all duration-300 ${
                          activeSection === "introduction"
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-0"
                        }`}
                      ></div>
                      <button
                        onClick={() => scrollToSection("introduction")}
                        className={`text-base text-left transition-all duration-300 hover:text-white block w-full ${
                          activeSection === "introduction"
                            ? "text-brand-accent font-medium translate-x-1"
                            : "text-gray-400"
                        }`}
                      >
                        Introduction
                      </button>
                    </div>
                    {sections.map((section) => (
                      <div key={section.id} className="relative pl-6">
                        <div
                          className={`absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-brand-accent shadow-[0_0_10px_#22d3ee] transition-all duration-300 ${
                            activeSection === `section-${section.id}`
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-0"
                          }`}
                        ></div>
                        <button
                          onClick={() =>
                            scrollToSection(`section-${section.id}`)
                          }
                          className={`text-base text-left transition-all duration-300 hover:text-white block w-full ${
                            activeSection === `section-${section.id}`
                              ? "text-brand-accent font-medium translate-x-1"
                              : "text-gray-400"
                          }`}
                        >
                          {section.title}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          <div
            className={`${
              sections.length > 0 ? "lg:col-span-9" : "lg:col-span-12"
            } order-2 animate-fade-in-up`}
          >
            <div
              className="mb-10 text-center md:text-left scroll-mt-40"
              id="introduction"
            >
              <span className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-widest uppercase text-brand-dark bg-brand-accent rounded-full shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                {post.category.name}
              </span>
              <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                {post.title}
              </h1>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
                {post.excerpt}
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-gray-400 text-sm border-y border-white/10 py-6">
                <div className="flex items-center gap-3">
                  {post.author.avatar_url && (
                    <img
                      src={post.author.avatar_url}
                      alt={post.author.name}
                      className="w-10 h-10 rounded-full border border-white/10"
                    />
                  )}
                  <div className="text-left">
                    <span className="block text-white font-bold">
                      {post.author.name}
                    </span>
                    <span className="text-xs">Author</span>
                  </div>
                </div>
                <div className="hidden md:block w-px h-8 bg-white/10"></div>
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-brand-accent" />{" "}
                  {new Date(post.published_at).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-brand-purple" />{" "}
                  {post.read_time} min read
                </div>
              </div>
            </div>

            {post.featured_image && (
              <div className="rounded-3xl overflow-hidden mb-8 border border-white/10 shadow-2xl relative group">
                <div className="absolute inset-0 bg-brand-accent/10 mix-blend-overlay z-10 opacity-20 group-hover:opacity-0 transition-opacity"></div>
                <img
                  src={post.featured_image}
                  alt={post.title}
                  className="w-full h-auto object-cover transform transition-transform duration-700 hover:scale-105"
                />
              </div>
            )}

            <div className="prose prose-lg prose-invert max-w-none text-gray-300 mb-12 leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: post.body }} />
            </div>

            {sections.map((section, index) => (
              <div
                key={section.id}
                id={`section-${section.id}`}
                className="scroll-mt-40 mb-12"
              >
                <h2 className="text-2xl font-bold text-white mb-4 relative group cursor-pointer">
                  <span className="absolute -left-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 text-brand-accent transition-opacity text-xl">
                    #
                  </span>
                  {section.title}
                </h2>
                <div className="prose prose-lg prose-invert max-w-none text-gray-300 leading-relaxed">
                  <div dangerouslySetInnerHTML={{ __html: section.content }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Newsletter />
    </div>
  );
};
