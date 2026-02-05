export interface Service {
  id: string;
  icon: string;
  titleKey: string;
  descKey: string;
  active: boolean;
}

export interface Price {
  id: string;
  serviceKey: string;
  startingPrice: string;
  currency: string;
}

export interface FAQ {
  id: string;
  question: { en: string; fr: string };
  answer: { en: string; fr: string };
  active: boolean;
}

export interface Review {
  id: string;
  name: string;
  rating: 4 | 5;
  text: { en: string; fr: string };
  date: string;
  approved: boolean;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
  read: boolean;
}

export const mockServices: Service[] = [
  {
    id: '1',
    icon: 'Smartphone',
    titleKey: 'services.screen',
    descKey: 'services.screen.desc',
    active: true,
  },
  {
    id: '2',
    icon: 'Battery',
    titleKey: 'services.battery',
    descKey: 'services.battery.desc',
    active: true,
  },
  {
    id: '3',
    icon: 'Cable',
    titleKey: 'services.charging',
    descKey: 'services.charging.desc',
    active: true,
  },
  {
    id: '4',
    icon: 'Camera',
    titleKey: 'services.camera',
    descKey: 'services.camera.desc',
    active: true,
  },
  {
    id: '5',
    icon: 'Droplet',
    titleKey: 'services.water',
    descKey: 'services.water.desc',
    active: true,
  },
  {
    id: '6',
    icon: 'Volume2',
    titleKey: 'services.speaker',
    descKey: 'services.speaker.desc',
    active: true,
  },
];

export const mockPrices: Price[] = [
  {
    id: '1',
    serviceKey: 'prices.screen.title',
    startingPrice: '79',
    currency: 'CAD',
  },
  {
    id: '2',
    serviceKey: 'prices.battery.title',
    startingPrice: '49',
    currency: 'CAD',
  },
  {
    id: '3',
    serviceKey: 'prices.charging.title',
    startingPrice: '59',
    currency: 'CAD',
  },
  {
    id: '4',
    serviceKey: 'prices.camera.title',
    startingPrice: '89',
    currency: 'CAD',
  },
];

export const mockFAQs: FAQ[] = [
  {
    id: '1',
    question: {
      en: 'How long does a typical repair take?',
      fr: 'Combien de temps prend une réparation typique?',
    },
    answer: {
      en: 'Most repairs, such as screen replacements and battery changes, are completed within 30-60 minutes. More complex repairs may take 1-2 hours. We always provide an estimated time when you drop off your device.',
      fr: 'La plupart des réparations, comme les remplacements d\'écran et de batterie, sont terminées en 30-60 minutes. Les réparations plus complexes peuvent prendre 1-2 heures. Nous fournissons toujours un temps estimé lors du dépôt de votre appareil.',
    },
    active: true,
  },
  {
    id: '2',
    question: {
      en: 'Do you offer a warranty on repairs?',
      fr: 'Offrez-vous une garantie sur les réparations?',
    },
    answer: {
      en: 'Yes! All our repairs come with a 90-day warranty covering parts and labor. If you experience any issues with the repaired component within this period, we\'ll fix it free of charge.',
      fr: 'Oui! Toutes nos réparations sont couvertes par une garantie de 90 jours sur les pièces et la main-d\'œuvre. Si vous rencontrez des problèmes avec le composant réparé pendant cette période, nous le réparerons gratuitement.',
    },
    active: true,
  },
  {
    id: '3',
    question: {
      en: 'What brands do you repair?',
      fr: 'Quelles marques réparez-vous?',
    },
    answer: {
      en: 'We repair all major smartphone brands including Apple iPhone, Samsung, Google Pixel, LG, Huawei, OnePlus, and more. If you have a different brand, please contact us to confirm.',
      fr: 'Nous réparons toutes les grandes marques de smartphones, y compris Apple iPhone, Samsung, Google Pixel, LG, Huawei, OnePlus, et plus encore. Si vous avez une autre marque, veuillez nous contacter pour confirmer.',
    },
    active: true,
  },
  {
    id: '4',
    question: {
      en: 'Do I need an appointment?',
      fr: 'Ai-je besoin d\'un rendez-vous?',
    },
    answer: {
      en: 'Walk-ins are welcome! However, we recommend calling ahead or booking an appointment online to ensure minimal wait time, especially during peak hours.',
      fr: 'Les visites sans rendez-vous sont les bienvenues! Cependant, nous recommandons d\'appeler à l\'avance ou de réserver un rendez-vous en ligne pour minimiser le temps d\'attente, surtout pendant les heures de pointe.',
    },
    active: true,
  },
  {
    id: '5',
    question: {
      en: 'Will I lose my data during the repair?',
      fr: 'Vais-je perdre mes données pendant la réparation?',
    },
    answer: {
      en: 'In most cases, no. We perform physical repairs without affecting your data. However, we always recommend backing up your phone before any repair as a precaution.',
      fr: 'Dans la plupart des cas, non. Nous effectuons des réparations physiques sans affecter vos données. Cependant, nous recommandons toujours de sauvegarder votre téléphone avant toute réparation par précaution.',
    },
    active: true,
  },
  {
    id: '6',
    question: {
      en: 'What payment methods do you accept?',
      fr: 'Quels modes de paiement acceptez-vous?',
    },
    answer: {
      en: 'We accept cash, debit cards, all major credit cards (Visa, MasterCard, Amex), and mobile payments (Apple Pay, Google Pay).',
      fr: 'Nous acceptons l\'argent comptant, les cartes de débit, toutes les principales cartes de crédit (Visa, MasterCard, Amex) et les paiements mobiles (Apple Pay, Google Pay).',
    },
    active: true,
  },
];

