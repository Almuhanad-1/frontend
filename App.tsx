import React from "react";
import { RouterProvider, createRouter } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

// Create router instance
const router = createRouter({ routeTree });

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <>
      <RouterProvider router={router} />

      {/* Global Animation Styles */}
      <style>{`
        /* Utility for fixing glitches */
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes float-slow {
           0%, 100% { transform: translateY(0px); }
           50% { transform: translateY(-10px); }
        }
        @keyframes pulse-slow {
           0%, 100% { opacity: 0.2; transform: scale(1); }
           50% { opacity: 0.3; transform: scale(1.05); }
        }
        @keyframes wave {
          0% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes scroll-vertical {
          0% { transform: translateY(0); }
          100% { transform: translateY(-50%); }
        }
        @keyframes scroll-vertical-reverse {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0); }
        }
        @keyframes scroll-right {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-scroll-right {
          animation: scroll-right 40s linear infinite;
        }
        .animate-scroll-vertical:hover, .animate-scroll-vertical-reverse:hover {
          animation-play-state: paused;
        }
        @keyframes drop-light {
          0% { top: -50%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 150%; opacity: 0; }
        }
        @keyframes text-shimmer {
          0% { background-position: 0 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes bounce-subtle {
          0%, 100% { transform: translateY(-3px); }
          50% { transform: translateY(3px); }
        }
        /* Updated Loop Animation for Line Drawing */
        @keyframes draw-line {
          0% { stroke-dasharray: 100; stroke-dashoffset: 100; opacity: 0; }
          10% { opacity: 1; }
          40% { stroke-dasharray: 100; stroke-dashoffset: 0; opacity: 1; }
          85% { opacity: 1; }
          100% { stroke-dasharray: 100; stroke-dashoffset: 0; opacity: 0; }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
          will-change: transform;
        }
        .animate-float-delayed {
          animation: float-delayed 7s ease-in-out infinite 1s;
          will-change: transform;
        }
        .animate-float-slow {
           animation: float 8s ease-in-out infinite;
           will-change: transform;
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
          will-change: transform, opacity;
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out both;
          will-change: transform, opacity;
        }
        .animate-wave {
          animation: wave 2s linear infinite;
          display: inline-block;
          transform-origin: 70% 70%;
          will-change: transform;
        }
        .animate-scroll-vertical {
          animation: scroll-vertical 30s linear infinite;
          will-change: transform;
        }
        .animate-scroll-vertical-reverse {
          animation: scroll-vertical-reverse 30s linear infinite;
          will-change: transform;
        }
        .animate-scroll-vertical:hover, .animate-scroll-vertical-reverse:hover {
          animation-play-state: paused;
        }
        /* Slower light drop for premium feel */
        .animate-drop-light {
          animation: drop-light 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          will-change: top, opacity;
        }
        .animate-text-shimmer {
          animation: text-shimmer 3s linear infinite;
          will-change: background-position;
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s ease-in-out infinite;
          will-change: transform;
        }
        .animate-draw-line {
          animation: draw-line 4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          will-change: stroke-dashoffset, opacity;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

export default App;
