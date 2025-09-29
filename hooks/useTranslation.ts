
import { useState, useCallback } from 'react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../constants';

export const useTranslation = () => {
  const [language, setLanguage] = useState<Language>('ar');

  const toggleLanguage = useCallback(() => {
    setLanguage((prevLang) => (prevLang === 'en' ? 'ar' : 'en'));
  }, []);

  return {
    language,
    toggleLanguage,
    translations: TRANSLATIONS[language],
  };
};