export const mockReviews: Review[] = [
  {
    id: '1',
    name: 'Sophie L.',
    rating: 5,
    text: {
      en: 'Excellent service! They replaced my iPhone screen in just 45 minutes. The screen looks perfect and the price was very reasonable. Highly recommend!',
      fr: 'Excellent service! Ils ont remplacé l\'écran de mon iPhone en seulement 45 minutes. L\'écran est parfait et le prix était très raisonnable. Je recommande vivement!',
    },
    date: '2026-01-28',
    approved: true,
  },
  {
    id: '2',
    name: 'Marc D.',
    rating: 5,
    text: {
      en: 'Fast, professional, and trustworthy. Fixed my Samsung charging port issue same day. The technician explained everything clearly. Will definitely come back!',
      fr: 'Rapide, professionnel et digne de confiance. Ils ont réparé le problème de port de charge de mon Samsung le jour même. Le technicien a tout expliqué clairement. Je reviendrai certainement!',
    },
    date: '2026-01-25',
    approved: true,
  },
  {
    id: '3',
    name: 'Jessica T.',
    rating: 5,
    text: {
      en: 'Best phone repair shop in Montreal! They saved my water-damaged phone when I thought it was gone forever. Amazing work and great customer service.',
      fr: 'Meilleur atelier de réparation de téléphones à Montréal! Ils ont sauvé mon téléphone endommagé par l\'eau alors que je pensais qu\'il était perdu pour toujours. Travail incroyable et excellent service client.',
    },
    date: '2026-01-20',
    approved: true,
  },
  {
    id: '4',
    name: 'Thomas B.',
    rating: 4,
    text: {
      en: 'Very satisfied with the battery replacement. Phone works like new again. Only minor wait time. Good prices and quality service.',
      fr: 'Très satisfait du remplacement de batterie. Le téléphone fonctionne comme neuf. Temps d\'attente minime. Bons prix et service de qualité.',
    },
    date: '2026-01-18',
    approved: true,
  },
  {
    id: '5',
    name: 'Marie C.',
    rating: 5,
    text: {
      en: 'Professional and efficient. My camera was fixed in an hour and the warranty gives me peace of mind. The staff was very friendly and helpful.',
      fr: 'Professionnel et efficace. Ma caméra a été réparée en une heure et la garantie me donne la tranquillité d\'esprit. Le personnel était très sympathique et serviable.',
    },
    date: '2026-01-15',
    approved: true,
  },
  {
    id: '6',
    name: 'David P.',
    rating: 5,
    text: {
      en: 'Couldn\'t be happier! Dropped off my phone in the morning, picked it up during lunch with a perfect new screen. Fair pricing and excellent work.',
      fr: 'Je ne pourrais pas être plus heureux! J\'ai déposé mon téléphone le matin, je l\'ai récupéré à midi avec un nouvel écran parfait. Prix équitable et excellent travail.',
    },
    date: '2026-01-12',
    approved: true,
  },
];

export const mockMessages: Message[] = [
  {
    id: '1',
    name: 'Antoine Leblanc',
    email: 'antoine.leblanc@example.com',
    phone: '514-555-0123',
    message: 'Hi, I need to replace the screen on my iPhone 13 Pro. How much would it cost and how long would it take?',
    date: '2026-02-05T10:30:00',
    read: false,
  },
  {
    id: '2',
    name: 'Emma Tremblay',
    email: 'emma.t@example.com',
    phone: '514-555-0456',
    message: 'My Samsung Galaxy S23 won\'t charge anymore. Do you have availability today for a repair?',
    date: '2026-02-04T14:15:00',
    read: false,
  },
  {
    id: '3',
    name: 'Lucas Roy',
    email: 'lucas.roy@example.com',
    phone: '514-555-0789',
    message: 'Thank you for the great service yesterday! My phone works perfectly now.',
    date: '2026-02-03T09:45:00',
    read: true,
  },
];
