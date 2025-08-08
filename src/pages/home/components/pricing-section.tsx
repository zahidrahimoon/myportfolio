import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Icon } from '@/components/ui/icons';
import { pricingPlans } from '@/constants/home';

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-h2 text-foreground mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-body-large text-muted-foreground">
            Choose the plan that's right for you
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <Card key={index} className={`relative border-2 ${plan.popular ? 'border-brand-primary shadow-xl' : 'border-border'}`}>
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-brand-primary">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-h4 text-foreground">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-display-2 font-bold text-foreground">{plan.price}</span>
                  <span className="text-body text-muted-foreground">/{plan.period}</span>
                </div>
                <CardDescription className="text-body mt-2 text-muted-foreground">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <Icon name="checkCircle" className="h-5 w-5 text-status-success mr-3 flex-shrink-0" />
                      <span className="text-body text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className={`w-full text-button ${plan.popular ? 'bg-brand-primary hover:bg-brand-primary/90' : ''}`}
                  variant={plan.popular ? 'default' : 'outline'}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
} 