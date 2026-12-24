import type { BusinessProfile } from '~/data/businesses/types';

/**
 * Centre Dentaire Oum Rabii — concept profile for agency demonstration.
 * The clinic name is supplied by the brief. All other facts, contacts,
 * credentials, hours and images are deliberately labelled as demo data
 * until the business verifies them.
 */
export const centreDentaireOumRabii: BusinessProfile = {
  slug: 'centre-dentaire-oum-rabii',
  category: 'dental-clinic',
  status: 'concept',
  isDemo: true,
  languages: ['fr', 'ar'],
  businessName: {
    fr: 'Centre Dentaire Oum Rabii',
    ar: 'مركز أم ربيع لطب الأسنان',
  },
  shortName: { fr: 'Oum Rabii', ar: 'أم ربيع' },
  logo: {
    initials: 'OR',
    alt: {
      fr: 'Logo de démonstration du Centre Dentaire Oum Rabii',
      ar: 'شعار تجريبي لمركز أم ربيع لطب الأسنان',
    },
  },
  tagline: {
    fr: 'Concept de site dentaire · Démonstration',
    ar: 'فكرة موقع لطب الأسنان · عرض تجريبي',
  },
  contact: {
    phone: '+212 6 00 00 01 01',
    whatsapp: '+212 6 00 00 01 01',
    countryCode: '212',
  },
  location: {
    address: {
      fr: 'Adresse de démonstration — à confirmer',
      ar: 'عنوان تجريبي — يُؤكد',
    },
    city: {
      fr: 'Ville à confirmer',
      ar: 'المدينة تُؤكد',
    },
  },
  openingHours: [],
  theme: {
    variant: 'family-dental-care',
    palette: 'sage-champagne',
  },
  seo: {
    fr: {
      title: 'Centre Dentaire Oum Rabii — Concept de démonstration',
      description:
        'Concept de site dentaire pour le Centre Dentaire Oum Rabii. Contenu, coordonnées et visuels de démonstration à confirmer avec le cabinet.',
      ogImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&h=630&q=85',
    },
    ar: {
      title: 'مركز أم ربيع لطب الأسنان — مفهوم تجريبي',
      description: 'مفهوم موقع تجريبي لمركز أم ربيع لطب الأسنان. المحتوى وبيانات الاتصال والصور تُؤكد مع المركز.',
      ogImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&h=630&q=85',
    },
  },
  dental: {
    hero: {
      fr: {
        eyebrow: 'Concept de démonstration',
        headline: 'Une nouvelle expérience de soins dentaires.',
        intro:
          'Cette page présente une direction visuelle pour le Centre Dentaire Oum Rabii. Tous les contenus et coordonnées sont provisoires.',
        primaryCta: 'Prendre rendez-vous',
        secondaryCta: 'Découvrir les soins',
        trustNote: 'Contenu de démonstration — informations à confirmer.',
      },
      ar: {
        eyebrow: 'مفهوم تجريبي',
        headline: 'تجربة جديدة للعناية بالأسنان.',
        intro: 'تعرض هذه الصفحة اتجاهاً بصرياً لمركز أم ربيع لطب الأسنان. كل المحتوى وبيانات الاتصال مؤقتة.',
        primaryCta: 'احجز موعداً',
        secondaryCta: 'اكتشف العلاجات',
        trustNote: 'محتوى تجريبي — المعلومات تُؤكد.',
      },
    },
    heroImage: {
      src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1500&q=85',
      alt: {
        fr: 'Photographie de démonstration d’un cabinet dentaire',
        ar: 'صورة تجريبية لعيادة أسنان',
      },
      width: 1500,
      height: 1100,
      isDemo: true,
    },
    trustIndicators: [
      {
        id: 'oum-listening',
        title: { fr: 'Écoute', ar: 'الإصغاء' },
        description: {
          fr: 'Exemple de valeur de démonstration à confirmer avec le cabinet.',
          ar: 'مثال لقيمة تجريبية تُؤكد مع المركز.',
        },
      },
      {
        id: 'oum-care',
        title: { fr: 'Attention au patient', ar: 'اهتمام بالمريض' },
        description: {
          fr: 'Exemple de proposition de démonstration à confirmer.',
          ar: 'مثال لعرض تجريبي يُؤكد.',
        },
      },
      {
        id: 'oum-prevention',
        title: { fr: 'Prévention', ar: 'الوقاية' },
        description: {
          fr: 'Exemple de soin de démonstration à confirmer.',
          ar: 'مثال لعناية تجريبية تُؤكد.',
        },
      },
    ],
    about: {
      copy: {
        fr: {
          kicker: 'Le concept',
          title: 'Un espace pensé pour la confiance',
          short: 'Direction éditoriale de démonstration pour le futur site du cabinet.',
          long: 'Les informations présentées ici sont provisoires. Elles doivent être remplacées par les textes, services et coordonnées validés par le Centre Dentaire Oum Rabii.',
        },
        ar: {
          kicker: 'المفهوم',
          title: 'فضاء مصمم لبناء الثقة',
          short: 'اتجاه تحريري تجريبي للموقع المستقبلي للمركز.',
          long: 'المعلومات المعروضة مؤقتة. يجب استبدالها بالنصوص والخدمات وبيانات الاتصال المعتمدة من مركز أم ربيع لطب الأسنان.',
        },
      },
      image: {
        src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1300&q=85',
        alt: {
          fr: 'Photographie de démonstration d’un cabinet lumineux',
          ar: 'صورة تجريبية لعيادة مشرقة',
        },
        width: 1300,
        height: 950,
        isDemo: true,
      },
    },
    treatmentsIntro: {
      fr: {
        kicker: 'Catalogue de démonstration',
        title: 'Soins présentés',
        intro: 'Sélection provisoire. Chaque soin doit être confirmé avec le cabinet.',
      },
      ar: {
        kicker: 'فهرس تجريبي',
        title: 'العلاجات المعروضة',
        intro: 'اختيار مؤقت. يجب تأكيد كل علاج مع المركز.',
      },
    },
    treatments: [
      {
        id: 'oum-consultation',
        order: 1,
        featured: true,
        name: { fr: 'Consultation de démonstration', ar: 'استشارة تجريبية' },
        description: {
          fr: 'Exemple de service à remplacer par une prestation réelle validée.',
          ar: 'مثال لخدمة يجب استبداله بخدمة حقيقية معتمدة.',
        },
      },
      {
        id: 'oum-prevention',
        order: 2,
        name: { fr: 'Prévention de démonstration', ar: 'وقاية تجريبية' },
        description: {
          fr: 'Exemple de service préventif à confirmer.',
          ar: 'مثال لخدمة وقائية تُؤكد.',
        },
      },
      {
        id: 'oum-esthetique',
        order: 3,
        name: { fr: 'Esthétique de démonstration', ar: 'تجميل تجريبي' },
        description: {
          fr: 'Exemple de service esthétique à confirmer.',
          ar: 'مثال لخدمة تجميلية تُؤكد.',
        },
      },
    ],
    teamIntro: {
      fr: {
        kicker: 'Équipe de démonstration',
        title: 'Profil provisoire',
        intro: 'Aucune qualification ou expérience réelle n’est revendiquée.',
      },
      ar: {
        kicker: 'فريق تجريبي',
        title: 'ملف مؤقت',
        intro: 'لا يتم ادعاء أي مؤهل أو خبرة حقيقية.',
      },
    },
    team: [
      {
        id: 'oum-team-demo',
        order: 1,
        name: { fr: 'Équipe — profil à confirmer', ar: 'الفريق — ملف يُؤكد' },
        title: { fr: 'Profil de démonstration', ar: 'ملف تجريبي' },
        bio: {
          fr: 'Texte provisoire. Remplacer par le nom, le titre et le parcours vérifiés de l’équipe.',
          ar: 'نص مؤقت. يُستبدل بالاسم واللقب والمسار المؤكد للفريق.',
        },
        photo: {
          src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85',
          alt: {
            fr: 'Photographie de démonstration d’un espace de soin',
            ar: 'صورة تجريبية لمساحة علاج',
          },
          width: 1000,
          height: 1200,
          isDemo: true,
        },
      },
    ],
    galleryIntro: {
      fr: {
        kicker: 'Galerie de démonstration',
        title: 'Ambiance visuelle',
        intro: 'Images provisoires à remplacer par les photographies approuvées.',
      },
      ar: {
        kicker: 'معرض تجريبي',
        title: 'أجواء بصرية',
        intro: 'صور مؤقتة تُستبدل بالصور المعتمدة.',
      },
    },
    gallery: [
      {
        id: 'oum-gallery-1',
        category: 'environment',
        src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1300&q=85',
        alt: {
          fr: 'Cabinet dentaire — photographie de démonstration',
          ar: 'عيادة أسنان — صورة تجريبية',
        },
        caption: { fr: 'Ambiance de démonstration', ar: 'أجواء تجريبية' },
        width: 1300,
        height: 950,
        isDemo: true,
      },
      {
        id: 'oum-gallery-2',
        category: 'treatment-room',
        src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85',
        alt: {
          fr: 'Soins dentaires — photographie de démonstration',
          ar: 'عناية بالأسنان — صورة تجريبية',
        },
        caption: { fr: 'Soins de démonstration', ar: 'عناية تجريبية' },
        width: 900,
        height: 700,
        isDemo: true,
      },
      {
        id: 'oum-gallery-3',
        category: 'equipment',
        src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85',
        alt: {
          fr: 'Équipement dentaire — photographie de démonstration',
          ar: 'تجهيزات الأسنان — صورة تجريبية',
        },
        caption: { fr: 'Équipement de démonstration', ar: 'تجهيزات تجريبية' },
        width: 900,
        height: 700,
        isDemo: true,
      },
    ],
    whyChooseUs: {
      copy: {
        fr: { kicker: 'Approche provisoire', title: 'Pourquoi ce concept' },
        ar: { kicker: 'مقاربة مؤقتة', title: 'لماذا هذا المفهوم' },
      },
      items: [
        {
          id: 'oum-concept',
          title: { fr: 'Une base réutilisable', ar: 'قاعدة قابلة لإعادة الاستخدام' },
          description: {
            fr: 'Le même template sert à plusieurs cabinets sans logique client spécifique.',
            ar: 'نفس القالب يخدم عدة مراكز دون منطق خاص بكل عميل.',
          },
        },
        {
          id: 'oum-language',
          title: { fr: 'Français et arabe', ar: 'فرنسية وعربية' },
          description: {
            fr: 'Une expérience indépendante dans les deux langues avec RTL.',
            ar: 'تجربة مستقلة باللغتين مع اتجاه من اليمين إلى اليسار.',
          },
        },
        {
          id: 'oum-palette',
          title: { fr: 'Palette indépendante', ar: 'لوحة ألوان مستقلة' },
          description: {
            fr: 'La couleur est choisie séparément de la structure visuelle.',
            ar: 'يُختار اللون بشكل مستقل عن البنية البصرية.',
          },
        },
      ],
    },
    appointment: {
      copy: {
        fr: {
          kicker: 'Démonstration',
          title: 'Préparer une demande',
          intro:
            'Ce formulaire de démonstration prépare une demande WhatsApp. La configuration doit être validée avant publication.',
        },
        ar: {
          kicker: 'عرض تجريبي',
          title: 'تحضير طلب',
          intro: 'هذه الاستمارة التجريبية تحضر طلباً عبر واتساب. يجب اعتماد الإعدادات قبل النشر.',
        },
      },
      whatsappMessage: {
        fr: 'Bonjour, je souhaite demander un rendez-vous au Centre Dentaire Oum Rabii (démonstration).',
        ar: 'مرحباً، أود طلب موعد في مركز أم ربيع لطب الأسنان (عرض تجريبي).',
      },
    },
  },
};
