import { useEffect, useLayoutEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import ContentProvider from './content/ContentProvider';
import { PAGES, LANGS, findPage, langFromPath } from './paths';
import './i18n';
import './styles/custom.scss';

import Navbar          from './components/layout/Navbar';
import Footer          from './components/layout/Footer';

import Home            from './pages/Home';
import Expeditions     from './pages/Expeditions';
import Research        from './pages/Research';
import ObservationArea from './pages/ObservationArea';
import Rescue          from './pages/Rescue';
import Education       from './pages/Education';
import WhatsOn         from './pages/WhatsOn';
import Article         from './pages/Article';
import Partners        from './pages/Partners';
import Members         from './pages/Members';
import Booking         from './pages/Booking';
import Contact         from './pages/Contact';
import Legal           from './pages/Legal';
import NotFound        from './pages/NotFound';

// Composant de chaque page de pages.json
const COMPONENTS = {
  home: Home, expeditions: Expeditions, research: Research, observation: ObservationArea,
  rescue: Rescue, education: Education, whatsOn: WhatsOn, members: Members,
  partners: Partners, booking: Booking, contact: Contact, legal: Legal,
};

function AppLayout() {
  const { pathname, hash } = useLocation();
  const { i18n } = useTranslation();

  useLayoutEffect(() => {
    const lang = langFromPath(pathname);
    if (i18n.language !== lang) i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    const page = findPage(pathname);
    if (page) document.title = `${PAGES[page].title[lang]} | Apex Cetacea`;
  }, [pathname, i18n]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {Object.keys(COMPONENTS).flatMap(page => {
            const Page = COMPONENTS[page];
            return LANGS.map(lang => <Route key={page + lang} path={PAGES[page].path[lang]} element={<Page />} />);
          })}
          {LANGS.map(lang => <Route key={lang} path={`${PAGES.whatsOn.path[lang]}/:slug`} element={<Article />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ContentProvider>
        <AppLayout />
      </ContentProvider>
    </BrowserRouter>
  );
}
