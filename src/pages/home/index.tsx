
import WebsiteHeader from '@/components/shared/website-header';
import { HeroSection } from './components/hero-section';
import { FeaturesSection } from './components/features-section';
import { TestimonialsSection } from './components/testimonials-section';
import { PricingSection } from './components/pricing-section';
import { CTASection } from './components/cta-section';
import { Footer } from './components/footer';

const Home = () => {
  return (
    <div className="min-h-screen">
      <WebsiteHeader />
      <HeroSection />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Home;
