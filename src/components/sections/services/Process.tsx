'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, CheckCircle, Users, Target, Rocket } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PROCESS = {
  title: 'Our Proven Process',
  subtitle: 'From concept to deployment, we follow a structured approach that ensures success',
  description:
    'Our battle-tested methodology combines industry best practices with innovative thinking to deliver exceptional results for every client.',
  ctaText: 'Start Your Project',
  ctaHref: '/contact',
  steps: [
    {
      number: '01',
      title: 'Discovery & Strategy',
      description:
        'We dive deep into your business goals, challenges, and requirements to create a comprehensive project roadmap.',
      icon: 'Target',
      duration: '1-2 weeks',
      deliverables: ['Requirements analysis', 'Technical specification', 'Project timeline'],
    },
    {
      number: '02',
      title: 'Design & Planning',
      description:
        'Our team creates detailed designs and architecture plans that align with your vision and technical requirements.',
      icon: 'Users',
      duration: '2-3 weeks',
      deliverables: ['System architecture', 'UI/UX designs', 'Development plan'],
    },
    {
      number: '03',
      title: 'Development & Testing',
      description:
        'We build your solution using cutting-edge technologies while maintaining rigorous quality standards throughout.',
      icon: 'Rocket',
      duration: '4-12 weeks',
      deliverables: ['Working software', 'Quality assurance', 'Performance optimization'],
    },
  ],
} as const;

type ProcessProps = Partial<typeof DEFAULT_PROCESS>;

export default function Process(props: ProcessProps) {
  const config = { ...DEFAULT_PROCESS, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Target':
        return Target;
      case 'Users':
        return Users;
      case 'Rocket':
        return Rocket;
      default:
        return CheckCircle;
    }
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="process" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-muted-foreground">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Process Steps */}
        <div className="grid gap-8 lg:gap-12 mb-16">
          {config.steps.map((step, idx) => {
            const IconComponent = getIcon(step.icon);
            const isEven = idx % 2 === 0;

            return (
              <div
                key={idx}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold">
                      <span data-editable={`steps[${idx}].number`}>{step.number}</span>
                    </div>
                    <Badge variant="secondary" className="text-sm">
                      <span data-editable={`steps[${idx}].duration`}>{step.duration}</span>
                    </Badge>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                    <span data-editable={`steps[${idx}].title`}>{step.title}</span>
                  </h3>

                  <p className="text-muted-foreground text-lg mb-6">
                    <span data-editable={`steps[${idx}].description`}>{step.description}</span>
                  </p>

                  {/* Deliverables */}
                  <div>
                    <h4 className="font-semibold mb-3 text-foreground">Key Deliverables:</h4>
                    <ul className="space-y-2">
                      {step.deliverables.map((deliverable, deliverableIdx) => (
                        <li key={deliverableIdx} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span
                            className="text-muted-foreground"
                            data-editable={`steps[${idx}].deliverables[${deliverableIdx}]`}
                          >
                            {deliverable}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Visual */}
                <div className={`${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <Card className="bg-card text-card-foreground border-border">
                    <CardContent className="p-8 text-center">
                      <div className="bg-primary/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                        <IconComponent className="w-12 h-12 text-primary" />
                      </div>
                      <div className="text-6xl font-bold text-primary/20 mb-4">
                        <span data-editable={`steps[${idx}].number`}>{step.number}</span>
                      </div>
                      <div className="text-sm text-muted-foreground uppercase tracking-wider">
                        Step <span data-editable={`steps[${idx}].number`}>{step.number}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Connector Line */}
                {idx < config.steps.length - 1 && (
                  <div className="lg:col-span-2 flex justify-center py-8">
                    <div className="w-px h-16 bg-border"></div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleCTAClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
