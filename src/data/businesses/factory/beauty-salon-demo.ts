import type { WebsiteConfig } from '~/data/businesses/factory-types';

export const beautySalonDemo: WebsiteConfig = {
  slug: 'beauty-salon-demo',
  category: 'beauty-salon',
  status: 'demo',
  isDemo: true,
  languages: ['fr', 'ar'],
  businessName: {
    fr: 'Maison Azur Beauté (démo fictive)',
    ar: 'دار أزور للتجميل (عرض افتراضي)',
  },
  shortName: { fr: 'Maison Azur', ar: 'دار أزور' },
  tagline: {
    fr: 'Institut de démonstration · Rabat',
    ar: 'مركز تجريبي · الرباط',
  },
  contact: {
    phone: '+212 6 00 00 00 00',
    whatsapp: '+212 6 00 00 00 00',
    email: 'contact@example.ma',
    countryCode: '212',
  },
  location: {
    address: {
      fr: '24, avenue Exemple — adresse fictive',
      ar: '24، شارع المثال — عنوان افتراضي',
    },
    city: { fr: 'Rabat', ar: 'الرباط' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rabat%2C+Morocco',
  },
  openingHours: [
    { day: 'monday', opens: '09:00', closes: '18:00' },
    { day: 'tuesday', opens: '09:00', closes: '18:00' },
    { day: 'wednesday', opens: '09:00', closes: '18:00' },
    { day: 'thursday', opens: '09:00', closes: '18:00' },
    { day: 'friday', opens: '09:00', closes: '19:00' },
    { day: 'saturday', opens: '10:00', closes: '16:00' },
    { day: 'sunday', closed: true },
  ],
  socialLinks: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
  template: {
    id: 'beauty-salon',
    version: '0.1.0',
  },
  design: {
    variant: 'beauty-modern',
    palette: 'burgundy-pearl',
  },
  sections: [
    {
      id: 'beauty-header',
      type: 'header',
      enabled: true,
      order: 10,
      data: {},
    },
    {
      id: 'beauty-hero',
      type: 'hero',
      enabled: true,
      order: 20,
      data: {
        eyebrow: { fr: 'Démonstration fictive', ar: 'عرض افتراضي' },
        headline: {
          fr: 'Une esthétique de démonstration, douce et personnalisable.',
          ar: 'جمالية افتراضية ناعمة قابلة للتخصيص.',
        },
        intro: {
          fr: 'Ce profil fictif valide les services, les prix, l’équipe, la galerie et les demandes de rendez-vous.',
          ar: 'يختبر هذا الملف الافتراضي الخدمات والأسعار والفريق والمعرض وطلبات الموعد.',
        },
        primaryCta: { fr: 'Voir les soins', ar: 'عرض العناية' },
        secondaryCta: { fr: 'Demander un rendez-vous', ar: 'طلب موعد' },
        image: {
          id: 'beauty-hero',
          version: 'v1',
          src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1500&q=85',
          alt: {
            fr: 'Photographie de démonstration d’un institut de beauté',
            ar: 'صورة تجريبية لمركز تجميل',
          },
          width: 1500,
          height: 1000,
          isDemo: true,
        },
      },
    },
    {
      id: 'beauty-intro',
      type: 'intro',
      enabled: true,
      order: 30,
      data: {
        kicker: { fr: 'Notre approche', ar: 'مقاربتنا' },
        title: { fr: 'Une structure prête pour vos services.', ar: 'هيكل جاهز لخدماتكم.' },
        copy: {
          fr: 'Tout le contenu est fictif et sert uniquement à valider l’architecture multi-niche.',
          ar: 'كل المحتوى افتراضي ويستخدم فقط لاختبار البنية متعددة المجالات.',
        },
      },
    },
    {
      id: 'beauty-services',
      type: 'beauty-services',
      enabled: true,
      order: 40,
      data: {
        title: { fr: 'Nos soins', ar: 'خدماتنا' },
        intro: {
          fr: 'Catalogue de services fictifs, avec prix et durées de démonstration.',
          ar: 'فهرس خدمات افتراضي مع أسعار ومدد تجريبية.',
        },
        services: [
          {
            id: 'signature-care',
            name: { fr: 'Soin signature', ar: 'عناية مميزة' },
            description: {
              fr: 'Exemple de soin fictif à remplacer par une prestation réelle.',
              ar: 'مثال لعناية افتراضية تُستبدل بخدمة حقيقية.',
            },
            durationMinutes: 60,
            price: 350,
            currency: 'MAD',
          },
          {
            id: 'express-care',
            name: { fr: 'Soin express', ar: 'عناية سريعة' },
            description: {
              fr: 'Exemple de prestation courte pour valider l’affichage.',
              ar: 'مثال لخدمة قصيرة لاختبار العرض.',
            },
            durationMinutes: 30,
            price: 180,
            currency: 'MAD',
          },
          {
            id: 'beauty-ritual',
            name: { fr: 'Rituel beauté', ar: 'طقوس الجمال' },
            description: {
              fr: 'Exemple de rituel fictif avec plusieurs étapes.',
              ar: 'مثال لطقوس افتراضية متعددة المراحل.',
            },
            durationMinutes: 90,
            price: 520,
            currency: 'MAD',
          },
        ],
      },
    },
    {
      id: 'beauty-team',
      type: 'beauty-team',
      enabled: true,
      order: 50,
      data: {
        title: { fr: 'Notre équipe', ar: 'فريقنا' },
        intro: {
          fr: 'Profils fictifs pour valider les cartes de l’équipe.',
          ar: 'ملفات افتراضية لاختبار بطاقات الفريق.',
        },
        members: [
          {
            id: 'beauty-team-demo',
            name: { fr: 'Équipe de démonstration', ar: 'فريق تجريبي' },
            title: { fr: 'Profil fictif', ar: 'ملف افتراضي' },
            bio: {
              fr: 'Aucune qualification réelle n’est revendiquée.',
              ar: 'لا يتم ادعاء أي مؤهل حقيقي.',
            },
          },
        ],
      },
    },
    {
      id: 'beauty-gallery',
      type: 'gallery',
      enabled: true,
      order: 60,
      data: {
        title: { fr: 'Galerie', ar: 'المعرض' },
        intro: {
          fr: 'Images de démonstration à remplacer par les visuels approuvés.',
          ar: 'صور تجريبية تُستبدل بالصور المعتمدة.',
        },
        images: [
          {
            id: 'beauty-gallery-1',
            version: 'v1',
            src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85',
            alt: { fr: 'Soin de démonstration', ar: 'عناية تجريبية' },
            width: 1000,
            height: 700,
            isDemo: true,
          },
          {
            id: 'beauty-gallery-2',
            version: 'v1',
            src: 'https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1000&q=85',
            alt: { fr: 'Ambiance de démonstration', ar: 'أجواء تجريبية' },
            width: 1000,
            height: 700,
            isDemo: true,
          },
        ],
      },
    },
    {
      id: 'beauty-hours',
      type: 'opening-hours',
      enabled: true,
      order: 70,
      data: {
        title: { fr: 'Horaires', ar: 'ساعات العمل' },
        unknownText: {
          fr: 'Horaires fictifs de démonstration.',
          ar: 'ساعات افتراضية للعرض.',
        },
      },
    },
    {
      id: 'beauty-location',
      type: 'location',
      enabled: true,
      order: 80,
      data: {
        title: { fr: 'Nous trouver', ar: 'موقعنا' },
        directionsLabel: { fr: 'Voir l’itinéraire', ar: 'عرض الاتجاهات' },
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Rabat%2C+Morocco',
      },
    },
    {
      id: 'beauty-promotion',
      type: 'promotion',
      enabled: true,
      order: 85,
      data: {
        title: { fr: 'Offre de démonstration', ar: 'عرض تجريبي' },
        copy: {
          fr: 'Exemple de promotion fictive. Aucun tarif réel n’est proposé.',
          ar: 'مثال لعروض افتراضية. لا يتم تقديم أي سعر حقيقي.',
        },
        buttonLabel: { fr: 'Découvrir', ar: 'اكتشفوا' },
      },
    },
    {
      id: 'beauty-appointment',
      type: 'beauty-appointment',
      enabled: true,
      order: 90,
      data: {
        title: { fr: 'Demander un rendez-vous', ar: 'طلب موعد' },
        intro: {
          fr: 'Cette demande est fictive. Aucun rendez-vous réel n’est créé.',
          ar: 'هذا الطلب افتراضي. لا يتم إنشاء موعد حقيقي.',
        },
        buttonLabel: { fr: 'Demander sur WhatsApp', ar: 'اطلبوا عبر واتساب' },
        whatsappMessage: {
          fr: 'Bonjour, je souhaite demander un rendez-vous (démonstration).',
          ar: 'مرحباً، أود طلب موعد (عرض تجريبي).',
        },
      },
    },
    {
      id: 'beauty-contact',
      type: 'contact',
      enabled: true,
      order: 100,
      data: {
        title: { fr: 'Contact', ar: 'التواصل' },
        intro: {
          fr: 'Coordonnées fictives pour la démonstration.',
          ar: 'بيانات افتراضية للعرض.',
        },
        whatsappMessage: {
          fr: 'Bonjour, je souhaite obtenir des informations (démonstration).',
          ar: 'مرحباً، أود الحصول على معلومات (عرض تجريبي).',
        },
        callLabel: { fr: 'Appeler', ar: 'اتصلوا' },
        whatsappLabel: { fr: 'Écrire sur WhatsApp', ar: 'راسلوا عبر واتساب' },
      },
    },
    {
      id: 'beauty-social',
      type: 'social-links',
      enabled: true,
      order: 110,
      data: {
        title: { fr: 'Suivez-nous', ar: 'تابعونا' },
      },
    },
    {
      id: 'beauty-footer',
      type: 'footer',
      enabled: true,
      order: 120,
      data: {},
    },
  ],
  seo: {
    fr: {
      title: 'Maison Azur Beauté (démo fictive) — Template beauté',
      description: 'Profil fictif de démonstration pour valider le template beauté.',
    },
    ar: {
      title: 'دار أزور للتجميل (عرض افتراضي) — قالب الجمال',
      description: 'ملف افتراضي لاختبار قالب الجمال.',
    },
  },
};
