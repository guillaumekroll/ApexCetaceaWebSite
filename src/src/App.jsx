import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import ContentProvider from './content/ContentProvider';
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
import Partners        from './pages/Partners';
import Members         from './pages/Members';
import Booking         from './pages/Booking';
import Contact         from './pages/Contact';
import Legal           from './pages/Legal';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          {/* Français */}
          <Route path="/"                    element={<Home />} />
          <Route path="/expeditions"         element={<Expeditions />} />
          <Route path="/recherche"           element={<Research />} />
          <Route path="/zone-observation"    element={<ObservationArea />} />
          <Route path="/sauvetage"           element={<Rescue />} />
          <Route path="/sensibilisation"     element={<Education />} />
          <Route path="/actualites"           element={<WhatsOn />} />
          <Route path="/partenaires"          element={<Partners />} />
          <Route path="/membres"             element={<Members />} />
          <Route path="/reservation"         element={<Booking />} />
          <Route path="/contact"             element={<Contact />} />
          <Route path="/mentions-legales"    element={<Legal />} />

          {/* English */}
          <Route path="/en"                  element={<Home />} />
          <Route path="/en/expeditions"      element={<Expeditions />} />
          <Route path="/en/research"         element={<Research />} />
          <Route path="/en/observation-area" element={<ObservationArea />} />
          <Route path="/en/rescue"           element={<Rescue />} />
          <Route path="/en/education"        element={<Education />} />
          <Route path="/en/whats-on"          element={<WhatsOn />} />
          <Route path="/en/partners"          element={<Partners />} />
          <Route path="/en/members"          element={<Members />} />
          <Route path="/en/booking"          element={<Booking />} />
          <Route path="/en/contact"          element={<Contact />} />
          <Route path="/en/legal-notice"     element={<Legal />} />

          {/* Español */}
          <Route path="/es"                        element={<Home />} />
          <Route path="/es/expediciones"           element={<Expeditions />} />
          <Route path="/es/investigacion"          element={<Research />} />
          <Route path="/es/zona-observacion"       element={<ObservationArea />} />
          <Route path="/es/rescate"                element={<Rescue />} />
          <Route path="/es/educacion"              element={<Education />} />
          <Route path="/es/actualidad"             element={<WhatsOn />} />
          <Route path="/es/socios"                 element={<Partners />} />
          <Route path="/es/miembros"         element={<Members />} />
          <Route path="/es/reservar"               element={<Booking />} />
          <Route path="/es/contacto"               element={<Contact />} />
          <Route path="/es/aviso-legal"            element={<Legal />} />

          {/* Deutsch */}
          <Route path="/de"                        element={<Home />} />
          <Route path="/de/expeditionen"           element={<Expeditions />} />
          <Route path="/de/forschung"              element={<Research />} />
          <Route path="/de/beobachtungsgebiet"     element={<ObservationArea />} />
          <Route path="/de/rettung"                element={<Rescue />} />
          <Route path="/de/bildung"                element={<Education />} />
          <Route path="/de/aktuelles"              element={<WhatsOn />} />
          <Route path="/de/partner"                element={<Partners />} />
          <Route path="/de/mitglieder"       element={<Members />} />
          <Route path="/de/buchen"                 element={<Booking />} />
          <Route path="/de/kontakt"                element={<Contact />} />
          <Route path="/de/impressum"              element={<Legal />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ContentProvider>
        <AppLayout />
      </ContentProvider>
    </HashRouter>
  );
}
