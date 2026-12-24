import type { WebsiteConfig } from '~/data/businesses/factory-types';

export const restaurantAtlasDemo: WebsiteConfig = {
  slug: 'restaurant-atlas-demo',
  category: 'restaurant-cafe',
  status: 'demo',
  isDemo: true,
  languages: ['fr', 'ar'],
  businessName: {
    fr: 'Atlas Restaurant (démo fictive)',
    ar: 'مطعم أطلس (عرض افتراضي)',
  },
  shortName: { fr: 'Atlas Restaurant', ar: 'مطعم أطلس' },
  tagline: {
    fr: 'Maison marocaine · Casablanca',
    ar: 'بيت مغربي · الدار البيضاء',
  },
  contact: {
    phone: '+212 6 00 00 00 00',
    whatsapp: '+212 6 00 00 00 00',
    email: 'contact@example.ma',
    countryCode: '212',
  },
  location: {
    address: {
      fr: '12, rue Exemple — adresse fictive',
      ar: '12، شارع المثال — عنوان افتراضي',
    },
    city: { fr: 'Casablanca', ar: 'الدار البيضاء' },
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Casablanca%2C+Morocco',
  },
  openingHours: [
    { day: 'monday', opens: '08:00', closes: '22:00' },
    { day: 'tuesday', opens: '08:00', closes: '22:00' },
    { day: 'wednesday', opens: '08:00', closes: '22:00' },
    { day: 'thursday', opens: '08:00', closes: '22:00' },
    { day: 'friday', opens: '08:00', closes: '23:00' },
    { day: 'saturday', opens: '09:00', closes: '23:00' },
    { day: 'sunday', closed: true },
  ],
  socialLinks: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
  template: {
    id: 'restaurant-cafe',
    version: '0.1.0',
  },
  design: {
    variant: 'restaurant-editorial',
    palette: 'atlas-ochre',
    radius: '8px',
    buttonStyle: 'soft',
    sectionSpacing: 'spacious',
    imageTreatment: 'warm',
  },
  pages: {
    home: {
      enabled: true,
      seo: {
        fr: {
          title: 'Atlas Restaurant (démo fictive) — Cuisine marocaine à Casablanca',
          description: 'Profil fictif de démonstration pour une maison marocaine à Casablanca.',
        },
        ar: {
          title: 'مطعم أطلس (عرض افتراضي) — مطبخ مغربي في الدار البيضاء',
          description: 'ملف افتراضي لبيت مغربي في الدار البيضاء.',
        },
      },
    },
    menu: {
      enabled: true,
      seo: {
        fr: {
          title: 'Menu Atlas — Cuisine marocaine à Casablanca',
          description: 'Découvrez les petits-déjeuners, déjeuners, dîners et boissons proposés par Atlas.',
        },
        ar: {
          title: 'قائمة أطلس — مطبخ مغربي في الدار البيضاء',
          description: 'اكتشفوا فطور وغداء وعشاء ومشروبات مطعم أطلس.',
        },
      },
    },
    story: {
      enabled: true,
      seo: {
        fr: {
          title: 'Notre histoire — Atlas Restaurant',
          description: 'Découvrez la philosophie de maison, la cuisine marocaine et l’art de recevoir d’Atlas.',
        },
        ar: {
          title: 'قصتنا — مطعم أطلس',
          description: 'اكتشفوا فلسفة البيت والمطبخ المغربي وفن الضيافة في أطلس.',
        },
      },
    },
    gallery: {
      enabled: true,
      seo: {
        fr: {
          title: 'Galerie Atlas — Cuisine, intérieur et terrasse',
          description: 'Explorez une sélection éditoriale de visuels fictifs pour présenter l’atmosphère Atlas.',
        },
        ar: {
          title: 'معرض أطلس — المطبخ والداخلية والشرفة',
          description: 'استكشفوا مجموعة تحريرية من الصور الافتراضية التي تقدم أجواء أطلس.',
        },
      },
    },
    contact: {
      enabled: true,
      seo: {
        fr: {
          title: 'Contact & réservations — Atlas Restaurant',
          description:
            'Contactez Atlas par téléphone ou WhatsApp, consultez les horaires et retrouvez-nous à Casablanca.',
        },
        ar: {
          title: 'التواصل والحجز — مطعم أطلس',
          description: 'تواصلوا مع أطلس عبر الهاتف أو واتساب، واطلعوا على الساعات وموقعنا في الدار البيضاء.',
        },
      },
    },
  },
  sections: [
    {
      id: 'restaurant-header',
      type: 'header',
      enabled: true,
      order: 0,
      data: {},
    },
    {
      id: 'restaurant-hero',
      type: 'hero',
      enabled: true,
      order: 10,
      data: {
        eyebrow: {
          fr: 'Maison marocaine · Casablanca',
          ar: 'بيت مغربي · الدار البيضاء',
        },
        headline: {
          fr: 'La cuisine marocaine, dans toute sa lumière.',
          ar: 'المطبخ المغربي في كامل نوره.',
        },
        intro: {
          fr: 'Atlas imagine une table généreuse où les saveurs du Maroc, les produits de l’Atlantique et l’art de recevoir donnent le rythme.',
          ar: 'يتخيل أطلس مائدة كريمة تجمع نكهات المغرب ومنتجات الأطلسي وفن الضيافة.',
        },
        primaryCta: { fr: 'Réserver une table', ar: 'احجزوا طاولة' },
        secondaryCta: { fr: 'Découvrir la carte', ar: 'اكتشفوا القائمة' },
        primaryAction: 'reservation',
        secondaryAction: 'menu',
        image: {
          id: 'restaurant-hero',
          version: 'v1',
          src: '/images/atlas/hero.webp',
          alt: {
            fr: 'Table marocaine illustrative dressée pour un dîner de démonstration',
            ar: 'مائدة مغربية توضيحية معدّة لعشاء تجريبي',
          },
          width: 1600,
          height: 1200,
          isDemo: true,
        },
      },
    },
    {
      id: 'restaurant-menu',
      type: 'menu',
      enabled: true,
      order: 50,
      data: {
        title: { fr: 'Le menu Atlas', ar: 'قائمة أطلس' },
        intro: {
          fr: 'Une cuisine actuelle, guidée par la saison et le plaisir de partager.',
          ar: 'مطبخ معاصر يقوده الموسم ومتعة المشاركة.',
        },
        categories: [
          {
            id: 'breakfast',
            name: { fr: 'Petit-déjeuner', ar: 'الفطور' },
            description: { fr: 'Un matin généreux.', ar: 'صباح كريم.' },
          },
          {
            id: 'lunch',
            name: { fr: 'Déjeuner', ar: 'الغداء' },
            description: { fr: 'La saison dans l’assiette.', ar: 'الموسم في الطبق.' },
          },
          {
            id: 'dinner',
            name: { fr: 'Dîner', ar: 'العشاء' },
            description: { fr: 'Des plats faits pour durer.', ar: 'أطباق تدعو للبقاء.' },
          },
          {
            id: 'drinks',
            name: { fr: 'Boissons', ar: 'المشروبات' },
            description: { fr: 'Fraîcheur et infusions.', ar: 'انتعاش ومشروبات ساخنة.' },
          },
        ],
        items: [
          {
            id: 'atlas-breakfast',
            categoryId: 'breakfast',
            name: { fr: 'Petit-déjeuner marocain', ar: 'فطور مغربي' },
            description: {
              fr: 'Msemen, baghrir, amlou, jus frais et thé à la menthe.',
              ar: 'مسمن وبغرير وأملو وعصير طازج وشاي بالنعناع.',
            },
            price: 90,
            currency: 'MAD',
            popular: true,
            dietary: { fr: ['Végétarien'], ar: ['نباتي'] },
            allergens: { fr: ['Gluten', 'lactose'], ar: ['الغلوتين', 'اللاكتوز'] },
          },
          {
            id: 'seasonal-lunch',
            categoryId: 'lunch',
            name: { fr: 'Tajine Atlas', ar: 'طاجين أطلس' },
            description: {
              fr: 'Poulet, citron confit, olives et coriandre.',
              ar: 'دجاج وليمون مخلل وزيتون وكزبرة.',
            },
            price: 145,
            currency: 'MAD',
            dietary: { fr: ['Sans porc'], ar: ['خالي من لحم الخنزير'] },
            allergens: { fr: ['Gluten'], ar: ['الغلوتين'] },
          },
          {
            id: 'atlas-citrus',
            categoryId: 'breakfast',
            name: { fr: 'Yaourt, agrumes & granola', ar: 'لبن، حمضيات وغرانولا' },
            description: {
              fr: 'Crème fraîche, agrumes confits et granola aux amandes.',
              ar: 'كريمة طازجة وحمضيات مكرملة وغرانولا باللوز.',
            },
            price: 75,
            currency: 'MAD',
            dietary: { fr: ['Végétarien'], ar: ['نباتي'] },
            allergens: { fr: ['Lactose', 'fruits à coque'], ar: ['اللاكتوز', 'المكسرات'] },
          },
          {
            id: 'atlas-salad',
            categoryId: 'lunch',
            name: { fr: 'Salade d’oranges & olives', ar: 'سلطة البرتقال والزيتون' },
            description: {
              fr: 'Oranges, olives noires, fenouil, cannelle et huile d’olive.',
              ar: 'برتقال وزيتون أسود وشمر وقرفة وزيت الزيتون.',
            },
            price: 105,
            currency: 'MAD',
            dietary: { fr: ['Végétalien'], ar: ['نباتي صرف'] },
          },
          {
            id: 'atlas-fish',
            categoryId: 'dinner',
            name: { fr: 'Poisson chermoula', ar: 'سمك شيرمولة' },
            description: {
              fr: 'Poisson de l’Atlantique, chermoula, légumes rôtis et citron.',
              ar: 'سمك الأطلسي وشيرمولة وخضار محمرة وليمون.',
            },
            price: 185,
            currency: 'MAD',
            popular: true,
            allergens: { fr: ['Poisson'], ar: ['السمك'] },
          },
          {
            id: 'atlas-tagine',
            categoryId: 'dinner',
            name: { fr: 'Tajine végétal aux fruits secs', ar: 'طاجين نباتي بالفواكه الجافة' },
            description: {
              fr: 'Légumes rôtis, épices douces, fruits secs et coriandre.',
              ar: 'خضار مشوية وتوابل خفيفة وفواكه جافة وكزبرة.',
            },
            price: 160,
            currency: 'MAD',
            dietary: { fr: ['Végétalien'], ar: ['نباتي صرف'] },
          },
          {
            id: 'atlas-rose',
            categoryId: 'drinks',
            name: { fr: 'Infusion rose & verveine', ar: 'منقوع ورد ونعناع' },
            description: {
              fr: 'Infusion chaude, fleur d’oranger et pointe de citron.',
              ar: 'منقوع ساخن وماء زهر ولمسة ليمون.',
            },
            price: 45,
            currency: 'MAD',
          },
          {
            id: 'atlas-citron',
            categoryId: 'drinks',
            name: { fr: 'Citronnade maison', ar: 'ليمونادة منزلية' },
            description: {
              fr: 'Citron frais, menthe et sirop léger.',
              ar: 'ليمون طازج ونعناع وشراب خفيف.',
            },
            price: 40,
            currency: 'MAD',
          },
          {
            id: 'mint-tea',
            categoryId: 'drinks',
            name: { fr: 'Thé à la menthe', ar: 'شاي بالنعناع' },
            description: {
              fr: 'Exemple de boisson fictive.',
              ar: 'مثال لمشروب افتراضي.',
            },
            price: 35,
            currency: 'MAD',
          },
        ],
      },
    },
    {
      id: 'restaurant-intro',
      type: 'intro',
      enabled: true,
      order: 20,
      data: {
        kicker: { fr: 'Notre philosophie', ar: 'فلسفتنا' },
        title: {
          fr: 'Une maison où Casablanca prend son temps.',
          ar: 'بيت حيث تأخذ الدار البيضاء وقتها.',
        },
        copy: {
          fr: 'Atlas réunit produits de saison, savoir-faire marocain et accueil chaleureux. Ici, les plats sont pensés pour être partagés, les matières restent vraies et chaque visite devient une parenthèse.',
          ar: 'يجمع أطلس المنتجات الموسمية والحرف المغربية والاستقبال الدافئ. هنا تُصمم الأطباق للمشاركة، وتبقى المكونات أصيلة، وتصبح كل زيارة لحظة مميزة.',
        },
        image: {
          id: 'restaurant-about',
          version: 'v1',
          src: '/images/atlas/story.webp',
          alt: {
            fr: 'Équipe cuisinant ensemble dans un atelier marocain — visuel illustratif',
            ar: 'فريق يطبخ معاً في ورشة مغربية — صورة توضيحية',
          },
          width: 1200,
          height: 1500,
          isDemo: true,
        },
      },
    },
    {
      id: 'restaurant-experiences',
      type: 'experiences',
      enabled: true,
      order: 30,
      data: {
        kicker: { fr: 'Plus qu’un repas', ar: 'أكثر من وجبة' },
        title: {
          fr: 'Du petit-déjeuner aux longues soirées.',
          ar: 'من الفطور إلى الأمسيات الطويلة.',
        },
        intro: {
          fr: 'Une expérience configurable qui s’adapte aux usages de chaque restaurant.',
          ar: 'تجربة قابلة للتخصيص تتكيف مع طبيعة كل مطعم.',
        },
        experiences: [
          {
            id: 'atlas-lunch',
            title: { fr: 'Petit-déjeuner & goûter', ar: 'الفطور والگاء' },
            description: {
              fr: 'Pâtisseries, jus frais, thé à la menthe et une table paisible pour commencer la journée.',
              ar: 'حلويات وعصائر طازجة وشاي بالنعناع ومائدة هادئة لبداية اليوم.',
            },
            image: {
              id: 'atlas-lunch',
              version: 'v1',
              src: '/images/atlas/breakfast.webp',
              alt: { fr: 'Thé à la menthe marocain — visuel illustratif', ar: 'شاي بالنعناع المغربي — صورة توضيحية' },
              width: 900,
              height: 1100,
              isDemo: true,
            },
          },
          {
            id: 'atlas-evening',
            title: { fr: 'Déjeuner marocain', ar: 'غداء مغربي' },
            description: {
              fr: 'Des tajines, couscous et produits de l’Atlantique servis dans une ambiance conviviale.',
              ar: 'طواجن وكسكس ومنتجات الأطلسي تُقدم في أجواء ودية.',
            },
            image: {
              id: 'atlas-evening',
              version: 'v1',
              src: '/images/atlas/tagine.webp',
              alt: { fr: 'Tajine marocain — visuel illustratif', ar: 'طاجين مغربي — صورة توضيحية' },
              width: 900,
              height: 1100,
              isDemo: true,
            },
          },
          {
            id: 'atlas-occasion',
            title: { fr: 'Dîner & grandes occasions', ar: 'العشاء والمناسبات' },
            description: {
              fr: 'Une lumière chaleureuse, un service attentif et des menus adaptés aux célébrations.',
              ar: 'إضاءة دافئة وخدمة مدروسة وقوائم مناسبة للاحتفالات.',
            },
            image: {
              id: 'atlas-occasion',
              version: 'v1',
              src: '/images/atlas/essaouira.webp',
              alt: {
                fr: 'Salle de restaurant marocain avec mobilier traditionnel — visuel illustratif',
                ar: 'قاعة مطعم مغربي بأثاث تقليدي — صورة توضيحية',
              },
              width: 900,
              height: 1100,
              isDemo: true,
            },
          },
        ],
      },
    },
    {
      id: 'restaurant-signatures',
      type: 'signature-dishes',
      enabled: true,
      order: 40,
      data: {
        kicker: { fr: 'Les signatures', ar: 'الأطباق المميزة' },
        title: {
          fr: 'Des assiettes faites pour donner envie.',
          ar: 'أطباق مصممة لتوقظ الشهوة.',
        },
        intro: {
          fr: 'Une sélection fictive de plats pour montrer une présentation éditoriale, lisible et appétissante.',
          ar: 'مجموعة افتراضية من الأطباق توضح عرضاً تحريرياً واضحاً وشهيّاً.',
        },
        menuCta: { fr: 'Voir toute la carte', ar: 'عرض القائمة كاملة' },
        dishes: [
          {
            id: 'atlas-signature-fish',
            name: { fr: 'Pastilla de poisson', ar: 'بسطيلة السمك' },
            description: {
              fr: 'Feuilleté croustillant, poisson de l’Atlantique, fenouil et agrumes.',
              ar: 'عجينة مقرمشة وسمك الأطلسي والشمر والحمضيات.',
            },
            category: { fr: 'Plat signature', ar: 'طبق مميز' },
            price: 185,
            currency: 'MAD',
            popular: true,
            image: {
              id: 'atlas-signature-fish',
              version: 'v1',
              src: '/images/atlas/pastilla.webp',
              alt: { fr: 'Pastilla marocaine — visuel illustratif', ar: 'بسطيلة مغربية — صورة توضيحية' },
              width: 1200,
              height: 1500,
              isDemo: true,
            },
          },
          {
            id: 'atlas-signature-pasta',
            name: { fr: 'Tajine d’agneau aux pruneaux', ar: 'طاجين لحم الخروف بالبرقوق' },
            description: {
              fr: 'Agneau mijoté, pruneaux, amandes grillées et cannelle.',
              ar: 'لحم خروف مطهو وبرقوق ولوز محمص وقرفة.',
            },
            category: { fr: 'Cuisine de partage', ar: 'مطبخ للمشاركة' },
            price: 150,
            currency: 'MAD',
            image: {
              id: 'atlas-signature-pasta',
              version: 'v1',
              src: '/images/atlas/tagine.webp',
              alt: { fr: 'Tajine marocain — visuel illustratif', ar: 'طاجين مغربي — صورة توضيحية' },
              width: 900,
              height: 700,
              isDemo: true,
            },
          },
          {
            id: 'atlas-signature-dessert',
            name: { fr: 'Croustillant fleur d’oranger', ar: 'مقرمشات ماء الزهر' },
            description: {
              fr: 'Crème légère, agrumes confits et fleur d’oranger.',
              ar: 'كريمة خفيفة وحمضيات مكرملة وماء زهر.',
            },
            category: { fr: 'Douceur', ar: 'حلاوة' },
            price: 75,
            currency: 'MAD',
            image: {
              id: 'atlas-signature-dessert',
              version: 'v1',
              src: '/images/atlas/dessert.webp',
              alt: { fr: 'Douceurs marocaines — visuel illustratif', ar: 'حلويات مغربية — صورة توضيحية' },
              width: 1280,
              height: 1673,
              isDemo: true,
            },
          },
          {
            id: 'atlas-signature-grilled-fish',
            name: { fr: 'Poisson grillé chermoula', ar: 'سمك مشوي بالشيرمولة' },
            description: {
              fr: 'Poisson de l’Atlantique, légumes rôtis, citron et herbes.',
              ar: 'سمك الأطلسي وخضار مشوية وليمون وأعشاب.',
            },
            category: { fr: 'Saveurs de l’Atlantique', ar: 'نكهات الأطلسي' },
            price: 185,
            currency: 'MAD',
            image: {
              id: 'atlas-signature-grilled-fish',
              version: 'v1',
              src: '/images/atlas/fish.webp',
              alt: { fr: 'Poisson grillé marocain — visuel illustratif', ar: 'سمك مشوي مغربي — صورة توضيحية' },
              width: 1280,
              height: 1609,
              isDemo: true,
            },
          },
        ],
      },
    },
    {
      id: 'restaurant-gallery',
      type: 'gallery',
      enabled: true,
      order: 60,
      data: {
        title: { fr: 'L’atmosphère Atlas', ar: 'أجواء أطلس' },
        intro: {
          fr: 'Cuisine, lumière et convivialité — une sélection de visuels fictifs pour présenter la direction artistique.',
          ar: 'المطبخ والضوء والود — مجموعة صور افتراضية لتقديم الاتجاه الفني.',
        },
        images: [
          {
            id: 'restaurant-gallery-1',
            version: 'v1',
            src: '/images/atlas/riad.webp',
            alt: {
              fr: 'Architecture intérieure marocaine — visuel illustratif',
              ar: 'عمارة داخلية مغربية — صورة توضيحية',
            },
            width: 1280,
            height: 443,
            isDemo: true,
            galleryCategory: {
              id: 'interior',
              label: { fr: 'Intérieur', ar: 'الداخلية' },
            },
          },
          {
            id: 'restaurant-gallery-2',
            version: 'v1',
            src: '/images/atlas/entrance.webp',
            alt: { fr: 'Entrée de restaurant marocain — visuel illustratif', ar: 'مدخل مطعم مغربي — صورة توضيحية' },
            width: 1280,
            height: 1920,
            isDemo: true,
            galleryCategory: {
              id: 'exterior',
              label: { fr: 'Extérieur', ar: 'الخارجية' },
            },
          },
          {
            id: 'restaurant-gallery-3',
            version: 'v1',
            src: '/images/atlas/terrace.webp',
            alt: { fr: 'Terrasse de restaurant marocain — visuel illustratif', ar: 'شرفة مطعم مغربي — صورة توضيحية' },
            width: 1280,
            height: 1920,
            isDemo: true,
            galleryCategory: {
              id: 'terrace',
              label: { fr: 'Terrasse', ar: 'الشرفة' },
            },
          },
          {
            id: 'restaurant-gallery-4',
            version: 'v1',
            src: '/images/atlas/tea.webp',
            alt: {
              fr: 'Thé à la menthe avec douceurs — visuel illustratif',
              ar: 'شاي بالنعناع مع حلويات — صورة توضيحية',
            },
            width: 1280,
            height: 964,
            isDemo: true,
            galleryCategory: {
              id: 'experiences',
              label: { fr: 'Expériences', ar: 'التجارب' },
            },
          },
          {
            id: 'restaurant-gallery-5',
            version: 'v1',
            src: '/images/atlas/couscous.webp',
            alt: { fr: 'Couscous marocain — visuel illustratif', ar: 'كسكس مغربي — صورة توضيحية' },
            width: 1280,
            height: 1412,
            isDemo: true,
            galleryCategory: {
              id: 'food',
              label: { fr: 'Cuisine', ar: 'المطبخ' },
            },
          },
        ],
      },
    },
    {
      id: 'restaurant-testimonials',
      type: 'testimonials',
      enabled: true,
      order: 70,
      data: {
        kicker: { fr: 'Les voix de la maison', ar: 'أصوات البيت' },
        title: {
          fr: 'Ce que pourraient dire les invités.',
          ar: 'ما قد يقوله الضيوف.',
        },
        intro: {
          fr: 'Ces avis sont entièrement fictifs et servent uniquement à présenter le module.',
          ar: 'هذه الآراء افتراضية بالكامل وتستخدم فقط لعرض الوحدة.',
        },
        disclaimer: {
          fr: 'Avis de démonstration — aucune note réelle n’est publiée.',
          ar: 'آراء تجريبية — لا توجد تقييمات حقيقية منشورة.',
        },
        testimonials: [
          {
            id: 'atlas-demo-quote-1',
            quote: {
              fr: 'Une table qui semble connaître le rythme exact de la ville.',
              ar: 'مائدة تبدو أنها تعرف الإيقاع الدقيق للمدينة.',
            },
            author: { fr: 'Inès, invitée fictive', ar: 'إيناس، ضيفة افتراضية' },
            source: { fr: 'Avis de démonstration', ar: 'رأي تجريبي' },
            rating: 5,
          },
          {
            id: 'atlas-demo-quote-2',
            quote: {
              fr: 'La cuisine est généreuse, précise et délicieusement sans prétention.',
              ar: 'المطبخ كريم ودقيق ولذيذ من دون تكلف.',
            },
            author: { fr: 'Youssef, invité fictif', ar: 'يوسف، ضيف افتراضي' },
            source: { fr: 'Avis de démonstration', ar: 'رأي تجريبي' },
            rating: 5,
          },
          {
            id: 'atlas-demo-quote-3',
            quote: {
              fr: 'On arrive pour dîner, on reste pour la lumière.',
              ar: 'نأتي للعشاء ونبقى من أجل الضوء.',
            },
            author: { fr: 'Sara, invitée fictive', ar: 'سارة، ضيفة افتراضية' },
            source: { fr: 'Avis de démonstration', ar: 'رأي تجريبي' },
            rating: 5,
          },
        ],
      },
    },
    {
      id: 'restaurant-hours',
      type: 'opening-hours',
      enabled: true,
      order: 80,
      data: {
        title: { fr: 'Nous vous attendons', ar: 'نترقبكم' },
        unknownText: {
          fr: 'Horaires de démonstration à confirmer avec le restaurant.',
          ar: 'ساعات عرض تجريبية يجب تأكيدها مع المطعم.',
        },
      },
    },
    {
      id: 'restaurant-location',
      type: 'location',
      enabled: true,
      order: 90,
      data: {
        title: { fr: 'Retrouvez-nous à Casablanca', ar: 'تجدونا في الدار البيضاء' },
        directionsLabel: { fr: 'Voir l’itinéraire', ar: 'عرض الاتجاهات' },
        mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Casablanca%2C+Morocco',
        parking: {
          fr: 'Parking public à proximité — information de démonstration.',
          ar: 'موقف عام قريب — معلومة تجريبية.',
        },
      },
    },
    {
      id: 'restaurant-reservation',
      type: 'reservation',
      enabled: true,
      order: 100,
      data: {
        title: { fr: 'Votre table vous attend', ar: 'طاولتكم بانتظاركم' },
        intro: {
          fr: 'Préparez votre demande sur WhatsApp ou appelez-nous directement pour organiser votre visite.',
          ar: 'جهّزوا طلبكم عبر واتساب أو اتصلوا بنا مباشرة لتنظيم زيارتكم.',
        },
        buttonLabel: { fr: 'Réserver sur WhatsApp', ar: 'احجزوا عبر واتساب' },
        whatsappMessage: {
          fr: 'Bonjour, je souhaite demander une réservation (démonstration).',
          ar: 'مرحباً، أود طلب حجز (عرض تجريبي).',
        },
        image: {
          id: 'restaurant-reservation',
          version: 'v1',
          src: '/images/atlas/essaouira.webp',
          alt: {
            fr: 'Salle de restaurant marocaine pour une réservation — visuel illustratif',
            ar: 'قاعة مطعم مغربي للحجز — صورة توضيحية',
          },
          width: 1200,
          height: 1500,
          isDemo: true,
        },
      },
    },
    {
      id: 'restaurant-contact',
      type: 'contact',
      enabled: true,
      order: 110,
      data: {
        title: { fr: 'Parlons de votre visite', ar: 'نتحدث عن زيارتكم' },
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
      id: 'restaurant-social',
      type: 'social-links',
      enabled: true,
      order: 120,
      data: {
        title: { fr: 'Suivez-nous', ar: 'تابعونا' },
      },
    },
    {
      id: 'restaurant-footer',
      type: 'footer',
      enabled: true,
      order: 130,
      data: {},
    },
  ],
  seo: {
    fr: {
      title: 'Atlas Restaurant (démo fictive) — Cuisine marocaine à Casablanca',
      description: 'Profil fictif de démonstration pour une maison marocaine à Casablanca.',
    },
    ar: {
      title: 'مطعم أطلس (عرض افتراضي) — مطبخ مغربي في الدار البيضاء',
      description: 'ملف افتراضي لبيت مغربي في الدار البيضاء.',
    },
  },
  photoCredits: [
    {
      title: { fr: 'Table marocaine à Fès', ar: 'مائدة مغربية في فاس' },
      author: 'MyName (Orientalist)',
      license: 'Domaine public',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Fes%2CAbendessen.JPG',
    },
    {
      title: { fr: 'Cuisine collective à Marrakech', ar: 'مطبخ جماعي في مراكش' },
      author: 'Rystheguy',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Amal_Women%27s_Training_Center_and_Moroccan_Restaurant_trainees_preparing_lunch_with_the_staff_chef.jpg',
    },
    {
      title: { fr: 'Thé à la menthe marocain', ar: 'شاي بالنعناع المغربي' },
      author: 'Ekaterina Kvelidze',
      license: 'CC BY-SA 4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Moroccan_tea_1.jpg',
    },
    {
      title: { fr: 'Tajine marocain', ar: 'طاجين مغربي' },
      author: 'Khammal92',
      license: 'CC BY-SA 4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Moroccan_tagine.jpg',
    },
    {
      title: { fr: 'Restaurant marocain à Essaouira', ar: 'مطعم مغربي في الصويرة' },
      author: 'Anderson sady',
      license: 'CC BY-SA 3.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Interior_design_at_a_Moroccan_restaurant_in_the_city_of_Essaouira%2C_Morocco.jpg',
    },
    {
      title: { fr: 'Pastilla marocaine', ar: 'بسطيلة مغربية' },
      author: 'kochtopf',
      license: 'CC BY-SA 2.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Pastilla_marocaine_recouverte_de_sucre_glace.jpg',
    },
    {
      title: { fr: 'Poisson grillé marocain', ar: 'سمك مشوي مغربي' },
      author: 'الحمازي',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:%D8%B3%D9%85%D9%83_%D9%85%D8%B4%D9%88%D9%8A_%D9%85%D8%B9_%D8%AE%D8%B6%D8%B1_%D9%85%D8%AD%D9%85%D8%B1%D8%A9.jpg',
    },
    {
      title: { fr: 'Desserts marocains', ar: 'حلويات مغربية' },
      author: 'Emna Mizouni',
      license: 'CC BY-SA 4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Moroccan_Desserts.jpg',
    },
    {
      title: { fr: 'Architecture de riad', ar: 'عمارة رياض' },
      author: 'Bruno Befreetv',
      license: 'CC BY-SA 3.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:164-MoroccoRiadInterior.jpg',
    },
    {
      title: { fr: 'Entrée du restaurant Amal', ar: 'مدخل مطعم أمل' },
      author: 'Rystheguy',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Amal_Women%27s_Training_Center_and_Moroccan_Restaurant_entrance.jpg',
    },
    {
      title: { fr: 'Terrasse du restaurant Amal', ar: 'شرفة مطعم أمل' },
      author: 'Rystheguy',
      license: 'CC BY-SA 4.0',
      sourceUrl:
        'https://commons.wikimedia.org/wiki/File:Amal_Women%27s_Training_Center_and_Moroccan_Restaurant_terrace.jpg',
    },
    {
      title: { fr: 'Thé à la menthe avec douceurs', ar: 'شاي بالنعناع مع حلويات' },
      author: 'مصطفى ملو',
      license: 'CC BY-SA 4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Moroccan_mint_tea_with_sweets.jpg',
    },
    {
      title: { fr: 'Couscous marocain à Casablanca', ar: 'كسكس مغربي في الدار البيضاء' },
      author: 'Lmmima',
      license: 'CC BY-SA 4.0',
      sourceUrl: 'https://commons.wikimedia.org/wiki/File:Moroccan_cuscus%2C_from_Casablanca%2C_September_2018.jpg',
    },
  ],
};
