'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Shield, Zap, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_CTA = {
  title: 'Ready to Transform Your Business?',
  subtitle:
    'Join hundreds of companies that trust Global Tech Innovations to drive their digital transformation and accelerate growth.',
  description:
    'Our expert team is ready to analyze your unique challenges and deliver customized technology solutions that scale with your business.',
  primaryCtaText: 'Start Your Project',
  primaryCtaHref: '/contact',
  secondaryCtaText: 'View Case Studies',
  secondaryCtaHref: '/case-studies',
  features: [
    'Free consultation and project assessment',
    '24/7 dedicated support and maintenance',
    'Scalable solutions built for growth',
  ],
  stats: [
    { label: 'Projects Delivered', value: '500+', icon: 'shield' },
    { label: 'Client Satisfaction', value: '99%', icon: 'zap' },
    { label: 'Expert Consultants', value: '50+', icon: 'users' },
  ],
  backgroundPattern: true,
  urgencyText: 'Limited spots available for Q1 2024 projects',
} as const;

type CtaProps = Partial<typeof DEFAULT_CTA>;

export default function Cta(props: CtaProps) {
  const config = { ...DEFAULT_CTA, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.primaryCtaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'shield':
        return <Shield className="h-6 w-6" />;
      case 'zap':
        return <Zap className="h-6 w-6" />;
      case 'users':
        return <Users className="h-6 w-6" />;
      default:
        return <Shield className="h-6 w-6" />;
    }
  };

  return (
    <section
      id="cta"
      className="relative bg-primary text-primary-foreground py-20 lg:py-24 overflow-hidden"
    >
      {/* Background Pattern */}
      {config.backgroundPattern && (
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-foreground/20 to-transparent" />
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-primary-foreground/10 blur-xl" />
            <div className="absolute bottom-10 right-10 w-48 h-48 rounded-full bg-primary-foreground/10 blur-xl" />
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-primary-foreground/5 blur-2xl" />
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Urgency Banner */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-8">
            <div className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse" />
            <span className="text-sm font-medium" data-editable="urgencyText">
              {config.urgencyText}
            </span>
          </div>

          {/* Main Content */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
            <span data-editable="title">{config.title}</span>
          </h2>

          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          <p className="text-base text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>

          {/* Features List */}
          <div className="grid gap-4 sm:grid-cols-3 mb-12 max-w-3xl mx-auto">
            {config.features.map((feature, idx) => (
              <div key={idx} className="flex items-center justify-center sm:justify-start text-sm">
                <div className="w-2 h-2 bg-accent rounded-full mr-3 flex-shrink-0" />
                <span data-editable={`features[${idx}]`} className="text-primary-foreground/90">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              onClick={handlePrimaryClick}
              data-editable-href="primaryCtaHref"
              data-href={config.primaryCtaHref}
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8 py-3 text-lg font-semibold group transition-all duration-300 transform hover:scale-105"
            >
              <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={handleSecondaryClick}
              data-editable-href="secondaryCtaHref"
              data-href={config.secondaryCtaHref}
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 py-3 text-lg font-semibold transition-all duration-300"
            >
              <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid gap-8 sm:grid-cols-3 max-w-2xl mx-auto">
            {config.stats.map((stat, idx) => (
              <Card
                key={idx}
                className="bg-primary-foreground/10 border-primary-foreground/20 backdrop-blur-sm"
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-3 text-accent">{getIcon(stat.icon)}</div>
                  <div className="text-2xl font-bold mb-1" data-editable={`stats[${idx}].value`}>
                    {stat.value}
                  </div>
                  <div
                    className="text-sm text-primary-foreground/80"
                    data-editable={`stats[${idx}].label`}
                  >
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
