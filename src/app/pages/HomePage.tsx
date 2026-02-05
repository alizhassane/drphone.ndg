import React from 'react';
import { Phone, MessageCircle, Send, Shield, Clock, Award, Wrench, Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockServices, mockPrices, mockReviews } from '../data/mockData';
import * as LucideIcons from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();

  const whyChooseItems = [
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

  const topReviews = mockReviews.filter(r => r.approved).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-50 to-gray-100 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-3xl md:text-5xl mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              {t('hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <Button
                size="lg"
                className="w-full sm:w-auto gap-2 min-h-[48px]"
                onClick={() => window.open('tel:+15145551234')}
              >
                <Phone className="h-5 w-5" />
                {t('hero.cta.call')}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-2 min-h-[48px]"
                onClick={() => window.open('https://wa.me/15145551234')}
              >
                <MessageCircle className="h-5 w-5" />
                {t('hero.cta.whatsapp')}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-2 min-h-[48px]"
                onClick={() => window.open('https://m.me/drphone')}
              >
                <Send className="h-5 w-5" />
                {t('hero.cta.messenger')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl mb-4">{t('services.title')}</h2>
            <p className="text-muted-foreground">{t('services.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockServices.filter(s => s.active).map((service) => {
              const IconComponent = (LucideIcons as any)[service.icon] || LucideIcons.Wrench;
              return (
                <Card key={service.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="mb-2">{t(service.titleKey)}</h3>
                        <p className="text-sm text-muted-foreground">{t(service.descKey)}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Button onClick={() => onNavigate('services')} size="lg">
              {t('services.cta')}
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Dr.Phone */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-4xl text-center mb-12">{t('why.title')}</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseItems.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="mb-2">{t(item.titleKey)}</h3>
                  <p className="text-sm text-muted-foreground">{t(item.descKey)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Price Teaser */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl mb-4">{t('prices.title')}</h2>
            <p className="text-muted-foreground">{t('prices.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {mockPrices.map((price) => (
              <Card key={price.id} className="text-center">
                <CardContent className="p-6">
                  <h3 className="mb-4">{t(price.serviceKey)}</h3>
                  <div className="mb-2">
                    <span className="text-sm text-muted-foreground">{t('prices.starting')}</span>
                    <div className="text-3xl text-primary mt-1">
                      ${price.startingPrice}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button onClick={() => onNavigate('prices')} variant="outline" size="lg">
              {t('nav.prices')}
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Teaser */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl mb-4">{t('reviews.title')}</h2>
            <p className="text-muted-foreground">{t('reviews.subtitle')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {topReviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm mb-4">{review.text[language]}</p>
                  <p className="text-sm text-muted-foreground">— {review.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button onClick={() => onNavigate('reviews')} variant="outline" size="lg">
              {t('nav.reviews')}
            </Button>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="text-2xl mb-6">{t('contact.info.title')}</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <a href="tel:+15145551234" className="hover:text-primary transition-colors">
                        (514) 555-1234
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="h-5 w-5 text-primary mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    <div>
                      <a href="https://wa.me/15145551234" className="hover:text-primary transition-colors">
                        WhatsApp
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="h-5 w-5 text-primary mt-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm3 8h-1.35c-.538 0-.65.221-.65.778V10h2l-.209 2H13v7h-3v-7H8v-2h2V7.692C10 5.923 10.931 5 13.029 5H15v3z"/>
                    </svg>
                    <div>
                      <a href="https://m.me/drphone" className="hover:text-primary transition-colors">
                        Messenger
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="mb-3">{t('contact.info.hours')}</h3>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>{t('contact.info.hours.weekday')}</p>
                    <p>{t('contact.info.hours.saturday')}</p>
                    <p>{t('contact.info.hours.sunday')}</p>
                  </div>
                </div>
              </div>

              <div>
                <div className="bg-gray-100 rounded-lg p-4 h-full min-h-[300px] flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <svg className="w-16 h-16 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-sm">
                      1234 Sainte-Catherine St W<br />
                      Montréal, QC H3G 1P1
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
