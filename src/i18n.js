import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import translationEN from './locales/en/translation.json';
import translationAZ from './locales/az/translation.json';

// Tərcümələr
const resources = {
  en: { translation: translationEN },
  az: { translation: translationAZ },
};

i18n
  .use(LanguageDetector) // brauzer dilini avtomatik təyin edir
  .use(initReactI18next) 
  .init({
    resources,
    fallbackLng: 'en', // əgər seçilmiş dil yoxdursa
    interpolation: { escapeValue: false },
  });

export default i18n;
