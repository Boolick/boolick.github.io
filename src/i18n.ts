import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { ru } from './locales/ru';
import { en } from './locales/en';

export type SupportedLocale = 'ru' | 'en';

export const LANG_STORAGE_KEY = 'alexander_bullo_locale';

const RU_LANG_PREFIXES = ['ru', 'be', 'uk', 'kk'];

function getInitialLanguage(): SupportedLocale {
  if (typeof window !== 'undefined') {
    try {
      const queryLang = new URLSearchParams(window.location.search).get('lang');
      if (queryLang === 'ru' || queryLang === 'en') {
        try {
          window.localStorage.setItem(LANG_STORAGE_KEY, queryLang);
        } catch {
          // Ignore storage write errors
        }
        return queryLang;
      }
    } catch {
      // Ignore URL parsing errors
    }

    if (/^\/en(\/|$)/.test(window.location.pathname)) {
      return 'en';
    }

    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'ru' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage access errors in restricted iframe environments
    }

    const browserLangs =
      Array.isArray(navigator.languages) && navigator.languages.length > 0
        ? navigator.languages
        : [navigator.language];
    const prefersRu = browserLangs.some((lang) => {
      if (!lang) return false;
      const lower = lang.toLowerCase();
      return RU_LANG_PREFIXES.some(
        (prefix) => lower === prefix || lower.startsWith(`${prefix}-`)
      );
    });
    return prefersRu ? 'ru' : 'en';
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

  if (typeof window !== 'undefined' && window.location.protocol !== 'file:') {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('lang');
      if (lng === 'en' && (url.pathname === '/' || url.pathname === '/index.html')) {
        url.pathname = '/en/';
      } else if (lng === 'ru' && /^\/en(\/|$)/.test(url.pathname)) {
        url.pathname = '/';
      }
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // Ignore history errors
    }
  }
}

export default i18n;
