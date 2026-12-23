import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { LANGS, langFromPath } from './paths';
import fr from './locales/fr.json';
import en from './locales/en.json';
import es from './locales/es.json';
import de from './locales/de.json';

// La langue vient de l'adresse (/en/..., /es/..., /de/..., sinon français) : voir AppLayout dans App.jsx.
i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      es: { translation: es },
      de: { translation: de },
    },
    lng: langFromPath(window.location.pathname),
    fallbackLng: 'fr',
    supportedLngs: LANGS,
    interpolation: { escapeValue: false },
  });

export default i18n;
