export type Language = 'en' | 'ar';

export interface Supplement {
  name: string;
  subName: string;
  quantity: string;
  timing: string;
}

export interface TranslationContent {
  header: {
    logoText: string;
    title: string;
    subtitle: string;
  };
  table: {
    headers: {
      supplements: string;
      quantity: string;
      timing: string;
    };
    supplementsData: Supplement[];
  };
  footer: {
    socials: {
      instagram: string;
      youtube: string;
      facebook: string;
      tiktok: string;
    };
  };
}