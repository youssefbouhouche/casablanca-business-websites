import type { BusinessProfile } from '~/data/businesses/types';

/**
 * FICTIONAL demonstration clinic. Every name, number, price, hour and
 * testimonial below is invented for template testing and sales preview
 * only — this is not a real clinic. It exists to prove that a second
 * website is generated from the same template with zero template edits:
 * different name, logo initials, colours, services, team, photos, hours
 * and contact details, supplied purely as data.
 */
export const pocClinicTest: BusinessProfile = {
  slug: 'poc-clinic-test',
  category: 'dental-clinic',
  status: 'demo',
  isDemo: true,
  languages: ['fr', 'ar'],
  businessName: {
    fr: 'Centre Dentaire Atlas Sourire (test fictif)',
    ar: 'مركز أطلس سمايل لطب الأسنان (اختبار افتراضي)',
  },
  shortName: { fr: 'Atlas Sourire', ar: 'أطلس سمايل' },
  logo: { initials: 'AS', alt: { fr: 'Logo Centre Dentaire Atlas Sourire', ar: 'شعار مركز أطلس سمايل' } },
  tagline: { fr: 'Clinique dentaire fictive · Démonstration', ar: 'عيادة أسنان افتراضية · عرض تجريبي' },
  contact: {
    phone: '+212 6 11 11 11 11',
    whatsapp: '+212 6 11 11 11 11',
    email: 'contact@example.ma',
    countryCode: '212',
  },
  location: {
    address: { fr: '12, rue Exemple, Quartier Démonstration', ar: '12، شارع المثال، حي العرض التجريبي' },
    city: { fr: 'Casablanca', ar: 'الدار البيضاء' },
  },
  openingHours: [
    { day: 'monday', opens: '09:00', closes: '19:00' },
    { day: 'tuesday', opens: '09:00', closes: '19:00' },
    { day: 'wednesday', opens: '09:00', closes: '19:00' },
    { day: 'thursday', opens: '09:00', closes: '19:00' },
    { day: 'friday', opens: '09:00', closes: '19:00' },
    { day: 'saturday', opens: '09:00', closes: '14:00' },
    { day: 'sunday', closed: true },
  ],
  commercial: { packageId: 'business', subscriptionStatus: 'trial' },
  legal: {
    notice: {
      fr: 'Texte fictif de démonstration — mentions légales à fournir et valider par la clinique.',
      ar: 'نص افتراضي للعرض — الإشعارات القانونية تُقدَّم وتُعتمد من العيادة.',
    },
    privacy: {
      fr: 'Texte fictif de démonstration — politique de confidentialité à fournir et valider par la clinique.',
      ar: 'نص افتراضي للعرض — سياسة الخصوصية تُقدَّم وتُعتمد من العيادة.',
    },
  },
  patientInfo: {
    insurance: {
      fr: 'Information fictive de démonstration sur l’AMO/mutuelle, à remplacer par le texte confirmé de la clinique.',
      ar: 'معلومة افتراضية للعرض حول التأمين، تُستبدل بالنص المؤكد من العيادة.',
    },
    emergency: {
      phone: '+212 6 11 11 11 11',
      note: {
        fr: 'Note fictive de démonstration pour les urgences.',
        ar: 'ملاحظة افتراضية للعرض للحالات المستعجلة.',
      },
    },
  },
  socialLinks: { instagram: 'https://www.instagram.com/', facebook: 'https://www.facebook.com/' },
  theme: {
    variant: 'family-dental-care',
    palette: 'slate-platinum',
  },
  seo: {
    fr: {
      title: 'Centre Dentaire Atlas Sourire (test fictif) — Template dentaire',
      ogImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&h=630&q=85',
      description:
        'Clinique fictive de démonstration du template dentaire Website Factory : soins, équipe, galerie et demande de rendez-vous en français et en arabe.',
    },
    ar: {
      title: 'مركز أطلس سمايل لطب الأسنان (اختبار افتراضي) — قالب طب الأسنان',
      ogImage: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1200&h=630&q=85',
      description: 'عيادة افتراضية لعرض قالب طب الأسنان: العلاجات والفريق والمعرض وطلب الموعد بالفرنسية والعربية.',
    },
  },
  dental: {
    hero: {
      fr: {
        eyebrow: 'Démonstration fictive',
        headline: 'Un sourire en bonne santé commence par une attention particulière.',
        intro:
          'Découvrez une approche moderne des soins dentaires, fondée sur l’écoute, la précision et le confort de chaque patient.',
        primaryCta: 'Prendre rendez-vous',
        secondaryCta: 'Découvrir nos soins',
        trustNote: 'Exemple fictif — aucun détail réel.',
      },
      ar: {
        eyebrow: 'عرض افتراضي',
        headline: 'ابتسامة صحية تبدأ باهتمام خاص.',
        intro: 'اكتشفوا مقاربة عصرية لطب الأسنان، قائمة على الإصغاء والدقة وراحة كل مريض.',
        primaryCta: 'احجز موعداً',
        secondaryCta: 'اكتشف علاجاتنا',
        trustNote: 'مثال افتراضي — لا تفاصيل حقيقية.',
      },
    },
    heroImage: {
      src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1500&q=85',
      alt: { fr: 'Photographie de démonstration d’une praticienne dentaire', ar: 'صورة تجريبية لطبيبة أسنان' },
      width: 1500,
      height: 1100,
      isDemo: true,
    },
    trustIndicators: [
      {
        id: 'personal',
        title: { fr: 'Accompagnement personnalisé', ar: 'مواكبة شخصية' },
        description: {
          fr: 'Un plan de soin adapté à chaque patient (exemple).',
          ar: 'خطة علاج مناسبة لكل مريض (مثال).',
        },
      },
      {
        id: 'modern',
        title: { fr: 'Équipements modernes', ar: 'تجهيزات عصرية' },
        description: { fr: 'Un plateau technique récent (exemple fictif).', ar: 'تجهيزات حديثة (مثال افتراضي).' },
      },
      {
        id: 'preventive',
        title: { fr: 'Approche préventive', ar: 'مقاربة وقائية' },
        description: { fr: 'Prévenir plutôt que guérir, à chaque visite.', ar: 'الوقاية خير من العلاج في كل زيارة.' },
      },
      {
        id: 'team',
        title: { fr: 'Équipe pluridisciplinaire', ar: 'فريق متعدد التخصصات' },
        description: { fr: 'Plusieurs praticiens, un seul lieu (exemple).', ar: 'عدة أطباء في مكان واحد (مثال).' },
      },
    ],
    about: {
      copy: {
        fr: {
          kicker: 'La clinique',
          title: 'Un cabinet pensé pour votre confort',
          short: 'Une clinique fictive qui montre la mise en page éditoriale du template.',
          long: 'Ce texte est un exemple de démonstration. Sur un site client réel, il présente la philosophie de soin, l’expérience patient et les informations confirmées par la clinique.',
        },
        ar: {
          kicker: 'عن العيادة',
          title: 'عيادة صُممت لراحتكم',
          short: 'عيادة افتراضية تُظهر التصميم التحريري للقالب.',
          long: 'هذا النص مثال تجريبي. في موقع عميل حقيقي، يعرض فلسفة العلاج وتجربة المريض والمعلومات المؤكدة من العيادة.',
        },
      },
      image: {
        src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1300&q=85',
        alt: { fr: 'Photographie de démonstration d’une salle de soins', ar: 'صورة تجريبية لقاعة علاج' },
        width: 1300,
        height: 950,
        isDemo: true,
      },
      secondaryImage: {
        src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85',
        alt: { fr: 'Photographie de démonstration de soins dentaires', ar: 'صورة تجريبية لعلاج الأسنان' },
        width: 900,
        height: 700,
        isDemo: true,
      },
    },
    treatmentsIntro: {
      fr: {
        kicker: 'Nos spécialités',
        title: 'Nos soins',
        intro: 'Catalogue fictif de démonstration : chaque clinique réelle n’affiche que ses propres soins.',
      },
      ar: {
        kicker: 'تخصصاتنا',
        title: 'علاجاتنا',
        intro: 'قائمة افتراضية للعرض: كل عيادة حقيقية تعرض علاجاتها الخاصة فقط.',
      },
    },
    treatments: [
      {
        id: 'consultation',
        order: 1,
        featured: true,
        durationMinutes: 30,
        name: { fr: 'Consultation et diagnostic', ar: 'الاستشارة والتشخيص' },
        description: {
          fr: 'Examen complet et plan de soin personnalisé (exemple).',
          ar: 'فحص شامل وخطة علاج شخصية (مثال).',
        },
      },
      {
        id: 'hygiene',
        order: 2,
        durationMinutes: 45,
        priceFrom: { amount: 300, currency: 'MAD' },
        priceRange: { min: 300, max: 500, currency: 'MAD' },
        name: { fr: 'Prévention et hygiène', ar: 'الوقاية والنظافة' },
        description: {
          fr: 'Détartrage et conseils d’hygiène (prix fictif de démonstration).',
          ar: 'إزالة الجير ونصائح النظافة (سعر افتراضي للعرض).',
        },
        longDescription: {
          fr: 'Description détaillée fictive de démonstration, à remplacer par le contenu confirmé de la clinique.',
          ar: 'وصف تفصيلي افتراضي للعرض، يُستبدل بالمحتوى المؤكد من العيادة.',
        },
        process: {
          fr: ['Étape fictive 1 : examen', 'Étape fictive 2 : soin', 'Étape fictive 3 : conseils'],
          ar: ['خطوة افتراضية 1: الفحص', 'خطوة افتراضية 2: العلاج', 'خطوة افتراضية 3: النصائح'],
        },
        suitableFor: {
          fr: ['Profil fictif de démonstration'],
          ar: ['ملف افتراضي للعرض'],
        },
        faq: [
          {
            question: { fr: 'Question fictive ?', ar: 'سؤال افتراضي؟' },
            answer: { fr: 'Réponse fictive de démonstration.', ar: 'جواب افتراضي للعرض.' },
          },
        ],
      },
      {
        id: 'esthetique',
        order: 3,
        name: { fr: 'Esthétique dentaire', ar: 'تجميل الأسنان' },
        description: {
          fr: 'Blanchiment et facettes, selon indication (exemple).',
          ar: 'تبييض وقشرة تجميلية حسب الحالة (مثال).',
        },
      },
      {
        id: 'orthodontie',
        order: 4,
        name: { fr: 'Orthodontie', ar: 'تقويم الأسنان' },
        description: {
          fr: 'Alignement dentaire pour adolescents et adultes (exemple).',
          ar: 'تقويم الأسنان للمراهقين والبالغين (مثال).',
        },
      },
      {
        id: 'implantologie',
        order: 5,
        name: { fr: 'Implantologie', ar: 'زراعة الأسنان' },
        description: {
          fr: 'Remplacement de dents manquantes par implants (exemple).',
          ar: 'تعويض الأسنان المفقودة بالزراعة (مثال).',
        },
      },
      {
        id: 'protheses',
        order: 6,
        name: { fr: 'Prothèses dentaires', ar: 'التركيبات السنية' },
        description: {
          fr: 'Couronnes et bridges adaptés à votre sourire (exemple).',
          ar: 'تيجان وجسور مناسبة لابتسامتكم (مثال).',
        },
      },
    ],
    teamIntro: {
      fr: { kicker: 'Les praticiens', title: 'Notre équipe', intro: 'Profils fictifs de démonstration.' },
      ar: { kicker: 'الأطباء', title: 'فريقنا', intro: 'ملفات افتراضية للعرض.' },
    },
    team: [
      {
        id: 'dr-exemple-a',
        order: 1,
        name: { fr: 'Dr Exemple A (fictif)', ar: 'الدكتورة مثال أ (افتراضية)' },
        title: { fr: 'Chirurgien-dentiste', ar: 'طبيبة أسنان' },
        specialty: { fr: 'Esthétique du sourire', ar: 'تجميل الابتسامة' },
        bio: {
          fr: 'Biographie fictive de démonstration, à remplacer par le parcours réel et vérifié du praticien.',
          ar: 'سيرة افتراضية للعرض، تُستبدل بالمسار الحقيقي والمؤكد للطبيبة.',
        },
        languages: ['Français', 'العربية'],
        photo: {
          src: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=900&q=85',
          alt: { fr: 'Portrait de démonstration', ar: 'صورة تجريبية' },
          width: 900,
          height: 1100,
          isDemo: true,
        },
      },
      {
        id: 'dr-exemple-b',
        order: 2,
        name: { fr: 'Dr Exemple B (fictif)', ar: 'الدكتور مثال ب (افتراضي)' },
        title: { fr: 'Chirurgien-dentiste', ar: 'طبيب أسنان' },
        specialty: { fr: 'Implantologie', ar: 'زراعة الأسنان' },
        bio: {
          fr: 'Biographie fictive de démonstration, à remplacer par le parcours réel et vérifié du praticien.',
          ar: 'سيرة افتراضية للعرض، تُستبدل بالمسار الحقيقي والمؤكد للطبيب.',
        },
        languages: ['Français', 'العربية', 'English'],
        photo: {
          src: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=900&q=85',
          alt: { fr: 'Portrait de démonstration', ar: 'صورة تجريبية' },
          width: 900,
          height: 1100,
          isDemo: true,
        },
      },
    ],
    galleryIntro: {
      fr: {
        kicker: 'La galerie',
        title: 'Découvrir la clinique',
        intro: 'Images de démonstration, à remplacer par les photos réelles.',
      },
      ar: { kicker: 'المعرض', title: 'اكتشفوا العيادة', intro: 'صور تجريبية، تُستبدل بالصور الحقيقية.' },
    },
    gallery: [
      {
        id: 'g1',
        category: 'reception',
        src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85',
        alt: { fr: 'Salle de soins (démo)', ar: 'قاعة علاج (تجريبي)' },
        caption: { fr: 'Salle de soins', ar: 'قاعة العلاج' },
        width: 1200,
        height: 900,
        isDemo: true,
      },
      {
        id: 'g2',
        category: 'treatment-room',
        src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85',
        alt: { fr: 'Soins du sourire (démo)', ar: 'العناية بالابتسامة (تجريبي)' },
        caption: { fr: 'Soins du sourire', ar: 'العناية بالابتسامة' },
        width: 900,
        height: 700,
        isDemo: true,
      },
      {
        id: 'g3',
        category: 'equipment',
        src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85',
        alt: { fr: 'Équipement dentaire (démo)', ar: 'تجهيزات الأسنان (تجريبي)' },
        caption: { fr: 'Équipement', ar: 'التجهيزات' },
        width: 900,
        height: 700,
        isDemo: true,
      },
      {
        id: 'g4',
        category: 'environment',
        src: '/clients/poc-clinic-test/gallery-placeholder.svg',
        alt: { fr: 'Espace lumineux (démo)', ar: 'مساحة مشرقة (تجريبي)' },
        caption: { fr: 'Espace d’accueil', ar: 'فضاء الاستقبال' },
        width: 900,
        height: 700,
        isDemo: true,
      },
    ],
    whyChooseUs: {
      copy: {
        fr: { kicker: 'Notre approche', title: 'Pourquoi nous choisir' },
        ar: { kicker: 'مقاربتنا', title: 'لماذا تختاروننا' },
      },
      items: [
        {
          id: 'centred',
          title: { fr: 'Patient au centre', ar: 'المريض في المركز' },
          description: { fr: 'Écoute et plans de soin expliqués (exemple).', ar: 'إصغاء وخطط علاج مشروحة (مثال).' },
        },
        {
          id: 'hygiene',
          title: { fr: 'Hygiène rigoureuse', ar: 'نظافة صارمة' },
          description: {
            fr: 'Protocoles d’hygiène stricts (exemple fictif).',
            ar: 'بروتوكولات نظافة صارمة (مثال افتراضي).',
          },
        },
        {
          id: 'comfort',
          title: { fr: 'Confort', ar: 'الراحة' },
          description: { fr: 'Un cadre calme et moderne (exemple).', ar: 'أجواء هادئة وعصرية (مثال).' },
        },
      ],
    },
    testimonialsIntro: {
      fr: { kicker: 'Témoignages', title: 'Ce que disent nos patients' },
      ar: { kicker: 'شهادات', title: 'ماذا يقول مرضانا' },
    },
    testimonials: [
      {
        id: 'demo-1',
        author: { fr: 'Patiente fictive', ar: 'مريضة افتراضية' },
        text: {
          fr: 'Témoignage de démonstration — à remplacer par un avis réel et approuvé.',
          ar: 'شهادة تجريبية — تُستبدل برأي حقيقي ومعتمد.',
        },
        source: { fr: 'Exemple de démonstration', ar: 'مثال تجريبي' },
      },
      {
        id: 'demo-2',
        author: { fr: 'Patient fictif', ar: 'مريض افتراضي' },
        text: {
          fr: 'Deuxième témoignage fictif montrant la mise en page de la section.',
          ar: 'شهادة افتراضية ثانية تُظهر تصميم هذا القسم.',
        },
        source: { fr: 'Exemple de démonstration', ar: 'مثال تجريبي' },
      },
    ],
    appointment: {
      copy: {
        fr: {
          kicker: 'Rendez-vous',
          title: 'Demander un rendez-vous',
          intro: 'Remplissez le formulaire : votre demande part sur WhatsApp, la clinique confirme ensuite.',
        },
        ar: {
          kicker: 'المواعيد',
          title: 'اطلبوا موعداً',
          intro: 'املأوا الاستمارة: يصل طلبكم عبر واتساب، ثم تؤكده العيادة.',
        },
      },
      whatsappMessage: {
        fr: 'Bonjour, je souhaite demander un rendez-vous (clinique de démonstration).',
        ar: 'مرحباً، أود طلب موعد (عيادة تجريبية).',
      },
    },
  },
};
