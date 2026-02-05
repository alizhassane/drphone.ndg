import { MessageSquare, Star, Wrench, DollarSign, TrendingUp } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../../components/ui/card';
import { mockMessages, mockReviews, mockServices, mockPrices } from '../../data/mockData';

export function AdminDashboard() {
  const { t } = useLanguage();

  const stats = [
    {
      title: t('admin.dashboard.messages'),
      value: mockMessages.filter(m => !m.read).length,
      total: mockMessages.length,
      icon: MessageSquare,
      color: 'bg-blue-500',
    },
    {
      title: t('admin.dashboard.reviews'),
      value: mockReviews.filter(r => !r.approved).length,
      total: mockReviews.length,
      icon: Star,
      color: 'bg-yellow-500',
    },
    {
      title: t('admin.dashboard.services'),
      value: mockServices.filter(s => s.active).length,
      total: mockServices.length,
      icon: Wrench,
      color: 'bg-green-500',
    },
    {
      title: t('admin.dashboard.prices'),
      value: mockPrices.length,
      total: mockPrices.length,
      icon: DollarSign,
      color: 'bg-purple-500',
    },
  ];

  const recentMessages = mockMessages.slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {t('admin.dashboard.title')}
        </h1>
        <p className="text-muted-foreground">
          {t('language') === 'en' 
            ? 'Overview of your phone repair business' 
            : 'Aperçu de votre entreprise de réparation'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-sm text-muted-foreground mb-1">{stat.title}</h3>
              <div className="flex items-end gap-2">
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                {stat.value !== stat.total && (
                  <p className="text-sm text-muted-foreground pb-1">/ {stat.total}</p>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Messages */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">
              {t('language') === 'en' ? 'Recent Messages' : 'Messages Récents'}
            </h2>
            <MessageSquare className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="space-y-4">
            {recentMessages.length > 0 ? (
              recentMessages.map((message) => (
                <div key={message.id} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${message.read ? 'bg-gray-300' : 'bg-primary'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-medium text-foreground truncate">{message.name}</p>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {new Date(message.date).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">{message.message}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-center py-4">
                {t('language') === 'en' ? 'No messages yet' : 'Aucun message'}
              </p>
            )}
          </div>
        </Card>

        {/* Quick Stats */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-foreground">
              {t('language') === 'en' ? 'Quick Stats' : 'Statistiques Rapides'}
            </h2>
            <TrendingUp className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">
                {t('language') === 'en' ? 'Unread Messages' : 'Messages Non Lus'}
              </span>
              <span className="font-semibold text-foreground">
                {mockMessages.filter(m => !m.read).length}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">
                {t('language') === 'en' ? 'Pending Reviews' : 'Avis En Attente'}
              </span>
              <span className="font-semibold text-foreground">
                {mockReviews.filter(r => !r.approved).length}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">
                {t('language') === 'en' ? 'Active Services' : 'Services Actifs'}
              </span>
              <span className="font-semibold text-foreground">
                {mockServices.filter(s => s.active).length}
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-muted-foreground">
                {t('language') === 'en' ? 'Average Rating' : 'Note Moyenne'}
              </span>
              <span className="font-semibold text-foreground">
                {(mockReviews.reduce((sum, r) => sum + r.rating, 0) / mockReviews.length).toFixed(1)} ⭐
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
