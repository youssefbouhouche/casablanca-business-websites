import type { Lang, WeekDay } from '~/data/businesses/types';
import { isBuildTarget } from '~/utils/build-target';

export const dirFor = (lang: Lang): 'ltr' | 'rtl' => (lang === 'ar' ? 'rtl' : 'ltr');
export const otherLang = (lang: Lang): Lang => (lang === 'ar' ? 'fr' : 'ar');

/** Canonical client route. The slug always comes from the profile. */
export function clientPath(slug: string, lang: Lang): string {
  if (isBuildTarget(slug)) return lang === 'ar' ? '/ar/' : '/';
  return lang === 'ar' ? `/${slug}/ar/` : `/${slug}/`;
}

/** Dental multi-page route (studio slug-prefixed or client-root). */
export function dentalPagePath(slug: string, lang: Lang, page = 'home', treatmentSlug?: string): string {
  const localePath = lang === 'ar' ? '/ar' : '';
  const pagePath = page === 'home' ? '' : `/${page}${treatmentSlug ? `/${treatmentSlug}` : ''}`;
  if (isBuildTarget(slug)) return localePath || pagePath ? `${localePath}${pagePath}/` : '/';
  return `/${slug}${localePath}${pagePath}/`;
}

/** Factory route owned by the restaurant template. */
export function factoryPagePath(slug: string, lang: Lang, page = 'home'): string {
  const localePath = lang === 'ar' ? '/ar' : '';
  const pagePath = page === 'home' ? '' : `/${page}`;
  if (isBuildTarget(slug)) return localePath || pagePath ? `${localePath}${pagePath}/` : '/';
  return `/factory/${slug}${localePath}${pagePath}/`;
}

