import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usePath, translatePath } from '../../paths';

const PRESS_URL = 'https://drive.google.com/drive/folders/1USfIMhn2j4hDB4uXV_gYLDqFC6RQgfwG?usp=sharing';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const path = usePath();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [whatsOpen, setWhatsOpen] = useState(false);
  const whatsRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const lang = i18n.language;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Un clic sur un lien referme le menu
  const closeOnLink = (e) => {
    if (e.target.closest('a')) {
      setMenuOpen(false);
      setWhatsOpen(false);
    }
  };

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

  const switchLang = l => navigate(translatePath(location.pathname, l));

  const links = ['expeditions', 'research', 'observation', 'rescue', 'education'].map(key => ({ key, to: path(key) }));

  const whatsPages = [
    { key: 'news',     to: path('whatsOn') },
    { key: 'members',  to: path('members') },
    { key: 'partners', to: path('partners') },
  ];
  const whatsLinks = (style) => (
    <>
      {whatsPages.map(({ key, to }) => (
        <li key={key}><Link to={to} className="nav-link" style={style}>{t(`nav.links.${key}`)}</Link></li>
      ))}
      <li>
        <a href={PRESS_URL} target="_blank" rel="noopener noreferrer" className="nav-link" style={style}>
          {t('nav.links.press')}
        </a>
      </li>
    </>
  );

  return (
    <nav className={`navbar navbar-apex navbar-expand-xl${scrolled ? ' scrolled' : ''}`} onClick={closeOnLink}>
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand" to={path('home')}>
          <img src="/images/logo-white.png" alt="Apex Cetacea" />
        </Link>

        {/* CTA mobile (toujours visible) */}
        <Link
          to={path('booking')}
          className="btn btn-primary btn-sm d-xl-none ms-auto me-2"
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
                className={`nav-link${whatsPages.some(p => p.to === location.pathname) ? ' active' : ''}`}
                style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
              >
                What's On
                <span style={{ fontSize: '0.6rem', transition: 'transform 0.2s', display: 'inline-block', transform: whatsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
              </button>

              {/* Ordinateur : au clic */}
              {whatsOpen && (
                <ul className="d-none d-xl-block" style={{
                  position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)',
                  background: '#0d0d0d', border: '1px solid rgba(255,255,255,0.1)',
                  listStyle: 'none', padding: '0.5rem 0', margin: 0, minWidth: '160px', zIndex: 9999,
                }}>
                  {whatsLinks({ padding: '0.5rem 1.2rem', display: 'block' })}
                </ul>
              )}

              {/* Mobile : toujours visible */}
              <ul className="d-xl-none" style={{ listStyle: 'none', padding: '0 0 0 1rem', margin: 0 }}>
                {whatsLinks({ padding: '0.35rem 0' })}
              </ul>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            {/* Lang switcher */}
            <div className="d-flex align-items-center gap-1">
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
              to={path('booking')}
              className="btn btn-primary btn-sm ms-2 d-none d-xl-inline-flex"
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
