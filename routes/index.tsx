import { createFileRoute } from '@tanstack/react-router';
import { Hero } from '../components/Hero';
import { BusinessNeeds } from '../components/BusinessNeeds';
import { About } from '../components/About';
import { Testimonials } from '../components/Testimonials';
import { ClientReviews } from '../components/ClientReviews';
import { BetterResults } from '../components/BetterResults';
import { Newsletter } from '../components/Newsletter';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return (
    <div className="animate-fade-in-up">
      <Hero />
      <BusinessNeeds />
      <About />
      <Testimonials />
      <ClientReviews />
      <BetterResults />
      <Newsletter />
    </div>
  );
}
