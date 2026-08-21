import React, { createContext, useContext, useState, useEffect } from 'react';
import { SupportedLanguage, ALL_LANGUAGES, LanguageInfo, getLanguageInfo } from './languages';
import { TRANSLATIONS, TranslationSchema, getTranslation } from './translations';

interface LanguageContextType {
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  languageInfo: LanguageInfo;
  t: (keyPath: string, fallback?: string) => string;
  translations: TranslationSchema;
  isIndic: boolean;
}

const STORAGE_KEY = 'virasat_ai_language';

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<SupportedLanguage>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && ALL_LANGUAGES.some(l => l.code === saved)) {
        return saved as SupportedLanguage;
      }
    } catch {
      // Ignore localStorage errors
    }
    return 'en';
  });

  const setLanguage = (lang: SupportedLanguage) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    // Update HTML lang attribute for accessibility and screen readers
    document.documentElement.lang = language;
  }, [language]);

  const languageInfo = getLanguageInfo(language);
  const translations = getTranslation(language);
  const isIndic = language !== 'en';

  const t = (keyPath: string, fallback?: string): string => {
    try {
      const parts = keyPath.split('.');
      let current: any = translations;
      for (const part of parts) {
        if (current && typeof current === 'object' && part in current) {
          current = current[part];
        } else {
          // Fallback to English translation
          let enCurrent: any = TRANSLATIONS.en;
          for (const enPart of parts) {
            if (enCurrent && typeof enCurrent === 'object' && enPart in enCurrent) {
              enCurrent = enCurrent[enPart];
            } else {
              return fallback || keyPath;
            }
          }
          return typeof enCurrent === 'string' ? enCurrent : (fallback || keyPath);
        }
      }
      return typeof current === 'string' ? current : (fallback || keyPath);
    } catch {
      return fallback || keyPath;
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        languageInfo,
        t,
        translations,
        isIndic,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
