import React from 'react';
import { Star } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Card, CardContent } from '../components/ui/card';
import { mockReviews } from '../data/mockData';
import { Button } from '../components/ui/button';

interface ReviewsPageProps {
  onNavigate: (page: string) => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({ onNavigate }) => {
  const { language, t } = useLanguage();

  const approvedReviews = mockReviews.filter(r => r.approved && r.rating >= 4);

  // Calculate average rating
  const averageRating = approvedReviews.length > 0
    ? (approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length).toFixed(1)
    : '5.0';

  return (
    <div className="min-h-screen py-12 md:py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl mb-4">{t('reviews.title')}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            {t('reviews.subtitle')}
          </p>

          {/* Average Rating */}
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <span className="text-2xl">{averageRating}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            {language === 'en' 
              ? `Based on ${approvedReviews.length} reviews`
              : `Basé sur ${approvedReviews.length} avis`}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {approvedReviews.map((review) => (
            <Card key={review.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-sm mb-4 leading-relaxed">
                  "{review.text[language]}"
                </p>

                {/* Reviewer Info */}
                <div className="flex items-center justify-between pt-4 border-t">
                  <p className="text-sm">
                    <span className="text-muted-foreground">— </span>
                    {review.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(review.date).toLocaleDateString(language === 'fr' ? 'fr-CA' : 'en-CA', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gray-50 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl mb-4">
            {language === 'en' 
              ? 'Experience the Dr.Phone difference'
              : 'Découvrez la différence Dr.Phone'}
          </h2>
          <p className="text-muted-foreground mb-6">
            {language === 'en'
              ? 'Join thousands of satisfied customers in Montréal. Get your phone repaired today.'
              : 'Rejoignez des milliers de clients satisfaits à Montréal. Faites réparer votre téléphone dès aujourd\'hui.'}
          </p>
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
