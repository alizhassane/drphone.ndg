import React from 'react';
import { Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { mockPrices } from '../data/mockData';
import { Badge } from '../components/ui/badge';

interface PricesPageProps {
  onNavigate: (page: string) => void;
}

export const PricesPage: React.FC<PricesPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl mb-4">{t('prices.title')}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('prices.subtitle')}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto mb-8">
          {mockPrices.map((price) => (
            <Card key={price.id} className="hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <h2 className="mb-2">{t(price.serviceKey)}</h2>
                <Badge variant="secondary" className="mx-auto">
                  {t('prices.starting')}
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <div className="mb-6">
                  <span className="text-5xl text-primary">
                    ${price.startingPrice}
                  </span>
                  <span className="text-muted-foreground ml-2">{price.currency}</span>
                </div>
                <Button 
                  onClick={() => onNavigate('contact')}
                  className="w-full"
                >
                  {t('services.cta')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Note */}
        <div className="text-center text-sm text-muted-foreground mb-12 max-w-3xl mx-auto">
          {t('prices.note')}
        </div>

        {/* What's Included */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-gray-50">
            <CardContent className="p-8">
              <h2 className="text-2xl mb-6 text-center">{t('why.title')}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1">{t('why.warranty')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('why.warranty.desc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1">{t('why.fast')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('why.fast.desc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1">{t('why.quality')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('why.quality.desc')}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-primary rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1">{t('why.expert')}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t('why.expert.desc')}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <h2 className="text-2xl mb-4">
            {t('hero.subtitle')}
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => onNavigate('contact')}>
              {t('services.cta')}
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
