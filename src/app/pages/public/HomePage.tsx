import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Send, Star, Shield, Clock, Award, Wrench } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { mockServices, mockReviews } from '../../data/mockData';

export function HomePage() {
  const { t, language } = useLanguage();

  const whyChooseFeatures = [
    {
      icon: Shield,
      titleKey: 'why.warranty',
      descKey: 'why.warranty.desc',
    },
    {
      icon: Clock,
      titleKey: 'why.fast',
      descKey: 'why.fast.desc',
    },
    {
      icon: Award,
      titleKey: 'why.expert',
      descKey: 'why.expert.desc',
    },
    {
      icon: Wrench,
      titleKey: 'why.quality',
      descKey: 'why.quality.desc',
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 w-full sm:w-auto min-h-[48px]"
              >
                <a href="tel:+15145551234" className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  {t('hero.cta.call')}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-[48px]"
              >
                <a href="https://wa.me/15145551234" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                  <MessageCircle className="w-5 h-5" />
                  {t('hero.cta.whatsapp')}
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto min-h-[48px]"
              >
                <a href="https://m.me/drphonemontrealpage" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                  <Send className="w-5 h-5" />
                  {t('hero.cta.messenger')}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('services.title')}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockServices.filter(s => s.active).map((service) => {
              const IconComponent = LucideIcons[service.icon as keyof typeof LucideIcons] as React.ComponentType<{ className?: string }>;
              
              return (
                <Card key={service.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground mb-2">
                        {t(service.titleKey)}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {t(service.descKey)}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-10">
            <Button asChild size="lg">
              <Link to="/services">{t('services.cta')}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('why.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {t(feature.titleKey)}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(feature.descKey)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Price Teaser Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('prices.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('prices.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { service: t('prices.screen.title'), price: '79' },
              { service: t('prices.battery.title'), price: '49' },
              { service: t('prices.charging.title'), price: '59' },
              { service: t('prices.camera.title'), price: '89' },
            ].map((item, index) => (
              <Card key={index} className="p-6 text-center">
                <h3 className="font-semibold text-foreground mb-3">{item.service}</h3>
                <div className="mb-2">
                  <p className="text-sm text-muted-foreground">{t('prices.starting')}</p>
                  <p className="text-3xl font-bold text-primary">${item.price}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link to="/prices">{t('nav.prices')}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {t('reviews.title')}
            </h2>
            <p className="text-lg text-muted-foreground">
              {t('reviews.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockReviews.filter(r => r.approved).slice(0, 3).map((review) => (
              <Card key={review.id} className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-foreground mb-4 leading-relaxed">
                  "{review.text[language]}"
                </p>
                <p className="text-sm font-medium text-muted-foreground">{review.name}</p>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button asChild variant="outline" size="lg">
              <Link to="/reviews">{t('nav.reviews')}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Location & Contact CTA */}
      <section className="py-16 md:py-20 bg-primary text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            {t('contact.title')}
          </h2>
          <p className="text-lg mb-8 opacity-90">
            {t('contact.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="min-h-[48px]"
            >
              <Link to="/contact">{t('nav.contact')}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white/10 min-h-[48px]"
            >
              <a href="tel:+15145551234">
                <Phone className="w-5 h-5 mr-2" />
                (514) 555-1234
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
