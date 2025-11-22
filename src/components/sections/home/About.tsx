'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Target, Award, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_ABOUT = {
  title: 'About Global Tech Innovations',
  subtitle: 'Leading Technology Consulting Since 2010',
  description:
    'We are a premier technology consulting firm dedicated to helping businesses navigate the digital transformation landscape. Our team of expert consultants combines deep technical knowledge with strategic business insight to deliver innovative solutions that drive growth and efficiency.',
  missionTitle: 'Our Mission',
  missionDescription:
    'To empower organizations with cutting-edge technology solutions that transform challenges into competitive advantages, fostering innovation and sustainable growth in an ever-evolving digital world.',
  imageUrl:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&h=600&q=80',
  imageAlt: 'Global Tech Innovations team collaboration',
  stats: [
    { icon: 'Users', label: 'Expert Consultants', value: '50+' },
    { icon: 'Target', label: 'Projects Completed', value: '500+' },
    { icon: 'Award', label: 'Years of Excellence', value: '13+' },
  ],
  values: ['Innovation-Driven Solutions', 'Client-Centric Approach', 'Technical Excellence'],
  ctaText: 'Learn About Our Services',
  ctaHref: '/services',
  teamCtaText: 'Meet Our Team',
  teamCtaHref: '/team',
} as const;

type AboutProps = Partial<typeof DEFAULT_ABOUT>;

export default function About(props: AboutProps) {
  const config = { ...DEFAULT_ABOUT, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Users':
        return Users;
      case 'Target':
        return Target;
      case 'Award':
        return Award;
      default:
        return Users;
    }
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleTeamCtaClick = () => {
    navigate(config.teamCtaHref);
  };

  return (
    <section id="about" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-6">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center mb-20">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/3] relative rounded-lg overflow-hidden bg-muted">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                data-editable-src="imageUrl"
                fill
                className="object-cover transition-transform duration-300 hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Mission Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">
                <span data-editable="missionTitle">{config.missionTitle}</span>
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                <span data-editable="missionDescription">{config.missionDescription}</span>
              </p>
            </div>

            {/* Values */}
            <div>
              <h4 className="text-xl font-semibold mb-4">Core Values</h4>
              <div className="flex flex-wrap gap-3">
                {config.values.map((value, idx) => (
                  <Badge key={idx} variant="secondary" className="px-4 py-2 text-sm">
                    <span data-editable={`values[${idx}]`}>{value}</span>
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={handleCtaClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={handleTeamCtaClick}
                data-editable-href="teamCtaHref"
                data-href={config.teamCtaHref}
              >
                <span data-editable="teamCtaText">{config.teamCtaText}</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-card text-card-foreground rounded-lg p-8 sm:p-12">
          <div className="grid gap-8 sm:grid-cols-3">
            {config.stats.map((stat, idx) => {
              const IconComponent = getIcon(stat.icon);
              return (
                <Card key={idx} className="bg-background border-border">
                  <CardContent className="p-6 text-center">
                    <div className="flex justify-center mb-4">
                      <div className="bg-primary text-primary-foreground p-3 rounded-full">
                        <IconComponent className="h-6 w-6" />
                      </div>
                    </div>
                    <div className="text-3xl font-bold text-primary mb-2">
                      <span data-editable={`stats[${idx}].value`}>{stat.value}</span>
                    </div>
                    <div className="text-sm text-muted-foreground font-medium">
                      <span data-editable={`stats[${idx}].label`}>{stat.label}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