/** Template-owned interface strings, authored per language (never auto-translated). */
export const ui = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'Le cabinet',
      treatments: 'Nos soins',
      team: 'Notre équipe',
      gallery: 'Galerie',
      contact: 'Contact',
    },
    appointment: 'Prendre rendez-vous',
    treatmentAction: 'Découvrir ce soin',
    call: 'Appeler le cabinet',
    whatsapp: 'Écrire sur WhatsApp',
    directions: 'Voir l’itinéraire',
    menu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    mainNav: 'Navigation principale',
    demoBanner: 'Site de démonstration — informations à confirmer par le cabinet avant publication.',
    demoImage: 'Photographie de démonstration',
    demoGalleryNote: 'Photographies de démonstration — elles seront remplacées par les visuels réels du cabinet.',
    address: 'Adresse',
    phone: 'Téléphone',
    email: 'E-mail',
    hours: 'Horaires d’ouverture',
    hoursUnknown: 'Horaires à confirmer — contactez le cabinet.',
    closed: 'Fermé',
    priceFrom: 'à partir de',
    duration: 'min',
    featured: 'Soin mis en avant',
    treatmentProcess: 'Comment se déroule le soin',
    treatmentSuitableFor: 'Pour qui ?',
    priceRange: 'Tarif indicatif',
    insurance: 'AMO / mutuelle',
    emergency: 'Urgences',
    discoverAbout: 'Découvrir le cabinet',
    discoverTreatments: 'Voir tous les soins',
    discoverTeam: 'Découvrir l’équipe',
    discoverGallery: 'Voir la galerie',
    legalTitle: 'Informations légales',
    legalNotice: 'Mentions légales',
    privacyPolicy: 'Politique de confidentialité',
    form: {
      name: 'Nom complet',
      namePlaceholder: 'Votre nom',
      phone: 'Téléphone',
      phonePlaceholder: '+212 6 00 00 00 00',
      service: 'Soin souhaité',
      servicePlaceholder: 'Choisir un soin',
      serviceUnknown: 'Je ne sais pas encore — première consultation',
      date: 'Date souhaitée (optionnel)',
      time: 'Heure souhaitée (optionnel)',
      message: 'Message (optionnel)',
      messagePlaceholder: 'Précisez votre demande…',
      consent: 'J’accepte que le cabinet me recontacte au sujet de cette demande.',
      submitWhatsapp: 'Envoyer ma demande via WhatsApp',
      disclaimer:
        'Cette demande n’est pas un rendez-vous confirmé. Le cabinet vous recontactera pour confirmer la date et l’heure.',
      errName: 'Veuillez indiquer votre nom.',
      errPhone: 'Veuillez indiquer un numéro de téléphone valide.',
      errService: 'Veuillez choisir un soin.',
      errConsent: 'Votre accord est nécessaire pour envoyer la demande.',
      prepared: 'Résumé de votre demande :',
    },
    days: {
      monday: 'Lundi',
      tuesday: 'Mardi',
      wednesday: 'Mercredi',
      thursday: 'Jeudi',
      friday: 'Vendredi',
      saturday: 'Samedi',
      sunday: 'Dimanche',
    } as Record<WeekDay, string>,
    backToTop: 'Retour en haut',
    rights: 'Tous droits réservés.',
    skipToContent: 'Aller au contenu',
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عن المركز',
      treatments: 'علاجاتنا',
      team: 'فريقنا',
      gallery: 'المعرض',
      contact: 'اتصل بنا',
    },
    appointment: 'احجز موعداً',
    treatmentAction: 'اكتشفوا هذا العلاج',
    call: 'اتصل بالمركز',
    whatsapp: 'راسلنا عبر واتساب',
    directions: 'عرض الاتجاهات',
    menu: 'فتح القائمة',
    closeMenu: 'إغلاق القائمة',
    mainNav: 'التنقل الرئيسي',
    demoBanner: 'موقع تجريبي — يجب تأكيد المعلومات من طرف المركز قبل النشر.',
    demoImage: 'صورة تجريبية',
    demoGalleryNote: 'صور تجريبية — سيتم استبدالها بصور المركز الحقيقية.',
    address: 'العنوان',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    hours: 'أوقات العمل',
    hoursUnknown: 'أوقات العمل قيد التأكيد — يرجى الاتصال بالمركز.',
    closed: 'مغلق',
    priceFrom: 'ابتداءً من',
    duration: 'دقيقة',
    featured: 'علاج مميز',
    treatmentProcess: 'كيف يتم العلاج',
    treatmentSuitableFor: 'لمن يناسب هذا العلاج؟',
    priceRange: 'السعر التقريبي',
    insurance: 'التأمين الإجباري / التعاضدية',
    emergency: 'الحالات المستعجلة',
    discoverAbout: 'اكتشفوا العيادة',
    discoverTreatments: 'عرض جميع العلاجات',
    discoverTeam: 'اكتشفوا الفريق',
    discoverGallery: 'عرض المعرض',
    legalTitle: 'المعلومات القانونية',
    legalNotice: 'الإشعارات القانونية',
    privacyPolicy: 'سياسة الخصوصية',
    form: {
      name: 'الاسم الكامل',
      namePlaceholder: 'اسمكم',
      phone: 'الهاتف',
      phonePlaceholder: '+212 6 00 00 00 00',
      service: 'العلاج المطلوب',
      servicePlaceholder: 'اختر علاجاً',
      serviceUnknown: 'لا أعرف بعد — استشارة أولى',
      date: 'التاريخ المفضل (اختياري)',
      time: 'الوقت المفضل (اختياري)',
      message: 'رسالة (اختيارية)',
      messagePlaceholder: 'وضّحوا طلبكم…',
      consent: 'أوافق على أن يتواصل معي المركز بخصوص هذا الطلب.',
      submitWhatsapp: 'إرسال طلبي عبر واتساب',
      disclaimer: 'هذا الطلب ليس موعداً مؤكداً. سيتواصل معكم المركز لتأكيد التاريخ والوقت.',
      errName: 'يرجى إدخال الاسم.',
      errPhone: 'يرجى إدخال رقم هاتف صحيح.',
      errService: 'يرجى اختيار علاج.',
      errConsent: 'موافقتكم ضرورية لإرسال الطلب.',
      prepared: 'ملخص طلبكم:',
    },
    days: {
      monday: 'الاثنين',
      tuesday: 'الثلاثاء',
      wednesday: 'الأربعاء',
      thursday: 'الخميس',
      friday: 'الجمعة',
      saturday: 'السبت',
      sunday: 'الأحد',
    } as Record<WeekDay, string>,
    backToTop: 'العودة إلى الأعلى',
    rights: 'جميع الحقوق محفوظة.',
    skipToContent: 'تخطَّ إلى المحتوى',
  },
} as const;

export type UiStrings = (typeof ui)['fr'];
