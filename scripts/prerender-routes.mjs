#!/usr/bin/env node
// Genera un index.html por ruta e idioma, y el sitemap.
//
// GitHub Pages no tiene reescrituras: sin este paso, /capibara6 se sirve con
// 404.html y código HTTP 404, y Google no indexa la página. Con un
// index.html por ruta, Pages responde 200 (tras redirigir /ruta a /ruta/).
//
// Idiomas: español en la raíz (/capibara6/) e inglés con prefijo
// (/en/capibara6/). Cada copia lleva su <html lang>, su canónica y los
// hreflang es/en/x-default; si la ruta los define aquí, también título y
// descripción en su idioma, para buscadores y previsualizaciones que no
// ejecutan JS. Al cargar, react-helmet sustituye estas etiquetas (data-rh).
//
// Mantener los textos alineados con el <SEO> de cada página.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://anachroni.co';
const DIST = new URL('../dist/', import.meta.url).pathname;
const TODAY = new Date().toISOString().slice(0, 10);

const ROUTES = {
  '/': {
    es: {
      title: 'Anachroni: modelos de IA a medida y agentes de IA para empresas',
      description: 'Anachroni diseña modelos de IA para tareas concretas. Capibara6: agentes de IA para empresas. CapibaraGPT: nuestro modelo fundacional open source.'
    },
    en: {
      title: 'Anachroni: custom AI models and AI agents for business',
      description: 'Anachroni designs AI models for specific tasks. Capibara6: AI agents for business. CapibaraGPT: our open-source foundation model.'
    },
    priority: '1.0'
  },
  '/capibara6': {
    es: {
      title: 'Capibara6: agentes de IA para empresas | Anachroni',
      description: 'Agentes de IA para empresas que gestionan correo, agenda, CRM, facturación con VeriFactu y WhatsApp desde un solo chat. SaaS, on-premise o híbrido.'
    },
    en: {
      title: 'Capibara6: AI agents for business | Anachroni',
      description: 'AI agents for business that handle email, calendar, CRM, invoicing and WhatsApp from one chat. Deploy as SaaS, on-premise or hybrid. Request a demo.'
    },
    priority: '0.9'
  },
  '/contact': {
    es: {
      title: 'Prueba Capibara6 en tu empresa | Anachroni',
      description: 'Solicita una demo de Capibara6 con tu propio caso de uso: agentes de IA para correo, CRM, facturación y WhatsApp, en SaaS, on-premise o híbrido.'
    },
    en: {
      title: 'Try Capibara6 in your company | Anachroni',
      description: 'Request a Capibara6 demo with your own use case: AI agents for email, CRM, invoicing and WhatsApp, deployed as SaaS, on-premise or hybrid.'
    },
    priority: '0.8'
  },
  '/hybrid-computing': {
    es: {
      title: 'Computación híbrida IA-cuántica: QMamba-R | Anachroni',
      description: 'Nuestra línea de I+D en computación híbrida une HPC, IA y procesadores cuánticos. QMamba-R: modelos de espacio de estados y una QPU de átomos neutros para la fusión.'
    },
    en: {
      title: 'Hybrid quantum AI computing: QMamba-R | Anachroni',
      description: 'Our hybrid computing R&D line combines HPC, AI and quantum processors. QMamba-R: state-space models and a neutral-atom QPU for plasma stability in fusion.'
    },
    priority: '0.7'
  },
  '/models': { priority: '0.8' },
  '/architecture': { priority: '0.6' },
  '/alignment': { priority: '0.6' },
  '/sustainability': { priority: '0.6' },
  '/team': { priority: '0.6' },
  '/experimental-layers': { priority: '0.5' },
  '/legal/notice': { priority: '0.2' },
  '/legal/privacy': { priority: '0.2' }
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const pathFor = (route, lang) => (lang === 'es' ? route : route === '/' ? '/en' : `/en${route}`);
const urlFor = (route, lang) => `${SITE}${pathFor(route, lang).replace(/\/?$/, '/')}`;

function setAttr(html, selector, value) {
  // selector: fragmento único de la etiqueta, p. ej. 'property="og:url"'
  const re = new RegExp(`(<[^>]*${selector}[^>]*\\s(?:content|href)=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`no encuentro ${selector} en index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

const base = readFileSync(join(DIST, 'index.html'), 'utf8');

function render(route, lang) {
  const url = urlFor(route, lang);
  let html = base.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`);
  html = setAttr(html, 'rel="canonical"', url);
  html = setAttr(html, 'hreflang="es"', urlFor(route, 'es'));
  html = setAttr(html, 'hreflang="en"', urlFor(route, 'en'));
  html = setAttr(html, 'hreflang="x-default"', urlFor(route, 'es'));
  html = setAttr(html, 'property="og:url"', url);
  html = setAttr(html, 'name="twitter:url"', url);
  html = setAttr(html, 'property="og:locale"', lang === 'es' ? 'es_ES' : 'en_US');
  html = setAttr(html, 'property="og:locale:alternate"', lang === 'es' ? 'en_US' : 'es_ES');
  const meta = ROUTES[route][lang];
  if (meta) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
    for (const sel of ['name="title"', 'property="og:title"', 'name="twitter:title"']) {
      html = setAttr(html, sel, meta.title);
    }
    for (const sel of ['name="description"', 'property="og:description"', 'name="twitter:description"']) {
      html = setAttr(html, sel, meta.description);
    }
  }
  return html;
}

let pages = 0;
for (const route of Object.keys(ROUTES)) {
  for (const lang of ['es', 'en']) {
    const dir = join(DIST, pathFor(route, lang));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), render(route, lang));
    pages++;
  }
}

// 404.html: misma app (sirve rutas desconocidas), sin canónica ni hreflang.
writeFileSync(
  join(DIST, '404.html'),
  base.replace(/\s*<link data-rh="true" rel="(?:canonical|alternate)"[^>]*>/g, '')
);

// sitemap.xml: cada URL con sus alternativas de idioma.
const alternates = (route) => ['es', 'en']
  .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${urlFor(route, l)}" />`)
  .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${urlFor(route, 'es')}" />`)
  .join('\n');
const entries = Object.entries(ROUTES).flatMap(([route, { priority }]) => ['es', 'en'].map((lang) => `  <url>
    <loc>${urlFor(route, lang)}</loc>
    <lastmod>${TODAY}</lastmod>
    <priority>${priority}</priority>
${alternates(route)}
  </url>`));
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`);

console.log(`prerender: ${pages} páginas (es + en), 404.html y sitemap.xml`);
