import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { mockPrices } from '../../data/mockData';
import { Alert, AlertDescription } from '../../components/ui/alert';

export function PricesPage() {
  const { t } = useLanguage();

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('prices.title')}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('prices.subtitle')}
          </p>
        </div>

        {/* Info Alert */}
        <Alert className="mb-8 max-w-3xl mx-auto">
          <AlertDescription>
            {t('prices.note')}
          </AlertDescription>
        </Alert>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {mockPrices.map((price) => (
            <Card key={price.id} className="p-6 text-center hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {t(price.serviceKey)}
              </h3>
              <div className="mb-4">
                <p className="text-sm text-muted-foreground mb-1">{t('prices.starting')}</p>
                <p className="text-4xl font-bold text-primary">
                  ${price.startingPrice}
                </p>
                <p className="text-sm text-muted-foreground mt-1">{price.currency}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* What's Included */}
        <div className="max-w-3xl mx-auto mb-12">
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              {t('why.warranty')}
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{t('why.warranty.desc')}</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{t('why.quality.desc')}</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{t('why.fast.desc')}</span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground">{t('why.expert.desc')}</span>
              </li>
            </ul>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gray-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {t('services.cta')}
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            {t('contact.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/contact">{t('nav.contact')}</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="tel:+15145551234">{t('hero.cta.call')}</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
