export type Locale = 'fa' | 'en';

export const translations = {
  fa: {
    // Header
    nav: {
      home: 'صفحه اصلی',
      services: 'خدمات',
      about: 'درباره ما',
      contact: 'تماس با ما',
      callNow: 'تماس بگیرید',
    },
    // Hero
    hero: {
      title: 'دارالترجمه رسمی شهبازیان',
      subtitle: 'مرجع حقوقی جهت ترجمه مدارک و پیگیری امور اداری در ارمنستان',
      cta: 'مشاوره رایگان',
      ctaSecondary: 'خدمات ما',
    },
    // Services
    services: {
      title: 'خدمات ما',
      subtitle: 'ارائه خدمات حرفه‌ای ترجمه و امور حقوقی در ارمنستان',
      items: [
        {
          title: 'ترجمه رسمی مدارک',
          description: 'ترجمه رسمی کلیه مدارک (تحصیلی، شخصی، تجاری) به زبان‌های ارمنی، فارسی، آلمانی، انگلیسی، فرانسوی و ایتالیایی',
        },
        {
          title: 'مهر آپوستیل',
          description: 'انجام امور مهر آپوستیل وزارت‌های دادگستری، امور خارجه و سفارت‌ها',
        },
        {
          title: 'ثبت شرکت',
          description: 'ثبت شرکت و انجام تمام امور وابسته (سوشال کد، افتتاح حساب، تعیین حسابدار، امور کارت اقامت و ...)',
        },
        {
          title: 'مشاوره مهاجرت',
          description: 'مشاوره تخصصی مهاجرت به آلمان و ایتالیا و راهنمایی تشکیل پرونده ویزا',
        },
        {
          title: 'ثبت ازدواج بین‌المللی',
          description: 'ثبت بین‌المللی ازدواج با مدارک معتبر و قابل استناد',
        },
      ],
    },
    // About
    about: {
      title: 'درباره ما',
      description: 'دارالترجمه رسمی شهبازیان با سال‌ها تجربه در ارائه خدمات ترجمه رسمی و امور حقوقی، مرجعی معتبر برای هموطنان عزیز در ارمنستان است.',
      features: [
        'ترجمه رسمی به ۶ زبان زنده دنیا',
        'تیم متخصص و مجرب',
        'پشتیبانی ۷ روز هفته',
        'تحویل سریع و به‌موقع',
      ],
    },
    // Contact
    contact: {
      title: 'تماس با ما',
      subtitle: 'برای مشاوره رایگان با ما در تماس باشید',
      form: {
        name: 'نام و نام خانوادگی',
        phone: 'شماره تماس',
        message: 'پیام شما',
        submit: 'ارسال پیام',
      },
      info: {
        phone: 'تلفن',
        telegram: 'تلگرام',
        whatsapp: 'واتساپ',
        hours: 'ساعات کار',
        hoursValue: 'شنبه تا پنجشنبه، ساعت ۱۱ تا ۱۷',
      },
    },
    // Footer
    footer: {
      description: 'مرجع حقوقی جهت ترجمه مدارک و پیگیری امور اداری در ارمنستان',
      quickLinks: 'دسترسی سریع',
      ourServices: 'خدمات ما',
      contactUs: 'تماس با ما',
      rights: 'تمامی حقوق محفوظ است',
    },
  },
  en: {
    // Header
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About Us',
      contact: 'Contact',
      callNow: 'Call Now',
    },
    // Hero
    hero: {
      title: 'Shahbazian Official Translation',
      subtitle: 'Legal Reference for Document Translation and Administrative Affairs in Armenia',
      cta: 'Free Consultation',
      ctaSecondary: 'Our Services',
    },
    // Services
    services: {
      title: 'Our Services',
      subtitle: 'Professional translation and legal services in Armenia',
      items: [
        {
          title: 'Official Document Translation',
          description: 'Official translation of all documents (educational, personal, commercial) in Armenian, Persian, German, English, French, and Italian',
        },
        {
          title: 'Apostille Services',
          description: 'Apostille certification from Ministry of Justice, Foreign Affairs, and Embassies',
        },
        {
          title: 'Company Registration',
          description: 'Company registration and all related services (social code, bank account, accountant, residence permit, etc.)',
        },
        {
          title: 'Immigration Consultation',
          description: 'Specialized immigration consultation to Germany and Italy with visa file guidance',
        },
        {
          title: 'International Marriage Registration',
          description: 'International marriage registration with valid and certified documents',
        },
      ],
    },
    // About
    about: {
      title: 'About Us',
      description: 'Shahbazian Official Translation Office, with years of experience in providing official translation and legal services, is a trusted reference for our compatriots in Armenia.',
      features: [
        'Official translation in 6 languages',
        'Expert and experienced team',
        '7 days a week support',
        'Fast and timely delivery',
      ],
    },
    // Contact
    contact: {
      title: 'Contact Us',
      subtitle: 'Get in touch for a free consultation',
      form: {
        name: 'Full Name',
        phone: 'Phone Number',
        message: 'Your Message',
        submit: 'Send Message',
      },
      info: {
        phone: 'Phone',
        telegram: 'Telegram',
        whatsapp: 'WhatsApp',
        hours: 'Working Hours',
        hoursValue: 'Saturday to Thursday, 11 AM - 5 PM',
      },
    },
    // Footer
    footer: {
      description: 'Legal reference for document translation and administrative affairs in Armenia',
      quickLinks: 'Quick Links',
      ourServices: 'Our Services',
      contactUs: 'Contact Us',
      rights: 'All rights reserved',
    },
  },
} as const;

export function getTranslation(locale: Locale) {
  return translations[locale];
}
