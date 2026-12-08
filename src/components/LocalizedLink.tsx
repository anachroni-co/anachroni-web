import React from 'react';
import { Link as RouterLink, LinkProps } from 'react-router-dom';
import { useLanguage, localizePath } from '../contexts/LanguageContext';

// <Link> que mantiene el idioma actual: en la versión inglesa, to="/team"
// lleva a /en/team. Los destinos externos o relativos se dejan tal cual.
export const Link = React.forwardRef<HTMLAnchorElement, LinkProps>(({ to, ...rest }, ref) => {
  const { language } = useLanguage();
  const target = typeof to === 'string' && to.startsWith('/') ? localizePath(to, language) : to;
  return <RouterLink ref={ref} to={target} {...rest} />;
});

Link.displayName = 'LocalizedLink';
