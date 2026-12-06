import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [whatsOpen, setWhatsOpen] = useState(false);
  const whatsRef = useRef(null);
  const location = useLocation();
  const rawLang = i18n.language?.split('-')[0];
  const lang = ['fr', 'en', 'es', 'de'].includes(rawLang) ? rawLang : 'fr';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setWhatsOpen(false);
  }, [location]);

  // Fermer le dropdown si clic en dehors
  useEffect(() => {
    const handler = (e) => {
      if (whatsRef.current && !whatsRef.current.contains(e.target)) {
        setWhatsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const switchLang = (l) => {
    i18n.changeLanguage(l);
    const prefixMap = { fr: '/', en: '/en', es: '/es', de: '/de' };
    window.location.hash = prefixMap[l];
  };

  const prefix = lang === 'fr' ? '' : `/${lang}`;

  const linksMap = {
    fr: [
      { key: 'expeditions', to: '/expeditions' },
      { key: 'research',    to: '/recherche' },
      { key: 'observation', to: '/zone-observation' },
      { key: 'rescue',      to: '/sauvetage' },
      { key: 'education',   to: '/sensibilisation' },
      // { key: 'whatsOn',  to: '/actualites' }, // TODO: réactiver
    ],
    en: [
      { key: 'expeditions', to: '/en/expeditions' },
      { key: 'research',    to: '/en/research' },
      { key: 'observation', to: '/en/observation-area' },
      { key: 'rescue',      to: '/en/rescue' },
      { key: 'education',   to: '/en/education' },
      // { key: 'whatsOn',  to: '/en/whats-on' }, // TODO: réactiver
    ],
    es: [
      { key: 'expeditions', to: '/es/expediciones' },
      { key: 'research',    to: '/es/investigacion' },
      { key: 'observation', to: '/es/zona-observacion' },
      { key: 'rescue',      to: '/es/rescate' },
      { key: 'education',   to: '/es/educacion' },
      // { key: 'whatsOn',  to: '/es/actualidad' }, // TODO: réactiver
    ],
    de: [
      { key: 'expeditions', to: '/de/expeditionen' },
      { key: 'research',    to: '/de/forschung' },
      { key: 'observation', to: '/de/beobachtungsgebiet' },
      { key: 'rescue',      to: '/de/rettung' },
      { key: 'education',   to: '/de/bildung' },
      // { key: 'whatsOn',  to: '/de/aktuelles' }, // TODO: réactiver
    ],
  };
  const links = linksMap[lang] || linksMap.fr;

  const bookingPath  = { fr: '/reservation',  en: '/en/booking',  es: '/es/reservar',   de: '/de/buchen' };
  const whatsOnPath  = { fr: '/actualites',   en: '/en/whats-on', es: '/es/actualidad',  de: '/de/aktuelles' };
  const partnersPath = { fr: '/partenaires',  en: '/en/partners', es: '/es/socios',      de: '/de/partner' };

  return (
    <nav className={`navbar navbar-apex navbar-expand-lg${scrolled ? ' scrolled' : ''}`}>
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand" to={prefix || '/'}>
          <img src="/images/logo-white.png" alt="Apex Cetacea" />
        </Link>

        {/* CTA mobile (toujours visible) */}
        <Link
          to={bookingPath[lang] || '/reservation'}
          className="btn btn-primary btn-sm d-lg-none me-2"
          style={{ whiteSpace: 'nowrap' }}
        >
          {t('nav.cta')}
        </Link>

        {/* Hamburger */}
        <button
          className="navbar-toggler border-0 p-1"
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: 'block', width: '24px', height: '2px',
                backgroundColor: '#fff',
                transition: 'all 0.3s',
                transform: menuOpen
                  ? i === 0 ? 'translateY(7px) rotate(45deg)'
                  : i === 1 ? 'scaleX(0)'
                  : 'translateY(-7px) rotate(-45deg)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }} />
            ))}
          </span>
        </button>

        {/* Links */}
        <div className={`collapse navbar-collapse${menuOpen ? ' show' : ''}`}>
          <ul className="navbar-nav mx-auto">
            {links.map(({ key, to }) => (
              <li className="nav-item" key={key}>
                <Link
                  className={`nav-link${location.pathname === to ? ' active' : ''}`}
                  to={to}
                >
                  {t(`nav.links.${key}`)}
                </Link>
              </li>
            ))}

            {/* ── Dropdown What's On ── */}
            <li className="nav-item" ref={whatsRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setWhatsOpen(o => !o)}
                className={`nav-link${[whatsOnPath[lang], partnersPath[lang]].includes(location.pathname) ? ' active' : ''}`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
              >
                What's On
                <span style={{ fontSize: '0.6rem', transition: 'transform 0.2s', display: 'inline-block', transform: whatsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
              </button>

              {/* Desktop dropdown */}
              {whatsOpen && (
                <ul className="d-none d-lg-block" style={{
                  position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
                  background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.1)',
                  listStyle: 'none', padding: '0.5rem 0', margin: 0, minWidth: '160px', zIndex: 9999,
                }}>
                  <li>
                    <Link to={whatsOnPath[lang]} className="nav-link" style={{ padding: '0.5rem 1.2rem', display: 'block', whiteSpace: 'nowrap' }}>
                      Actu
                    </Link>
                  </li>
                  <li>
                    <Link to={partnersPath[lang]} className="nav-link" style={{ padding: '0.5rem 1.2rem', display: 'block', whiteSpace: 'nowrap' }}>
                      Partenaires
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://drive.google.com/drive/folders/1USfIMhn2j4hDB4uXV_gYLDqFC6RQgfwG?usp=sharing"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="nav-link"
                      style={{ padding: '0.5rem 1.2rem', display: 'block', whiteSpace: 'nowrap' }}
                    >
                      Dossier de presse
                    </a>
                  </li>
                </ul>
              )}

              {/* Mobile : toujours visible */}
              <ul className="d-lg-none" style={{ listStyle: 'none', padding: '0 0 0 1rem', margin: 0 }}>
                <li>
                  <Link to={whatsOnPath[lang]} className="nav-link" style={{ padding: '0.35rem 0' }}>Actu</Link>
                </li>
                <li>
                  <Link to={partnersPath[lang]} className="nav-link" style={{ padding: '0.35rem 0' }}>Partenaires</Link>
                </li>
                <li>
                  <a
                    href="https://drive.google.com/drive/folders/1USfIMhn2j4hDB4uXV_gYLDqFC6RQgfwG?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link"
                    style={{ padding: '0.35rem 0' }}
                  >
                    Dossier de presse
                  </a>
                </li>
              </ul>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            {/* Lang switcher */}
            <div className="d-flex align-items-center flex-wrap gap-1">
              {['fr', 'en', 'es', 'de'].map((l, i, arr) => (
                <span key={l} className="d-flex align-items-center">
                  <button className={`lang-btn${lang === l ? ' active' : ''}`} onClick={() => switchLang(l)}>
                    {l.toUpperCase()}
                  </button>
                  {i < arr.length - 1 && <span className="lang-separator">|</span>}
                </span>
              ))}
            </div>

            {/* CTA desktop */}
            <Link
              to={bookingPath[lang] || '/reservation'}
              className="btn btn-primary btn-sm ms-2 d-none d-lg-inline-flex"
              style={{ whiteSpace: 'nowrap' }}
            >
              {t('nav.cta')}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
