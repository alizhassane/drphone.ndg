import { useState } from 'react';
import { Star, Check, X, Trash2 } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { mockReviews, Review } from '../../data/mockData';
import { toast } from 'sonner';

export function AdminReviews() {
  const { t, language } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>(mockReviews);

  const handleApprove = (id: string) => {
    setReviews(reviews.map(r => 
      r.id === id ? { ...r, approved: true } : r
    ));
    toast.success(t('language') === 'en' ? 'Review approved' : 'Avis approuvé');
  };

  const handleReject = (id: string) => {
    setReviews(reviews.map(r => 
      r.id === id ? { ...r, approved: false } : r
    ));
    toast.success(t('language') === 'en' ? 'Review rejected' : 'Avis rejeté');
  };

  const handleDelete = (id: string) => {
    if (confirm(t('language') === 'en' ? 'Delete this review?' : 'Supprimer cet avis?')) {
      setReviews(reviews.filter(r => r.id !== id));
      toast.success(t('language') === 'en' ? 'Review deleted' : 'Avis supprimé');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {t('admin.menu.reviews')}
        </h1>
        <p className="text-muted-foreground">
          {t('language') === 'en' 
            ? 'Manage customer reviews and ratings' 
            : 'Gérer les avis et notes des clients'}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-1">
            {t('language') === 'en' ? 'Total Reviews' : 'Total des Avis'}
          </p>
          <p className="text-3xl font-bold text-foreground">{reviews.length}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-1">
            {t('language') === 'en' ? 'Approved' : 'Approuvés'}
          </p>
          <p className="text-3xl font-bold text-green-600">
            {reviews.filter(r => r.approved).length}
          </p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted-foreground mb-1">
            {t('language') === 'en' ? 'Average Rating' : 'Note Moyenne'}
          </p>
          <p className="text-3xl font-bold text-yellow-500">
            {(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)} ⭐
          </p>
        </Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t('language') === 'en' ? 'Customer' : 'Client'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Rating' : 'Note'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Review' : 'Avis'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Date' : 'Date'}</TableHead>
              <TableHead>{t('language') === 'en' ? 'Status' : 'Statut'}</TableHead>
              <TableHead className="text-right">{t('language') === 'en' ? 'Actions' : 'Actions'}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {reviews.map((review) => (
              <TableRow key={review.id}>
                <TableCell className="font-medium">{review.name}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </TableCell>
                <TableCell className="max-w-md">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {review.text[language]}
                  </p>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {new Date(review.date).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Badge variant={review.approved ? 'default' : 'secondary'}>
                    {review.approved ? t('admin.status.approved') : t('admin.status.pending')}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    {!review.approved && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleApprove(review.id)}
                        className="text-green-600 hover:text-green-700"
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                    )}
                    {review.approved && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleReject(review.id)}
                        className="text-orange-600 hover:text-orange-700"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(review.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
