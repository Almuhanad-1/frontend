# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is "Alt Founders" - a React-based single-page application for a personal branding and content systems agency for founders. The application is built with React 19, TypeScript, Vite, and uses Tailwind CSS (loaded via CDN) for styling.

## Development Commands

- **Install dependencies**: `npm install`
- **Run dev server**: `npm run dev` (starts on port 3000, accessible at http://localhost:3000)
- **Build for production**: `npm run build`
- **Preview production build**: `npm run preview`

## Environment Setup

The project requires a `GEMINI_API_KEY` to be set in `.env.local` for full functionality. The Vite config exposes this as both `process.env.API_KEY` and `process.env.GEMINI_API_KEY`.

## Architecture

### Client-Side Routing System

This is a **single-page application without a traditional router library**. Instead, it uses a custom navigation system via React Context:

- **NavigationContext** (`components/NavigationContext.tsx`): Provides navigation state and methods
  - Manages `currentPage` state with type: `'home' | 'booking' | 'services' | 'about' | 'blog' | 'lead-capture'`
  - `navigateTo(page)` function switches between pages
  - `refreshKey` increments on navigation to force component remounts and reset internal state
  - Automatically scrolls to top on page changes with `behavior: 'instant'`

- **App.tsx**: Main application container
  - Wraps content in `NavigationProvider`
  - `MainContent` component reads `currentPage` from context
  - Conditionally renders page components based on `currentPage` value
  - Uses `key={refreshKey}` on page components to force remount on navigation
  - Conditionally hides Navbar and Footer when on 'lead-capture' page

### Page Structure

All page components live in `components/` directory:
- Home page composed of: Hero, BusinessNeeds, About, Testimonials, ClientReviews, BetterResults, Newsletter
- Standalone pages: BookSession, ServicesPage, AboutPage, BlogPage, LeadCapturePage

### Styling Approach

- **Tailwind CSS**: Loaded via CDN (`https://cdn.tailwindcss.com`) in `index.html`
- **Custom Tailwind config**: Extended in `<script>` tag in `index.html` with brand colors:
  - `brand-dark`: `#020410` (deep navy/black)
  - `brand-card`: `#0B1021` (dark card background)
  - `brand-blue`: `#3b82f6`
  - `brand-accent`: `#22d3ee` (electric cyan for highlights)
  - `brand-purple`: `#d946ef`
  - `brand-text`: `#f8fafc` (off-white)
  - `brand-muted`: `#94a3b8` (gray)
- **Global styles**: In `index.html` (grid patterns, noise overlay, glassmorphism utilities)
- **Animation styles**: Defined in `App.tsx` as inline `<style>` tag (float, wave, scroll, shimmer, etc.)
- **Font**: Outfit from Google Fonts

### Key Visual Effects

- Fixed background grid pattern with subtle fade
- Noise texture overlay (SVG-based)
- Glassmorphism effects with `glass-panel-dark` utility class
- `<Spotlight />` component appears globally on all pages for dynamic scroll effects
- Multiple custom animations: float, wave, scroll-vertical, drop-light, text-shimmer, draw-line, etc.

## Important Notes

- Entry point: `index.tsx` renders `<App />` into `#root`
- TypeScript is configured (TypeScript 5.8.2)
- Path alias `@` resolves to project root (configured in `vite.config.ts`)
- React 19 is used (newer features may be available)
- The app uses `React.StrictMode`
