import { createRootRoute, Outlet } from '@tanstack/react-router';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Spotlight } from '../components/Spotlight';

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <div className="min-h-screen bg-brand-dark text-brand-text font-sans selection:bg-brand-accent selection:text-brand-dark relative flex flex-col">
      <div className="bg-noise"></div>

      {/* Fixed Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="bg-grid-pattern w-full h-full absolute top-0 left-0"></div>
        <div className="grid-cross w-full h-full absolute top-0 left-0"></div>
      </div>

      <Navbar />

      <main className="relative z-10 flex-grow">
        <Spotlight />
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
