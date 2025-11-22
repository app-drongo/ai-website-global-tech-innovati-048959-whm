'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, Quote, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_TESTIMONIALS = {
  title: 'What Our Clients Say',
  subtitle: 'Trusted by leading companies worldwide to deliver innovative technology solutions',
  testimonials: [
    {
      id: '1',
      name: 'Sarah Chen',
      position: 'CTO',
      company: 'TechFlow Solutions',
      content:
        'Global Tech Innovations transformed our entire infrastructure. Their cloud migration strategy reduced our costs by 40% while improving performance dramatically.',
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
      imageAlt: 'Sarah Chen, CTO at TechFlow Solutions',
    },
    {
      id: '2',
      name: 'Marcus Rodriguez',
      position: 'VP of Engineering',
      company: 'DataCore Industries',
      content:
        "The AI implementation they delivered exceeded all expectations. Our data processing efficiency increased by 300% and we're now leading our market segment.",
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
      imageAlt: 'Marcus Rodriguez, VP of Engineering at DataCore Industries',
    },
    {
      id: '3',
      name: 'Emily Watson',
      position: 'CEO',
      company: 'InnovateLab',
      content:
        "Their cybersecurity audit and implementation saved us from potential threats we didn't even know existed. Professional, thorough, and results-driven.",
      rating: 5,
      imageUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
      imageAlt: 'Emily Watson, CEO at InnovateLab',
    },
  ],
  ctaText: 'Start Your Project',
  ctaHref: '/contact',
  showCta: true,
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const navigate = useSmartNavigation();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-primary text-primary' : 'text-muted-foreground'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={testimonial.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <div className="mb-4">
                  <Quote className="w-8 h-8 text-primary opacity-60" />
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {renderStars(testimonial.rating)}
                </div>

                {/* Content */}
                <blockquote className="text-foreground mb-6 leading-relaxed">
                  <span data-editable={`testimonials[${idx}].content`}>
                    "{testimonial.content}"
                  </span>
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden bg-muted">
                    <Image
                      src={testimonial.imageUrl}
                      alt={testimonial.imageAlt}
                      fill
                      className="object-cover"
                      data-editable-src={`testimonials[${idx}].imageUrl`}
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">
                      <span data-editable={`testimonials[${idx}].name`}>{testimonial.name}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].position`}>
                        {testimonial.position}
                      </span>
                      {' at '}
                      <span data-editable={`testimonials[${idx}].company`}>
                        {testimonial.company}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        {config.showCta && (
          <div className="text-center">
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ready to Transform Your Business?
              </h3>
              <p className="text-muted-foreground mb-6">
                Join these industry leaders and experience the Global Tech Innovations difference.
              </p>
              <Button
                onClick={handleCtaClick}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
