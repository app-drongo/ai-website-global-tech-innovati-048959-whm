'use client';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_NAVIGATION = {
  logo: 'Global Tech Innovations',
  logoHref: '#hero',
  navItems: [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '/services' },
    { label: 'Contact', href: '#contact' },
  ],
  ctaText: 'Get Started',
  ctaHref: '#contact',
  mobileMenuLabel: 'Open navigation menu',
  closeMenuLabel: 'Close navigation menu',
} as const;

type NavigationProps = Partial<typeof DEFAULT_NAVIGATION>;

export default function Navigation(props: NavigationProps) {
  const config = { ...DEFAULT_NAVIGATION, ...props };
  const navigate = useSmartNavigation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleNavClick = (href: string) => {
    navigate(href);
    setIsOpen(false);
  };

  const handleLogoClick = () => {
    navigate(config.logoHref);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="navigation">
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-background/95 backdrop-blur-sm border-b border-border shadow-sm'
            : 'bg-transparent'
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <button
                onClick={handleLogoClick}
                className="text-xl lg:text-2xl font-bold text-foreground hover:text-primary transition-colors duration-200"
                data-editable-href="logoHref"
                data-href={config.logoHref}
              >
                <span data-editable="logo">{config.logo}</span>
              </button>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <ul className="flex items-center space-x-6 lg:space-x-8">
                {config.navItems.map((item, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleNavClick(item.href)}
                      className="text-foreground hover:text-primary transition-colors duration-200 font-medium relative group"
                      data-editable-href={`navItems[${idx}].href`}
                      data-href={item.href}
                    >
                      <span data-editable={`navItems[${idx}].label`}>{item.label}</span>
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-200 group-hover:w-full"></span>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Desktop CTA */}
              <Button
                onClick={handleCtaClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Sheet open={isOpen} onOpenChange={setIsOpen}>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-foreground hover:text-primary hover:bg-accent"
                    aria-label={config.mobileMenuLabel}
                  >
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="bg-background text-foreground border-border w-80 sm:w-96"
                >
                  <div className="flex flex-col h-full">
                    {/* Mobile Header */}
                    <div className="flex items-center justify-between pb-6 border-b border-border">
                      <span className="text-xl font-bold text-foreground" data-editable="logo">
                        {config.logo}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsOpen(false)}
                        className="text-foreground hover:text-primary hover:bg-accent"
                        aria-label={config.closeMenuLabel}
                      >
                        <X className="h-5 w-5" />
                      </Button>
                    </div>

                    {/* Mobile Navigation */}
                    <div className="flex-1 py-6">
                      <ul className="space-y-4">
                        {config.navItems.map((item, idx) => (
                          <li key={idx}>
                            <button
                              onClick={() => handleNavClick(item.href)}
                              className="flex items-center justify-between w-full py-3 px-4 text-left text-foreground hover:text-primary hover:bg-accent rounded-lg transition-all duration-200 group"
                              data-editable-href={`navItems[${idx}].href`}
                              data-href={item.href}
                            >
                              <span
                                className="text-lg font-medium"
                                data-editable={`navItems[${idx}].label`}
                              >
                                {item.label}
                              </span>
                              <ChevronRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Mobile CTA */}
                    <div className="pt-6 border-t border-border">
                      <Button
                        onClick={handleCtaClick}
                        className="w-full bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200"
                        size="lg"
                        data-editable-href="ctaHref"
                        data-href={config.ctaHref}
                      >
                        <span data-editable="ctaText">{config.ctaText}</span>
                        <ChevronRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </nav>
    </section>
  );
}
