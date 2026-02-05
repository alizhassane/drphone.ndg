import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { mockServices } from '../data/mockData';
import * as LucideIcons from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl mb-4">{t('services.title')}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {mockServices.filter(s => s.active).map((service) => {
            const IconComponent = (LucideIcons as any)[service.icon] || LucideIcons.Wrench;
            return (
              <Card key={service.id} className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                      <IconComponent className="h-10 w-10 text-primary" />
                    </div>
                    <h2 className="mb-3">{t(service.titleKey)}</h2>
                    <p className="text-muted-foreground mb-6">
                      {t(service.descKey)}
                    </p>
                    <Button 
                      onClick={() => onNavigate('contact')}
                      className="w-full"
                    >
                      {t('services.cta')}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center bg-gray-50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl mb-4">
            {t('hero.subtitle')}
          </h2>
          <p className="text-muted-foreground mb-6">
            {t('why.warranty.desc')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => onNavigate('contact')}>
              {t('nav.contact')}
            </Button>
            <Button size="lg" variant="outline" onClick={() => window.open('tel:+15145551234')}>
              {t('hero.cta.call')}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
