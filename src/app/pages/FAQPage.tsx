import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../components/ui/accordion';
import { Button } from '../components/ui/button';
import { mockFAQs } from '../data/mockData';

interface FAQPageProps {
  onNavigate: (page: string) => void;
}

export const FAQPage: React.FC<FAQPageProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();

  const activeFAQs = mockFAQs.filter(faq => faq.active);

  return (
    <div className="min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl mb-4">{t('faq.title')}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('faq.subtitle')}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {activeFAQs.map((faq) => (
              <AccordionItem 
                key={faq.id} 
                value={faq.id}
                className="border rounded-lg px-6 bg-white"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="pr-4">{faq.question[language]}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  {faq.answer[language]}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Still Have Questions CTA */}
        <div className="mt-16 text-center bg-gray-50 rounded-2xl p-8 md:p-12 max-w-3xl mx-auto">
          <h2 className="text-2xl mb-4">
            {language === 'en' ? 'Still have questions?' : 'Vous avez encore des questions?'}
          </h2>
          <p className="text-muted-foreground mb-6">
            {language === 'en' 
              ? 'Our team is here to help. Contact us and we\'ll get back to you as soon as possible.'
              : 'Notre équipe est là pour vous aider. Contactez-nous et nous vous répondrons dans les plus brefs délais.'}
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
