'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Code, Cloud, Shield, Zap, Users, BarChart3 } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_SERVICES = {
  title: 'Our Services',
  subtitle: 'Comprehensive technology solutions tailored to drive your business forward',
  description:
    'From strategic consulting to implementation, we deliver end-to-end technology services that transform your business operations and accelerate growth.',
  ctaText: 'Get Started',
  ctaHref: '/contact',
  services: [
    {
      id: '1',
      icon: 'Code',
      title: 'Custom Software Development',
      description:
        'Tailored software solutions built with cutting-edge technologies to meet your unique business requirements.',
      features: ['Full-stack development', 'API integration', 'Legacy system modernization'],
      pricing: 'Starting at $15,000',
    },
    {
      id: '2',
      icon: 'Cloud',
      title: 'Cloud Infrastructure',
      description:
        'Scalable cloud solutions that optimize performance, reduce costs, and ensure business continuity.',
      features: ['AWS/Azure migration', 'DevOps automation', '24/7 monitoring'],
      pricing: 'Starting at $8,000',
    },
    {
      id: '3',
      icon: 'Shield',
      title: 'Cybersecurity Solutions',
      description:
        'Comprehensive security frameworks to protect your digital assets and ensure regulatory compliance.',
      features: ['Security audits', 'Threat monitoring', 'Compliance management'],
      pricing: 'Starting at $12,000',
    },
  ],
  additionalServices: [
    'Digital Transformation Consulting',
    'Data Analytics & Business Intelligence',
    'Mobile App Development',
  ],
} as const;

type ServicesProps = Partial<typeof DEFAULT_SERVICES>;

export default function Services(props: ServicesProps) {
  const config = { ...DEFAULT_SERVICES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Code: Code,
      Cloud: Cloud,
      Shield: Shield,
      Zap: Zap,
      Users: Users,
      BarChart3: BarChart3,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Code;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  const handleServiceInquiry = (serviceId: string) => {
    navigate(`/contact?service=${serviceId}`);
  };

  return (
    <section id="services" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-xl sm:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.services.map((service, idx) => (
            <Card
              key={service.id}
              className="bg-card text-card-foreground hover:shadow-lg transition-shadow duration-300"
            >
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                    {getIcon(service.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`services[${idx}].pricing`}>{service.pricing}</span>
                  </Badge>
                </div>
                <CardTitle className="text-2xl">
                  <span data-editable={`services[${idx}].title`}>{service.title}</span>
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  <span data-editable={`services[${idx}].description`}>{service.description}</span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center gap-2 text-sm">
                      <Zap className="h-4 w-4 text-primary" />
                      <span data-editable={`services[${idx}].features[${featureIdx}]`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => handleServiceInquiry(service.id)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  data-editable-href="ctaHref"
                  data-href={`/contact?service=${service.id}`}
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="bg-muted text-muted-foreground rounded-lg p-8 mb-12">
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Additional Services
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {config.additionalServices.map((service, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 bg-background text-foreground p-4 rounded-lg"
              >
                <BarChart3 className="h-5 w-5 text-primary" />
                <span data-editable={`additionalServices[${idx}]`} className="font-medium">
                  {service}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-primary text-primary-foreground rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Business?</h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss how our technology solutions can drive your success.
          </p>
          <Button
            onClick={handleCTAClick}
            size="lg"
            className="bg-background text-foreground hover:bg-background/90"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
