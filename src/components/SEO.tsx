import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { useLanguage, localizePath } from '../contexts/LanguageContext';

interface SEOProps {
  title: string;
  description: string;
  keywords: string[];
  lang?: string;
  image?: string;
  url?: string;
  type?: string;
  noindex?: boolean;
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords,
  lang,
  image = 'https://anachroni.co/LogoGuayT.png',
  url,
  type = 'website',
  noindex = false
}) => {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const pageLang = lang ?? language;
  // GitHub Pages sirve cada ruta desde <ruta>/index.html: las URLs llevan barra final.
  const abs = (path: string) => `https://anachroni.co${path === '/' ? '/' : path.replace(/\/?$/, '/')}`;
  const pageUrl = url ?? abs(pathname);
  const esUrl = abs(localizePath(pathname, 'es'));
  const enUrl = abs(localizePath(pathname, 'en'));
  const siteTitle = 'Anachroni';
  const fullTitle = title.includes(siteTitle) ? title : `${title} | ${siteTitle}`;

  return (
    <Helmet
      htmlAttributes={{ lang: pageLang }}
      link={[
        { rel: 'canonical', href: pageUrl },
        // Versiones por idioma; x-default = español (la raíz del sitio).
        { rel: 'alternate', hrefLang: 'es', href: esUrl },
        { rel: 'alternate', hrefLang: 'en', href: enUrl },
        { rel: 'alternate', hrefLang: 'x-default', href: esUrl }
      ]}
      title={fullTitle}
      meta={[
        {
          name: 'description',
          content: description,
        },
        {
          name: 'keywords',
          content: keywords.join(', '),
        },
        {
          name: 'robots',
          content: noindex ? 'noindex, nofollow' : 'index, follow',
        },
        {
          name: 'googlebot',
          content: noindex ? 'noindex, nofollow' : 'index, follow',
        },
        // Open Graph
        {
          property: 'og:title',
          content: fullTitle,
        },
        {
          property: 'og:description',
          content: description,
        },
        {
          property: 'og:type',
          content: type,
        },
        {
          property: 'og:url',
          content: pageUrl,
        },
        {
          property: 'og:image',
          content: image,
        },
        {
          property: 'og:site_name',
          content: 'Anachroni',
        },
        {
          property: 'og:locale',
          content: pageLang === 'es' ? 'es_ES' : 'en_US',
        },
        // Twitter
        {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          name: 'twitter:title',
          content: fullTitle,
        },
        {
          name: 'twitter:description',
          content: description,
        },
        {
          name: 'twitter:image',
          content: image,
        },
        {
          name: 'twitter:title',
          content: fullTitle,
        },
        {
          name: 'twitter:description',
          content: description,
        },
      ]}
    />
  );
};

export default SEO; 