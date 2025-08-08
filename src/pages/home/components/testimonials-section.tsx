import { Card, CardContent } from '@/components/ui/card';
import { Icon } from '@/components/ui/icons';
import { testimonials } from '@/constants/home';

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-h2 text-foreground mb-4">
            What Our Users Say
          </h2>
          <p className="text-body-large text-muted-foreground">
            Join thousands of satisfied developers
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-lg">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Icon key={i} name="star" className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-body text-muted-foreground mb-4">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="text-subtitle text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-caption text-muted-foreground">
                    {testimonial.role}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
} 