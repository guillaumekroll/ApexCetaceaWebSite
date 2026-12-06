import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Booking() {
  const navigate = useNavigate();
  const { i18n } = useTranslation();
  const rawLang = i18n.language?.split('-')[0]; const lang = ['fr','en','es','de'].includes(rawLang) ? rawLang : 'fr';
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  const expPath = { fr: '/expeditions', en: '/en/expeditions', es: '/es/expediciones', de: '/de/expeditionen' };

  useEffect(() => {
    navigate(`${expPath[lang] || '/expeditions'}#reserver`, { replace: true });
  }, [navigate, lang]);

  return null;
}
