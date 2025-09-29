import type { TranslationContent } from './types';

export const TRANSLATIONS: { [key: string]: TranslationContent } = {
  ar: {
    header: {
      logoText: "محمود لبيب",
      title: "المكملات",
      subtitle: "خطة",
    },
    table: {
      headers: {
        supplements: "المكملات",
        quantity: "الكمية",
        timing: "الوقت",
      },
      supplementsData: [
        {
          name: "بروتين",
          subName: "هيدرو واي",
          quantity: "1 سكوب يوميا ايام التمرين",
          timing: "بعد التمرين",
        },
        {
          name: "كرياتين",
          subName: "مونوهيدرات",
          quantity: "يوميا سكوب 5 جرام ايام التمرين",
          timing: "بعد التمرين",
        },
        {
          name: "جلوتامين",
          subName: "",
          quantity: "يوميا سكوب 5 جرام ايام التمرين",
          timing: "بعد التمرين",
        },
      ],
    },
    footer: {
      socials: {
        instagram: "انستغرام",
        youtube: "يوتيوب",
        facebook: "فيسبوك",
        tiktok: "تيك توك",
      },
    },
  },
  en: {
    header: {
      logoText: "MAHMOUD LABIB",
      title: "SUPPLEMENTS",
      subtitle: "PLAN",
    },
    table: {
      headers: {
        supplements: "Supplements",
        quantity: "Quantity",
        timing: "Timing",
      },
      supplementsData: [
        {
          name: "Protein",
          subName: "Hydro Whey",
          quantity: "1 scoop daily on training days",
          timing: "Post-workout",
        },
        {
          name: "Creatine",
          subName: "Monohydrate",
          quantity: "5g scoop daily on training days",
          timing: "Post-workout",
        },
        {
          name: "Glutamine",
          subName: "",
          quantity: "5g scoop daily on training days",
          timing: "Post-workout",
        },
      ],
    },
    footer: {
      socials: {
        instagram: "Instagram",
        youtube: "YouTube",
        facebook: "Facebook",
        tiktok: "TikTok",
      },
    },
  },
};