import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icons';

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-brand-primary to-brand-secondary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-h2 text-white mb-4">
          Ready to Get Started?
        </h2>
        <p className="text-body-large text-white/90 mb-8 max-w-2xl mx-auto">
          Join thousands of developers who are already building amazing websites with our boilerplate.
        </p>
        <Button size="lg" variant="secondary" className="text-button-large px-8 py-3">
          Start Building Today
          <Icon name="arrowRight" className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </section>
  );
} 