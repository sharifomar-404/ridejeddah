import { createContext, useContext, useEffect, useState } from 'react';
import translations from '../i18n/translations';

const LanguageContext = createContext();
const STORAGE_KEY = 'ridejeddah-lang';

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // storage blocked: use English
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLanguage);

  useEffect(() => {
    // Arabic reads right-to-left, so the whole page flips
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // storage blocked: the language still works for this visit
    }
  }, [lang]);

  const toggleLanguage = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));

  // t('nav.cars') -> "Cars" or "السيارات"
  // t('home.headline', { price: 99 }) fills in {price}
  // t('common.cars', 5) calls the counting function with 5
  const t = (key, values) => {
    const text = key.split('.').reduce((obj, part) => obj?.[part], translations[lang]);
    if (typeof text === 'function') return text(values);
    if (typeof text !== 'string') return key; // missing key: show it so it is easy to spot
    if (!values) return text;
    return text.replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
