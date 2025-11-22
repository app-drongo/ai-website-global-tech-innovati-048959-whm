'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Shield, Zap, Users, Globe, BarChart3, Cog } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Innovative Technology Solutions',
  subtitle:
    'Empowering businesses with cutting-edge technology consulting and digital transformation services',
  ctaText: 'Explore Our Services',
  ctaHref: '/services',
  features: [
    {
      icon: 'Shield',
      title: 'Cybersecurity Excellence',
      description:
        'Comprehensive security audits, threat assessment, and implementation of robust security frameworks to protect your digital assets.',
      badge: 'Security',
    },
    {
      icon: 'Zap',
      title: 'Digital Transformation',
      description:
        'Accelerate your business growth with cloud migration, process automation, and modern technology stack implementation.',
      badge: 'Innovation',
    },
    {
      icon: 'Users',
      title: 'Expert Consulting',
      description:
        'Strategic technology consulting with our team of certified professionals and industry experts across multiple domains.',
      badge: 'Expertise',
    },
    {
      icon: 'Globe',
      title: 'Global Infrastructure',
      description:
        'Scalable cloud solutions and infrastructure design that grows with your business needs across international markets.',
      badge: 'Scale',
    },
    {
      icon: 'BarChart3',
      title: 'Data Analytics',
      description:
        'Transform raw data into actionable insights with advanced analytics, machine learning, and business intelligence solutions.',
      badge: 'Intelligence',
    },
    {
      icon: 'Cog',
      title: 'System Integration',
      description:
        'Seamless integration of existing systems with modern technologies to optimize workflows and enhance productivity.',
      badge: 'Integration',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Shield,
      Zap,
      Users,
      Globe,
      BarChart3,
      Cog,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Shield;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 group"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
            >
              <CardContent className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-muted text-muted-foreground rounded-2xl p-8 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-foreground">
              Ready to Transform Your Business?
            </h3>
            <p className="text-lg mb-6 max-w-2xl mx-auto">
              Let our expert team help you leverage the latest technologies to drive innovation and
              growth.
            </p>
            <Button
              onClick={handleCTAClick}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
