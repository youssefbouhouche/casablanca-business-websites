import type { BusinessProfile } from './types';

/**
 * Family Smile demonstration profile.
 *
 * This is a prospect concept, not an approved client website. Verify every
 * business detail and service with the clinic before publication.
 */
export const familySmile: BusinessProfile = {
  slug: 'family-smile',
  category: 'dental-clinic',
  status: 'concept',
  contact: {
    phone: '05 22 28 00 28',
  },
  pages: {
    fr: {
      lang: 'fr',
      businessName: 'Centre Dentaire Family Smile',
      eyebrow: 'Centre dentaire · Casablanca',
      headline: 'Un sourire en confiance, à chaque étape.',
      intro:
        'Le Centre Dentaire Family Smile, associé au Dr Oussama El Kacemi, vous accueille à Casablanca. Contactez le cabinet pour obtenir des informations et organiser votre visite.',
      services: ['Consultation dentaire', 'Soins et prévention', 'Esthétique du sourire'],
      address: 'Résidence Rama Business, boulevard Abou Chouaib Doukkali, Hay Drissia',
      phone: '05 22 28 00 28',
      cta: 'Appeler le cabinet',
      secondaryCta: 'Découvrir les soins',
      notice: 'Dr Oussama El Kacemi · Casablanca',
    },
    ar: {
      lang: 'ar',
      businessName: 'مركز Family Smile لطب الأسنان',
      eyebrow: 'مركز طب الأسنان · الدار البيضاء',
      headline: 'ابتسامتك تستحق عناية واهتماماً.',
      intro:
        'يستقبلكم مركز Family Smile لطب الأسنان المرتبط بالدكتور أسامة القاسمي بمدينة الدار البيضاء. اتصلوا بالمركز للحصول على المعلومات وتنظيم موعد.',
      services: ['استشارة في طب الأسنان', 'العلاج والوقاية', 'تجميل الابتسامة'],
      address: 'إقامة Rama Business، شارع أبو شعيب الدكالي، حي الدريسية',
      phone: '05 22 28 00 28',
      cta: 'اتصل بالمركز',
      secondaryCta: 'اكتشف الخدمات',
      notice: 'الدكتور أسامة القاسمي · الدار البيضاء',
    },
  },
};
