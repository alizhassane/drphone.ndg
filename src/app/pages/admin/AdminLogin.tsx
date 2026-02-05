import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Phone } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { toast } from 'sonner';

export function AdminLogin() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication - in production, this would call an API
    if (credentials.email && credentials.password) {
      localStorage.setItem('adminAuthenticated', 'true');
      toast.success(t('language') === 'en' ? 'Login successful!' : 'Connexion réussie!');
      navigate('/admin/dashboard');
    } else {
      toast.error(t('language') === 'en' ? 'Invalid credentials' : 'Identifiants invalides');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-xl mb-4">
            <Lock className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {t('admin.login.title')}
          </h1>
          <p className="text-muted-foreground">Dr.Phone Admin Panel</p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <Label htmlFor="email">{t('admin.login.email')}</Label>
              <Input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={credentials.email}
                onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
                className="mt-1.5"
                placeholder="admin@drphone.ca"
              />
            </div>
            <div>
              <Label htmlFor="password">{t('admin.login.password')}</Label>
              <Input
                id="password"
                type="password"
                required
                autoComplete="current-password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                className="mt-1.5"
                placeholder="••••••••"
              />
            </div>
            <Button type="submit" className="w-full" size="lg">
              {t('admin.login.submit')}
            </Button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <button
              onClick={() => navigate('/')}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              ← {t('language') === 'en' ? 'Back to website' : 'Retour au site'}
            </button>
          </div>
        </Card>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {t('language') === 'en' 
            ? 'Demo credentials: any email/password' 
            : 'Démo: tout email/mot de passe'}
        </p>
      </div>
    </div>
  );
}
