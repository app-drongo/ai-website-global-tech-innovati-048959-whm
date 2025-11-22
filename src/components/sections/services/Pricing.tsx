'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, ArrowRight, Star } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  title: 'Transparent Pricing for Every Business',
  subtitle: 'Choose the perfect plan to accelerate your digital transformation journey',
  plans: [
    {
      name: 'Starter',
      price: '2,500',
      period: 'per project',
      description: 'Perfect for small businesses starting their digital journey',
      features: ['Technology Assessment', 'Basic Digital Strategy', 'Implementation Roadmap'],
      popular: false,
      ctaText: 'Get Started',
      ctaHref: '/contact',
    },
    {
      name: 'Professional',
      price: '8,500',
      period: 'per month',
      description: 'Comprehensive solutions for growing enterprises',
      features: [
        'Full Digital Transformation',
        'Cloud Migration & Setup',
        '24/7 Technical Support',
        'Performance Monitoring',
      ],
      popular: true,
      ctaText: 'Start Free Trial',
      ctaHref: '/contact',
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'tailored solution',
      description: 'Scalable solutions for large organizations',
      features: [
        'Custom Architecture Design',
        'Dedicated Success Manager',
        'Advanced Security & Compliance',
        'Priority Support & Training',
      ],
      popular: false,
      ctaText: 'Contact Sales',
      ctaHref: '/contact',
    },
  ],
  guaranteeText: '30-day money-back guarantee',
  supportText: 'All plans include expert consultation and ongoing support',
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  const handlePlanSelect = (href: string) => {
    navigate(href);
  };

  return (
    <section id="pricing" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3 mb-12">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative transition-all duration-300 hover:shadow-lg ${
                plan.popular
                  ? 'border-primary bg-card text-card-foreground ring-2 ring-primary/20'
                  : 'bg-card text-card-foreground hover:border-primary/50'
              }`}
              onMouseEnter={() => setHoveredPlan(idx)}
              onMouseLeave={() => setHoveredPlan(null)}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1 flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="text-center pb-8">
                <h3 className="text-xl font-semibold mb-2">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold">
                    {plan.price !== 'Custom' && '$'}
                    <span data-editable={`plans[${idx}].price`}>{plan.price}</span>
                  </span>
                  <span className="text-muted-foreground ml-2">
                    <span data-editable={`plans[${idx}].period`}>/{plan.period}</span>
                  </span>
                </div>
                <p className="text-muted-foreground">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>
              </CardHeader>

              <CardContent className="pt-0">
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span data-editable={`plans[${idx}].features[${featureIdx}]`}>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => handlePlanSelect(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                  className={`w-full transition-all duration-300 ${
                    plan.popular
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  size="lg"
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                  <ArrowRight
                    className={`w-4 h-4 ml-2 transition-transform duration-300 ${
                      hoveredPlan === idx ? 'translate-x-1' : ''
                    }`}
                  />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center space-y-4">
          <p className="text-muted-foreground">
            <span data-editable="guaranteeText">{config.guaranteeText}</span>
          </p>
          <p className="text-sm text-muted-foreground">
            <span data-editable="supportText">{config.supportText}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
