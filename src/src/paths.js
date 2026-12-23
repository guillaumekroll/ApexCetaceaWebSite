import { useTranslation } from 'react-i18next';
import PAGES from './pages.json';

// pages.json : adresse, titre et description SEO de chaque page dans chaque langue.
// Sert au routage, aux liens, et à app.php / sitemap.php côté serveur.
export { PAGES };
export const LANGS = ['fr', 'en', 'es', 'de'];

export const langFromPath = pathname => pathname.match(/^\/(en|es|de)(?=\/|$)/)?.[1] ?? 'fr';

// const path = usePath();  path('contact')  →  '/de/kontakt' si le site est en allemand
export function usePath() {
  const { i18n } = useTranslation();
  return page => PAGES[page].path[i18n.language];
}

export const findPage = pathname =>
  Object.keys(PAGES).find(key => Object.values(PAGES[key].path).includes(pathname.replace(/(.)\/$/, '$1')));

// Même page dans une autre langue (les articles gardent le même identifiant dans toutes les langues)
export function translatePath(pathname, lang) {
  const page = findPage(pathname);
  if (page) return PAGES[page].path[lang];
  const news = PAGES.whatsOn.path;
  const base = `${news[langFromPath(pathname)]}/`;
  return pathname.startsWith(base) ? `${news[lang]}/${pathname.slice(base.length)}` : PAGES.home.path[lang];
}
