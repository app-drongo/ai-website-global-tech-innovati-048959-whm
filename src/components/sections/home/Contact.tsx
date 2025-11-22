'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Get in Touch',
  subtitle:
    "Ready to transform your business? Let's discuss your technology needs and explore how we can help you achieve your goals.",
  formTitle: 'Send us a message',
  nameLabel: 'Full Name',
  emailLabel: 'Email Address',
  companyLabel: 'Company',
  messageLabel: 'Message',
  submitText: 'Send Message',
  contactInfoTitle: 'Contact Information',
  contactMethods: [
    {
      icon: 'MapPin',
      label: 'Office Address',
      value: '123 Innovation Drive, Tech District, San Francisco, CA 94105',
    },
    {
      icon: 'Phone',
      label: 'Phone Number',
      value: '+1 (555) 123-4567',
    },
    {
      icon: 'Mail',
      label: 'Email Address',
      value: 'hello@globaltechinnovations.com',
    },
  ],
  businessHours: [
    'Monday - Friday: 9:00 AM - 6:00 PM PST',
    'Saturday: 10:00 AM - 2:00 PM PST',
    'Sunday: Closed',
  ],
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Reset form
    setFormData({ name: '', email: '', company: '', message: '' });
    setIsSubmitting(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MapPin':
        return <MapPin className="h-5 w-5" />;
      case 'Phone':
        return <Phone className="h-5 w-5" />;
      case 'Mail':
        return <Mail className="h-5 w-5" />;
      default:
        return <Mail className="h-5 w-5" />;
    }
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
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

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6">
                <span data-editable="formTitle">{config.formTitle}</span>
              </h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                data-form-id="692102148d796595a9e90d51"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      <span data-editable="nameLabel">{config.nameLabel}</span>
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={e => handleInputChange('name', e.target.value)}
                      className="bg-background text-foreground border-border"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">
                      <span data-editable="emailLabel">{config.emailLabel}</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={e => handleInputChange('email', e.target.value)}
                      className="bg-background text-foreground border-border"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">
                    <span data-editable="companyLabel">{config.companyLabel}</span>
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    value={formData.company}
                    onChange={e => handleInputChange('company', e.target.value)}
                    className="bg-background text-foreground border-border"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">
                    <span data-editable="messageLabel">{config.messageLabel}</span>
                  </Label>
                  <Textarea
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={e => handleInputChange('message', e.target.value)}
                    className="bg-background text-foreground border-border resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  <Send className="h-4 w-4 mr-2" />
                  <span data-editable="submitText">
                    {isSubmitting ? 'Sending...' : config.submitText}
                  </span>
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold mb-6">
                  <span data-editable="contactInfoTitle">{config.contactInfoTitle}</span>
                </h3>

                <div className="space-y-6">
                  {config.contactMethods.map((method, idx) => (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="bg-primary/10 text-primary p-3 rounded-lg">
                        {getIcon(method.icon)}
                      </div>
                      <div>
                        <h4 className="font-medium mb-1">
                          <span data-editable={`contactMethods[${idx}].label`}>{method.label}</span>
                        </h4>
                        <p className="text-muted-foreground">
                          <span data-editable={`contactMethods[${idx}].value`}>{method.value}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Business Hours */}
            <Card className="bg-card text-card-foreground">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-accent/10 text-accent p-3 rounded-lg">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold">Business Hours</h3>
                </div>

                <div className="space-y-3">
                  {config.businessHours.map((hours, idx) => (
                    <p key={idx} className="text-muted-foreground">
                      <span data-editable={`businessHours[${idx}]`}>{hours}</span>
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
