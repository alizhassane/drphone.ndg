import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { Card } from '../../components/ui/card';
import { toast } from 'sonner';

export function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would submit to backend
    toast.success(
      t('language') === 'en' 
        ? 'Message sent! We\'ll get back to you soon.' 
        : 'Message envoyé! Nous vous répondrons bientôt.'
    );
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t('contact.title')}
          </h1>
          <p className="text-lg text-muted-foreground">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Contact Form */}
          <Card className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {t('contact.form.submit')}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label htmlFor="name">{t('contact.form.name')}</Label>
                <Input
                  id="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="email">{t('contact.form.email')}</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="phone">{t('contact.form.phone')}</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="message">{t('contact.form.message')}</Label>
                <Textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="mt-1.5"
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                {t('contact.form.submit')}
              </Button>
            </form>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {t('contact.info.title')}
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a href="tel:+15145551234" className="text-muted-foreground hover:text-primary transition-colors">
                      (514) 555-1234
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a href="mailto:info@drphone.ca" className="text-muted-foreground hover:text-primary transition-colors">
                      info@drphone.ca
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">{t('contact.info.title')}</p>
                    <p className="text-muted-foreground">{t('contact.info.address')}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">{t('contact.info.hours')}</p>
                    <div className="text-muted-foreground space-y-1 mt-1">
                      <p>{t('contact.info.hours.weekday')}</p>
                      <p>{t('contact.info.hours.saturday')}</p>
                      <p>{t('contact.info.hours.sunday')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Contact Buttons */}
            <Card className="p-6">
              <h3 className="font-semibold text-foreground mb-4">
                {t('language') === 'en' ? 'Quick Contact' : 'Contact Rapide'}
              </h3>
              <div className="space-y-3">
                <Button asChild className="w-full" size="lg">
                  <a href="tel:+15145551234">
                    <Phone className="w-4 h-4 mr-2" />
                    {t('hero.cta.call')}
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                  <a href="https://wa.me/15145551234" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    {t('hero.cta.whatsapp')}
                  </a>
                </Button>
                <Button asChild variant="outline" className="w-full" size="lg">
                  <a href="https://m.me/drphonemontrealpage" target="_blank" rel="noopener noreferrer">
                    <Send className="w-4 h-4 mr-2" />
                    {t('hero.cta.messenger')}
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Map */}
        <Card className="overflow-hidden">
          <div className="aspect-video w-full bg-gray-100">
            <iframe
              title="Dr.Phone Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.9283371048546!2d-73.57119168444238!3d45.50169337910118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4cc91a450f8d8c8b%3A0x9f4f3f8f8f8f8f8f!2s1234%20Rue%20Sainte-Catherine%20O%2C%20Montr%C3%A9al%2C%20QC!5e0!3m2!1sen!2sca!4v1234567890123!5m2!1sen!2sca"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Card>
      </div>
    </div>
  );
}
