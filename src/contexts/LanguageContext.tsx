import React, { createContext, useContext, useCallback, ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export type Language = 'en' | 'es';

// El idioma lo decide la URL: español en la raíz (/capibara6) e inglés con
// prefijo (/en/capibara6). Así cada idioma tiene su propia URL indexable y
// Google puede relacionarlas con hreflang. No se detecta por navegador ni por
// geolocalización: Googlebot rastrea en inglés y vería siempre una sola versión.
export const EN_PREFIX = '/en';

export const languageFromPath = (pathname: string): Language =>
  pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? 'en' : 'es';

/** Quita el prefijo de idioma: "/en/team" → "/team", "/en" → "/". */
export const stripLocale = (pathname: string): string => {
  if (languageFromPath(pathname) !== 'en') return pathname || '/';
  const rest = pathname.slice(EN_PREFIX.length);
  return rest === '' ? '/' : rest;
};

/** Ruta interna en el idioma dado: ("/team", "en") → "/en/team". */
export const localizePath = (path: string, lang: Language): string => {
  const base = stripLocale(path);
  if (lang === 'es') return base;
  return base === '/' ? `${EN_PREFIX}/` : `${EN_PREFIX}${base}`;
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  /** Misma página en el otro idioma (para el selector). */
  alternatePath: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const language = languageFromPath(pathname);
  const other: Language = language === 'en' ? 'es' : 'en';
  const alternatePath = localizePath(pathname, other);

  const setLanguage = useCallback((lang: Language) => {
    if (lang !== language) navigate(localizePath(pathname, lang) + search + hash);
  }, [language, navigate, pathname, search, hash]);

  const toggleLanguage = useCallback(() => setLanguage(other), [other, setLanguage]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, alternatePath }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
