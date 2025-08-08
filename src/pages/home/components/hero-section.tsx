import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icons';
import { stats } from '@/constants/home';

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 pt-16">
      <div className="container mx-auto px-4 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <Badge variant="secondary" className="mb-6">
            🚀 Now Available
          </Badge>
          <h1 className="text-display-1 text-foreground mb-6">
            Build Amazing Websites
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
              {" "}Faster Than Ever
            </span>
          </h1>
          <p className="text-body-large text-muted-foreground mb-8 max-w-2xl mx-auto">
            A modern React boilerplate with everything you need to create stunning websites. 
            Built with TypeScript, Tailwind CSS, and the latest web technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-button-large px-8 py-3">
              Get Started Free
              <Icon name="arrowRight" className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-button-large px-8 py-3">
              View Documentation
            </Button>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className={`text-h2 ${stat.color}`}>{stat.value}</div>
              <div className="text-body-small text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 