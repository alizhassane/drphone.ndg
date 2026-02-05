import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'fr';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.prices': 'Prices',
    'nav.faq': 'FAQ',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact',
    'nav.admin': 'Admin',
    
    // Hero Section
    'hero.title': 'Expert Phone Repair in Montréal',
    'hero.subtitle': 'Fast, reliable repairs with a warranty. We fix all brands and models.',
    'hero.cta.call': 'Call Now',
    'hero.cta.whatsapp': 'WhatsApp',
    'hero.cta.messenger': 'Messenger',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'Professional phone repair services for all brands',
    'services.screen': 'Screen Replacement',
    'services.screen.desc': 'High-quality screen replacements with original parts',
    'services.battery': 'Battery Replacement',
    'services.battery.desc': 'Restore your phone\'s battery life with genuine batteries',
    'services.charging': 'Charging Port',
    'services.charging.desc': 'Fix charging issues and port damage',
    'services.camera': 'Camera Repair',
    'services.camera.desc': 'Restore camera functionality and image quality',
    'services.water': 'Water Damage',
    'services.water.desc': 'Emergency water damage repair and recovery',
    'services.speaker': 'Speaker/Microphone',
    'services.speaker.desc': 'Audio repair for speakers and microphones',
    'services.cta': 'Get a Quote',
    
    // Why Choose
    'why.title': 'Why Choose Dr.Phone?',
    'why.warranty': 'Warranty Included',
    'why.warranty.desc': 'All repairs come with a 90-day warranty',
    'why.fast': 'Fast Service',
    'why.fast.desc': 'Most repairs completed in 30-60 minutes',
    'why.expert': 'Expert Technicians',
    'why.expert.desc': 'Certified professionals with years of experience',
    'why.quality': 'Quality Parts',
    'why.quality.desc': 'We use only original or high-quality replacement parts',
    
    // Prices
    'prices.title': 'Transparent Pricing',
    'prices.subtitle': 'Fair and competitive prices for all repairs',
    'prices.starting': 'Starting from',
    'prices.note': '* Final price varies by phone model. Contact us for an exact quote.',
    'prices.screen.title': 'Screen Repair',
    'prices.battery.title': 'Battery Replacement',
    'prices.charging.title': 'Charging Port',
    'prices.camera.title': 'Camera Repair',
    
    // Reviews
    'reviews.title': 'What Our Customers Say',
    'reviews.subtitle': 'Trusted by thousands in Montréal',
    
    // Contact
    'contact.title': 'Get in Touch',
    'contact.subtitle': 'Visit us or send us a message',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email',
    'contact.form.phone': 'Phone',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send Message',
    'contact.info.title': 'Contact Information',
    'contact.info.address': '1234 Sainte-Catherine St W, Montréal, QC H3G 1P1',
    'contact.info.hours': 'Hours',
    'contact.info.hours.weekday': 'Mon-Fri: 9:00 AM - 7:00 PM',
    'contact.info.hours.saturday': 'Saturday: 10:00 AM - 6:00 PM',
    'contact.info.hours.sunday': 'Sunday: 11:00 AM - 5:00 PM',
    
    // Footer
    'footer.description': 'Your trusted phone repair shop in Montréal. Expert service, fair prices, and quality guaranteed.',
    'footer.links': 'Quick Links',
    'footer.hours': 'Business Hours',
    'footer.contact': 'Contact Us',
    'footer.rights': 'All rights reserved.',
    
    // FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Find answers to common questions',
    
    // Admin
    'admin.login.title': 'Admin Login',
    'admin.login.email': 'Email',
    'admin.login.password': 'Password',
    'admin.login.submit': 'Sign In',
    'admin.dashboard.title': 'Dashboard',
    'admin.dashboard.messages': 'Messages',
    'admin.dashboard.reviews': 'Reviews',
    'admin.dashboard.services': 'Services',
    'admin.dashboard.prices': 'Prices',
    'admin.menu.dashboard': 'Dashboard',
    'admin.menu.services': 'Manage Services',
    'admin.menu.prices': 'Manage Prices',
    'admin.menu.faq': 'Manage FAQ',
    'admin.menu.reviews': 'Manage Reviews',
    'admin.menu.messages': 'Messages',
    'admin.menu.logout': 'Logout',
    'admin.action.edit': 'Edit',
    'admin.action.delete': 'Delete',
    'admin.action.add': 'Add New',
    'admin.action.save': 'Save',
    'admin.action.cancel': 'Cancel',
    'admin.status.active': 'Active',
    'admin.status.inactive': 'Inactive',
    'admin.status.pending': 'Pending',
    'admin.status.approved': 'Approved',
  },
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.services': 'Services',
    'nav.prices': 'Tarifs',
    'nav.faq': 'FAQ',
    'nav.reviews': 'Avis',
    'nav.contact': 'Contact',
    'nav.admin': 'Admin',
    
    // Hero Section
    'hero.title': 'Réparation de Téléphone Expert à Montréal',
    'hero.subtitle': 'Réparations rapides et fiables avec garantie. Nous réparons toutes les marques et modèles.',
    'hero.cta.call': 'Appelez',
    'hero.cta.whatsapp': 'WhatsApp',
    'hero.cta.messenger': 'Messenger',
    
    // Services
    'services.title': 'Nos Services',
    'services.subtitle': 'Services de réparation professionnels pour toutes les marques',
    'services.screen': 'Remplacement d\'écran',
    'services.screen.desc': 'Remplacement d\'écran de haute qualité avec pièces d\'origine',
    'services.battery': 'Remplacement de batterie',
    'services.battery.desc': 'Restaurez l\'autonomie de votre téléphone avec des batteries authentiques',
    'services.charging': 'Port de charge',
    'services.charging.desc': 'Réparez les problèmes de charge et les dommages au port',
    'services.camera': 'Réparation de caméra',
    'services.camera.desc': 'Restaurez la fonctionnalité et la qualité d\'image de la caméra',
    'services.water': 'Dégâts d\'eau',
    'services.water.desc': 'Réparation d\'urgence et récupération des dégâts d\'eau',
    'services.speaker': 'Haut-parleur/Microphone',
    'services.speaker.desc': 'Réparation audio pour haut-parleurs et microphones',
    'services.cta': 'Obtenir un devis',
    
    // Why Choose
    'why.title': 'Pourquoi Choisir Dr.Phone?',
    'why.warranty': 'Garantie Incluse',
    'why.warranty.desc': 'Toutes les réparations sont couvertes par une garantie de 90 jours',
    'why.fast': 'Service Rapide',
    'why.fast.desc': 'La plupart des réparations terminées en 30-60 minutes',
    'why.expert': 'Techniciens Experts',
    'why.expert.desc': 'Professionnels certifiés avec des années d\'expérience',
    'why.quality': 'Pièces de Qualité',
    'why.quality.desc': 'Nous utilisons uniquement des pièces d\'origine ou de haute qualité',
    
    // Prices
    'prices.title': 'Tarification Transparente',
    'prices.subtitle': 'Prix justes et compétitifs pour toutes les réparations',
    'prices.starting': 'À partir de',
    'prices.note': '* Le prix final varie selon le modèle de téléphone. Contactez-nous pour un devis exact.',
    'prices.screen.title': 'Réparation d\'écran',
    'prices.battery.title': 'Remplacement de batterie',
    'prices.charging.title': 'Port de charge',
    'prices.camera.title': 'Réparation de caméra',
    
    // Reviews
    'reviews.title': 'Ce Que Disent Nos Clients',
    'reviews.subtitle': 'La confiance de milliers de personnes à Montréal',
    
    // Contact
    'contact.title': 'Contactez-nous',
    'contact.subtitle': 'Visitez-nous ou envoyez-nous un message',
    'contact.form.name': 'Nom',
    'contact.form.email': 'Courriel',
    'contact.form.phone': 'Téléphone',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Envoyer',
    'contact.info.title': 'Coordonnées',
    'contact.info.address': '1234 Rue Sainte-Catherine O, Montréal, QC H3G 1P1',
    'contact.info.hours': 'Horaires',
    'contact.info.hours.weekday': 'Lun-Ven: 9h00 - 19h00',
    'contact.info.hours.saturday': 'Samedi: 10h00 - 18h00',
    'contact.info.hours.sunday': 'Dimanche: 11h00 - 17h00',
    
    // Footer
    'footer.description': 'Votre atelier de réparation de téléphones de confiance à Montréal. Service expert, prix équitables et qualité garantie.',
    'footer.links': 'Liens Rapides',
    'footer.hours': 'Heures d\'ouverture',
    'footer.contact': 'Nous Contacter',
    'footer.rights': 'Tous droits réservés.',
    
    // FAQ
    'faq.title': 'Questions Fréquentes',
    'faq.subtitle': 'Trouvez des réponses aux questions courantes',
    
    // Admin
    'admin.login.title': 'Connexion Admin',
    'admin.login.email': 'Courriel',
    'admin.login.password': 'Mot de passe',
    'admin.login.submit': 'Se connecter',
    'admin.dashboard.title': 'Tableau de bord',
    'admin.dashboard.messages': 'Messages',
    'admin.dashboard.reviews': 'Avis',
    'admin.dashboard.services': 'Services',
    'admin.dashboard.prices': 'Tarifs',
    'admin.menu.dashboard': 'Tableau de bord',
    'admin.menu.services': 'Gérer les services',
    'admin.menu.prices': 'Gérer les tarifs',
    'admin.menu.faq': 'Gérer FAQ',
    'admin.menu.reviews': 'Gérer les avis',
    'admin.menu.messages': 'Messages',
    'admin.menu.logout': 'Déconnexion',
    'admin.action.edit': 'Modifier',
    'admin.action.delete': 'Supprimer',
    'admin.action.add': 'Ajouter',
    'admin.action.save': 'Sauvegarder',
    'admin.action.cancel': 'Annuler',
    'admin.status.active': 'Actif',
    'admin.status.inactive': 'Inactif',
    'admin.status.pending': 'En attente',
    'admin.status.approved': 'Approuvé',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
