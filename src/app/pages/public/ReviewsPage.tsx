import { Star } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../../components/ui/card';
import { mockReviews } from '../../data/mockData';

export function ReviewsPage() {
  const { t, language } = useLanguage();

  const approvedReviews = mockReviews.filter(r => r.approved);
  
  // Calculate average rating
  const avgRating = approvedReviews.length > 0
    ? (approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length).toFixed(1)
    : '0.0';

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('reviews.title')}
          </h1>
          <p className="text-lg text-muted-foreground mb-6">
            {t('reviews.subtitle')}
          </p>
          
          {/* Average Rating */}
          <div className="inline-flex flex-col items-center gap-2 bg-gray-50 px-8 py-4 rounded-xl">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-6 h-6 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>
            <p className="text-2xl font-bold text-foreground">{avgRating}/5</p>
            <p className="text-sm text-muted-foreground">
              {approvedReviews.length} {language === 'en' ? 'reviews' : 'avis'}
            </p>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {approvedReviews.map((review) => (
            <Card key={review.id} className="p-6 flex flex-col">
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
              <p className="text-foreground mb-4 leading-relaxed flex-1">
                "{review.text[language]}"
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <p className="font-medium text-foreground">{review.name}</p>
                <p className="text-sm text-muted-foreground">
                  {new Date(review.date).toLocaleDateString(language === 'en' ? 'en-CA' : 'fr-CA', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center bg-gray-50 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            {language === 'en' ? 'Ready to experience our service?' : 'Prêt à découvrir notre service?'}
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:+15145551234"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors font-medium min-h-[48px]"
            >
              {t('hero.cta.call')}
            </a>
            <a
              href="https://wa.me/15145551234"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors font-medium min-h-[48px]"
            >
              {t('hero.cta.whatsapp')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
