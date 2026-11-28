import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { ru } from './locales/ru';
import { en } from './locales/en';

export type SupportedLocale = 'ru' | 'en';

export const LANG_STORAGE_KEY = 'alexander_bullo_locale';

function getInitialLanguage(): SupportedLocale {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ru' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted iframe environments
  }
  return 'ru';
}

const initialLng = getInitialLanguage();

function syncDocumentLangAndTitle(lng: SupportedLocale): void {
  if (typeof document === 'undefined') return;
  const localeData = lng === 'en' ? en : ru;
  document.documentElement.lang = lng;
  document.title = localeData.meta.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', localeData.meta.description);
  }
}

void i18n.use(initReactI18next).init({
  resources: {
    ru: { translation: ru },
    en: { translation: en },
  },
  lng: initialLng,
  fallbackLng: 'ru',
  interpolation: {
    escapeValue: false,
  },
});

syncDocumentLangAndTitle(initialLng);

export function setAppLanguage(lng: SupportedLocale): void {
  syncDocumentLangAndTitle(lng);
  void i18n.changeLanguage(lng);
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lng);
  } catch {
    // Ignore storage write errors
  }
}

export default i18n;
