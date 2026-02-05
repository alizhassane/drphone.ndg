import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';

export function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/services', label: t('nav.services') },
    { to: '/prices', label: t('nav.prices') },
    { to: '/faq', label: t('nav.faq') },
    { to: '/reviews', label: t('nav.reviews') },
    { to: '/contact', label: t('nav.contact') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">Dr.Phone</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm transition-colors hover:text-primary ${
                  isActive(link.to) ? 'text-primary font-medium' : 'text-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Language Switcher & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
              className="flex items-center gap-1 px-3 py-1.5 text-sm border border-border rounded-md hover:bg-accent transition-colors"
              aria-label="Switch language"
            >
              <span className="text-base">{language === 'en' ? '🇬🇧' : '🇫🇷'}</span>
              <span className="hidden sm:inline">{language === 'en' ? 'EN' : 'FR'}</span>
            </button>
            
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground hover:bg-accent rounded-md transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 px-4 text-base transition-colors hover:bg-accent rounded-md ${
                  isActive(link.to) ? 'text-primary font-medium bg-accent' : 'text-foreground'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Quick Contact Buttons - Mobile Only */}
            <div className="mt-4 pt-4 border-t border-border space-y-2 px-4">
              <Button
                asChild
                className="w-full bg-primary hover:bg-primary/90"
              >
                <a href="tel:+15145551234">
                  <Phone className="w-4 h-4 mr-2" />
                  {t('hero.cta.call')}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="w-full"
              >
                <a href="https://wa.me/15145551234" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {t('hero.cta.whatsapp')}
                </a>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
