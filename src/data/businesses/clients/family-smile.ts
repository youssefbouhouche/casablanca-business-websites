import type { BusinessProfile } from '~/data/businesses/types';

/**
 * Family Smile — demonstration / prospect concept profile.
 *
 * Details are provisional and unverified: confirm name, doctor, address,
 * phone, services and hours with the clinic before publication. No hours,
 * prices, qualifications, testimonials or WhatsApp number are claimed here
 * because none have been confirmed. Images are demonstration visuals.
 */
export const familySmile: BusinessProfile = {
  slug: 'family-smile',
  category: 'dental-clinic',
  status: 'concept',
  isDemo: true,
  languages: ['fr', 'ar'],
  businessName: { fr: 'Centre Dentaire Family Smile', ar: 'مركز Family Smile لطب الأسنان' },
  shortName: { fr: 'Family Smile', ar: 'Family Smile' },
  logo: { initials: 'FS', alt: { fr: 'Logo Family Smile', ar: 'شعار Family Smile' } },
  tagline: { fr: 'Centre dentaire · Casablanca', ar: 'مركز طب الأسنان · الدار البيضاء' },
  contact: {
    phone: '05 22 28 00 28',
    whatsapp: '+212522280028',
    countryCode: '212',
  },
  location: {
    address: {
      fr: 'Résidence Rama Business, boulevard Abou Chouaib Doukkali, Hay Drissia',
      ar: 'إقامة Rama Business، شارع أبو شعيب الدكالي، حي الدريسية',
    },
    city: { fr: 'Casablanca', ar: 'الدار البيضاء' },
  },
  openingHours: [],
  commercial: { packageId: 'business', subscriptionStatus: 'trial' },
  theme: {
    variant: 'ivory-clinical-luxury',
    palette: 'ivory-forest',
  },
  seo: {
    fr: {
      title: 'Centre Dentaire Family Smile — Dentisterie à Casablanca',
      ogImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&h=630&q=85',
      description:
        'Le Centre Dentaire Family Smile, associé au Dr Oussama El Kacemi, vous accueille à Casablanca. Contactez le cabinet pour obtenir des informations et organiser votre visite.',
    },
    ar: {
      title: 'مركز Family Smile لطب الأسنان — الدار البيضاء',
      ogImage: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&h=630&q=85',
      description:
        'يستقبلكم مركز Family Smile لطب الأسنان المرتبط بالدكتور أسامة القاسمي بمدينة الدار البيضاء. اتصلوا بالمركز للحصول على المعلومات وتنظيم موعد.',
    },
  },
  dental: {
    hero: {
      fr: {
        eyebrow: 'Votre sourire, notre priorité',
        headline: 'Un sourire en confiance, à chaque étape.',
        intro:
          'Le Centre Dentaire Family Smile, associé au Dr Oussama El Kacemi, vous accueille à Casablanca. Contactez le cabinet pour obtenir des informations et organiser votre visite.',
        primaryCta: 'Prendre rendez-vous',
        secondaryCta: 'Découvrir nos soins',
        trustNote: 'Une attention sincère. Le sens du détail.',
      },
      ar: {
        eyebrow: 'ابتسامتكم أولويتنا',
        headline: 'ابتسامتك تستحق عناية واهتماماً.',
        intro:
          'يستقبلكم مركز Family Smile لطب الأسنان المرتبط بالدكتور أسامة القاسمي بمدينة الدار البيضاء. اتصلوا بالمركز للحصول على المعلومات وتنظيم موعد.',
        primaryCta: 'احجز موعداً',
        secondaryCta: 'اكتشف علاجاتنا',
        trustNote: 'عناية شخصية. اهتمام بالتفاصيل.',
      },
    },
    heroImage: {
      src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1500&q=85',
      alt: {
        fr: 'Photographie de démonstration d’un cabinet dentaire contemporain',
        ar: 'صورة تجريبية لعيادة أسنان عصرية',
      },
      width: 1500,
      height: 1100,
      isDemo: true,
    },
    trustIndicators: [
      {
        id: 'listening',
        title: { fr: 'Écoute et explications claires', ar: 'إصغاء وشروحات واضحة' },
        description: {
          fr: 'Chaque visite commence par un échange, pour comprendre vos besoins avant tout soin.',
          ar: 'تبدأ كل زيارة بحوار لفهم احتياجاتكم قبل أي علاج.',
        },
      },
      {
        id: 'comfort',
        title: { fr: 'Confort du patient', ar: 'راحة المريض' },
        description: {
          fr: 'Une attention portée au confort, du premier contact à la fin du soin.',
          ar: 'اهتمام بالراحة من أول اتصال إلى نهاية العلاج.',
        },
      },
      {
        id: 'prevention',
        title: { fr: 'Approche préventive', ar: 'مقاربة وقائية' },
        description: {
          fr: 'La prévention et le suivi régulier au cœur de la santé de votre sourire.',
          ar: 'الوقاية والمتابعة المنتظمة في صلب صحة ابتسامتكم.',
        },
      },
    ],
    about: {
      copy: {
        fr: {
          kicker: 'Le cabinet',
          title: 'Un cabinet pensé pour votre confort',
          short: 'Une expérience de soin de qualité commence par une écoute attentive et des explications claires.',
          long: 'Contactez le cabinet pour en savoir plus sur le centre, ses services et les modalités de votre visite. Les informations de cette page de démonstration seront confirmées avec le cabinet avant publication.',
        },
        ar: {
          kicker: 'عن المركز',
          title: 'مركز صُمم لراحتكم',
          short: 'تجربة علاج جيدة تبدأ بإصغاء حقيقي وشروحات واضحة.',
          long: 'اتصلوا بالمركز لمعرفة المزيد عن خدماته وطريقة تنظيم زيارتكم. سيتم تأكيد معلومات هذه الصفحة التجريبية مع المركز قبل النشر.',
        },
      },
      image: {
        src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1300&q=85',
        alt: {
          fr: 'Photographie de démonstration d’un cabinet dentaire lumineux',
          ar: 'صورة تجريبية لعيادة أسنان مشرقة',
        },
        width: 1300,
        height: 950,
        isDemo: true,
      },
    },
    treatmentsIntro: {
      fr: {
        kicker: 'Savoir-faire & attention',
        title: 'Nos soins',
        intro:
          'Découvrez les domaines de soins présentés par le cabinet. Contactez le centre pour confirmer les prestations et leurs modalités.',
      },
      ar: {
        kicker: 'خبرة واهتمام',
        title: 'علاجاتنا',
        intro: 'تعرّفوا على مجالات العناية المتاحة. يرجى التواصل مع المركز لتأكيد الخدمات والتفاصيل.',
      },
    },
    treatments: [
      {
        id: 'consultation',
        order: 1,
        featured: true,
        name: { fr: 'Consultation et diagnostic', ar: 'الاستشارة والتشخيص' },
        description: {
          fr: 'Un premier échange et un examen pour comprendre votre situation et vous proposer un plan de soin adapté.',
          ar: 'حوار أول وفحص لفهم حالتكم واقتراح خطة علاج مناسبة.',
        },
      },
      {
        id: 'soins-prevention',
        order: 2,
        name: { fr: 'Soins dentaires et prévention', ar: 'العلاج والوقاية' },
        description: {
          fr: 'Les soins courants et le suivi préventif pour préserver la santé de vos dents au quotidien.',
          ar: 'العلاجات اليومية والمتابعة الوقائية للحفاظ على صحة أسنانكم.',
        },
      },
      {
        id: 'esthetique',
        order: 3,
        name: { fr: 'Esthétique du sourire', ar: 'تجميل الابتسامة' },
        description: {
          fr: 'Des solutions pour améliorer l’apparence de votre sourire, discutées avec le praticien selon vos attentes.',
          ar: 'حلول لتحسين مظهر ابتسامتكم، تُناقش مع الطبيب حسب تطلعاتكم.',
        },
      },
    ],
    teamIntro: {
      fr: {
        kicker: 'Votre interlocuteur',
        title: 'Notre équipe',
        intro:
          'Pour des informations précises sur le parcours et les disponibilités, contactez directement le cabinet.',
      },
      ar: {
        kicker: 'تواصلوا مع الطبيب',
        title: 'فريقنا',
        intro: 'للحصول على معلومات دقيقة حول الخبرة والمواعيد، يرجى التواصل مباشرة مع المركز.',
      },
    },
    team: [
      {
        id: 'dr-el-kacemi',
        order: 1,
        name: { fr: 'Dr Oussama El Kacemi', ar: 'الدكتور أسامة القاسمي' },
        title: { fr: 'Praticien associé au centre', ar: 'طبيب مرتبط بالمركز' },
        bio: {
          fr: 'Informations de démonstration — le parcours, les spécialités et les disponibilités seront confirmés avec le cabinet avant publication.',
          ar: 'معلومات تجريبية — سيتم تأكيد الخبرة والتخصصات والمواعيد مع المركز قبل النشر.',
        },
        photo: {
          src: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85',
          alt: { fr: 'Photographie de démonstration d’un espace de soin', ar: 'صورة تجريبية لمساحة علاج' },
          width: 1000,
          height: 1200,
          isDemo: true,
        },
      },
    ],
    galleryIntro: {
      fr: {
        kicker: 'L’univers du centre',
        title: 'La confiance se ressent avant le premier rendez-vous',
        intro: 'Une atmosphère lumineuse et une attention portée à chaque détail.',
      },
      ar: { kicker: 'أجواء المركز', title: 'كل تفصيل يصنع فرقاً', intro: 'بيئة مشرقة واهتمام بالتفاصيل.' },
    },
    gallery: [
      {
        id: 'gallery-1',
        category: 'environment',
        src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1300&q=85',
        alt: { fr: 'Photographie de démonstration d’un cabinet lumineux', ar: 'صورة تجريبية لعيادة مشرقة' },
        caption: { fr: 'Un environnement contemporain', ar: 'بيئة طبية عصرية' },
        width: 1300,
        height: 950,
        isDemo: true,
      },
      {
        id: 'gallery-2',
        category: 'treatment-room',
        src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=85',
        alt: { fr: 'Photographie de démonstration de soins du sourire', ar: 'صورة تجريبية للعناية بالابتسامة' },
        caption: { fr: 'Le soin du sourire', ar: 'العناية بالابتسامة' },
        width: 900,
        height: 700,
        isDemo: true,
      },
      {
        id: 'gallery-3',
        category: 'equipment',
        src: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=85',
        alt: { fr: 'Photographie de démonstration d’un espace de soins', ar: 'صورة تجريبية لمساحة علاج الأسنان' },
        caption: { fr: 'Le sens du détail', ar: 'الاهتمام بالتفاصيل' },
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
          id: 'patient-centred',
          title: { fr: 'Le patient au centre', ar: 'المريض في المركز' },
          description: {
            fr: 'Vos questions et vos craintes sont écoutées avant chaque décision de soin.',
            ar: 'نستمع إلى أسئلتكم ومخاوفكم قبل كل قرار علاجي.',
          },
        },
        {
          id: 'clear',
          title: { fr: 'Des explications claires', ar: 'شروحات واضحة' },
          description: {
            fr: 'Chaque étape du soin vous est expliquée simplement, sans jargon inutile.',
            ar: 'كل مرحلة من العلاج تُشرح لكم ببساطة ودون تعقيد.',
          },
        },
        {
          id: 'calm',
          title: { fr: 'Un cadre apaisant', ar: 'أجواء هادئة' },
          description: {
            fr: 'Un environnement calme et soigné, pensé pour vous mettre en confiance.',
            ar: 'بيئة هادئة ومدروسة لتشعروا بالثقة والاطمئنان.',
          },
        },
      ],
    },
    appointment: {
      copy: {
        fr: {
          kicker: 'À votre écoute',
          title: 'Votre prochain pas commence par un échange',
          intro:
            'Préparez votre demande ci-dessous, puis appelez le cabinet pour la transmettre et convenir d’un rendez-vous.',
        },
        ar: {
          kicker: 'نحن هنا لمساعدتكم',
          title: 'خطوتكم التالية تبدأ بمحادثة',
          intro: 'حضّروا طلبكم أسفله، ثم اتصلوا بالمركز لإرساله والاتفاق على موعد.',
        },
      },
      whatsappMessage: {
        fr: 'Bonjour, je souhaite demander un rendez-vous au Centre Dentaire Family Smile.',
        ar: 'مرحباً، أود طلب موعد في مركز Family Smile لطب الأسنان.',
      },
    },
  },
};
