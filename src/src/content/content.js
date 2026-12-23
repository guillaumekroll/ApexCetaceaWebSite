import { createContext, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import defaultContent from './default.json';

// Contenus gérés dans le back-office : { stats, partners, members }.
// default.json (contenu d'origine) s'affiche pendant le chargement et si l'API ne répond pas.
export { defaultContent };
export const ContentContext = createContext(defaultContent);

// const { stats, tr } = useContent();  tr(stat.label) → texte dans la langue courante, sinon en français
export function useContent() {
  const content = useContext(ContentContext);
  const { i18n } = useTranslation();
  const lang = i18n.language?.split('-')[0];
  return { ...content, tr: field => field?.[lang] || field?.fr || '' };
}

// Miniature générée par le back-office ; les images d'origine du site n'en ont pas.
export const thumbnail = src => src.replace(/^(\/uploads\/[0-9a-f]{24})\.webp$/, '$1-thumb.webp');
