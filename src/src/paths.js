import { useTranslation } from 'react-i18next';

// Adresse de chaque page dans chaque langue. Doit rester aligné avec les <Route> de App.jsx.
const PATHS = {
  expeditions: { fr: '/expeditions',      en: '/en/expeditions',      es: '/es/expediciones',     de: '/de/expeditionen' },
  research:    { fr: '/recherche',        en: '/en/research',         es: '/es/investigacion',    de: '/de/forschung' },
  rescue:      { fr: '/sauvetage',        en: '/en/rescue',           es: '/es/rescate',          de: '/de/rettung' },
  education:   { fr: '/sensibilisation',  en: '/en/education',        es: '/es/educacion',        de: '/de/bildung' },
  whatsOn:     { fr: '/actualites',       en: '/en/whats-on',         es: '/es/actualidad',       de: '/de/aktuelles' },
  partners:    { fr: '/partenaires',      en: '/en/partners',         es: '/es/socios',           de: '/de/partner' },
  members:     { fr: '/membres',          en: '/en/members',          es: '/es/miembros',         de: '/de/mitglieder' },
  booking:     { fr: '/reservation',      en: '/en/booking',          es: '/es/reservar',         de: '/de/buchen' },
  contact:     { fr: '/contact',          en: '/en/contact',          es: '/es/contacto',         de: '/de/kontakt' },
};

// const path = usePath();  path('contact')  →  '/de/kontakt' si le site est en allemand
export function usePath() {
  const { i18n } = useTranslation();
  const lang = i18n.language?.split('-')[0];
  return (page) => PATHS[page][lang] ?? PATHS[page].fr;
}
