#!/usr/bin/env node
// Genera dist/<ruta>/index.html para cada ruta de la SPA.
//
// GitHub Pages no tiene reescrituras: sin este paso, /capibara6 se sirve con
// 404.html y código HTTP 404, y Google no indexa la página. Con un
// index.html por ruta, Pages responde 200 (tras redirigir /ruta a /ruta/).
//
// Cada copia lleva su URL canónica y, si la ruta la define aquí, su título y
// descripción, para buscadores y previsualizaciones que no ejecutan JS.
// Al cargar, react-helmet sustituye estas etiquetas (llevan data-rh).
//
// Los textos son los de la versión en inglés, que es la que renderiza
// Googlebot (navegador en inglés y sin preferencia guardada). Mantenerlos
// alineados con `seoTitle`/`seoDescription` de cada página.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://anachroni.co';
const DIST = new URL('../dist/', import.meta.url).pathname;

const ROUTES = {
  '/capibara6': {
    title: 'Capibara6: AI agents for business | Anachroni',
    description: 'AI agents for business that handle email, calendar, CRM, invoicing and WhatsApp from one chat. Deploy as SaaS, on-premise or hybrid. Request a demo.'
  },
  '/contact': {
    title: 'Try Capibara6 in your company | Anachroni',
    description: 'Request a Capibara6 demo with your own use case: AI agents for email, CRM, invoicing and WhatsApp, deployed as SaaS, on-premise or hybrid.'
  },
  '/models': null,
  '/architecture': null,
  '/alignment': null,
  '/sustainability': null,
  '/team': null,
  '/experimental-layers': null,
  '/legal/notice': null,
  '/legal/privacy': null
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function setAttr(html, selector, value) {
  // selector: fragmento único de la etiqueta, p. ej. 'property="og:url"'
  const re = new RegExp(`(<[^>]*${selector}[^>]*\\s(?:content|href)=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`no encuentro ${selector} en index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

const base = readFileSync(join(DIST, 'index.html'), 'utf8');

for (const [route, meta] of Object.entries(ROUTES)) {
  const url = `${SITE}${route}/`;
  let html = base;
  html = setAttr(html, 'rel="canonical"', url);
  html = setAttr(html, 'property="og:url"', url);
  html = setAttr(html, 'name="twitter:url"', url);
  if (meta) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
    html = setAttr(html, 'name="title"', meta.title);
    html = setAttr(html, 'name="description"', meta.description);
    html = setAttr(html, 'property="og:title"', meta.title);
    html = setAttr(html, 'property="og:description"', meta.description);
    html = setAttr(html, 'name="twitter:title"', meta.title);
    html = setAttr(html, 'name="twitter:description"', meta.description);
  }
  const dir = join(DIST, route);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

// 404.html: misma app (sirve rutas desconocidas), pero sin canónica de la portada.
writeFileSync(join(DIST, '404.html'), base.replace(/\s*<link data-rh="true" rel="canonical"[^>]*>/, ''));

console.log(`prerender: ${Object.keys(ROUTES).length} rutas + 404.html`);
