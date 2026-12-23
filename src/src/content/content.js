import { createContext, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import defaultContent from './default.json';

// Contenus gérés dans le back-office, une liste par module de public/api/inc/modules.php.
// default.json (contenu d'origine) s'affiche pendant le chargement et si l'API ne répond pas.
export { defaultContent };
export const ContentContext = createContext(defaultContent);

// const { stats, tr } = useContent();  tr(stat.label) → texte dans la langue courante, sinon en français
export function useContent() {
  const content = useContext(ContentContext);
  const { i18n } = useTranslation();
  return { ...content, tr: field => field?.[i18n.language] || field?.fr || '' };
}

// Miniature générée par le back-office ; les images d'origine du site n'en ont pas.
export const thumbnail = src => src.replace(/^(\/uploads\/[0-9a-f]{24})\.webp$/, '$1-thumb.webp');

// '2026-12-23' → « 23 décembre 2026 »
export const formatDate = (date, lang) =>
  new Date(`${date}T12:00:00`).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
