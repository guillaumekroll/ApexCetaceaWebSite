import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t, i18n } = useTranslation();
  const rawLang = i18n.language?.split('-')[0];
  const lang = ['fr', 'en', 'es', 'de'].includes(rawLang) ? rawLang : 'fr';

  const linksMap = {
    fr: [
      { key: 'expeditions', to: '/expeditions' },
      { key: 'research',    to: '/recherche' },
      { key: 'observation', to: '/zone-observation' },
      { key: 'rescue',      to: '/sauvetage' },
      { key: 'education',   to: '/sensibilisation' },
      { key: 'actu',        to: '/actualites' },
      { key: 'partners',    to: '/partenaires' },
      { key: 'members',     to: '/membres' },
      { key: 'booking',     to: '/reservation' },
      { key: 'contact',     to: '/contact' },
      { key: 'legal',       to: '/mentions-legales' },
    ],
    en: [
      { key: 'expeditions', to: '/en/expeditions' },
      { key: 'research',    to: '/en/research' },
      { key: 'observation', to: '/en/observation-area' },
      { key: 'rescue',      to: '/en/rescue' },
      { key: 'education',   to: '/en/education' },
      { key: 'actu',        to: '/en/whats-on' },
      { key: 'partners',    to: '/en/partners' },
      { key: 'members',     to: '/en/members' },
      { key: 'booking',     to: '/en/booking' },
      { key: 'contact',     to: '/en/contact' },
      { key: 'legal',       to: '/en/legal-notice' },
    ],
    es: [
      { key: 'expeditions', to: '/es/expediciones' },
      { key: 'research',    to: '/es/investigacion' },
      { key: 'observation', to: '/es/zona-observacion' },
      { key: 'rescue',      to: '/es/rescate' },
      { key: 'education',   to: '/es/educacion' },
      { key: 'actu',        to: '/es/actualidad' },
      { key: 'partners',    to: '/es/socios' },
      { key: 'members',     to: '/es/miembros' },
      { key: 'booking',     to: '/es/reservar' },
      { key: 'contact',     to: '/es/contacto' },
      { key: 'legal',       to: '/es/aviso-legal' },
    ],
    de: [
      { key: 'expeditions', to: '/de/expeditionen' },
      { key: 'research',    to: '/de/forschung' },
      { key: 'observation', to: '/de/beobachtungsgebiet' },
      { key: 'rescue',      to: '/de/rettung' },
      { key: 'education',   to: '/de/bildung' },
      { key: 'actu',        to: '/de/aktuelles' },
      { key: 'partners',    to: '/de/partner' },
      { key: 'members',     to: '/de/mitglieder' },
      { key: 'booking',     to: '/de/buchen' },
      { key: 'contact',     to: '/de/kontakt' },
      { key: 'legal',       to: '/de/impressum' },
    ],
  };
  const links = linksMap[lang] || linksMap.fr;

  const bookingPath = { fr: '/reservation', en: '/en/booking', es: '/es/reservar', de: '/de/buchen' };
  const legalPath = { fr: '/mentions-legales', en: '/en/legal-notice', es: '/es/aviso-legal', de: '/de/impressum' };
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  return (
    <footer className="footer">
      <div className="container">
        <div className="row gy-4">
          {/* Brand */}
          <div className="col-12 col-md-4">
            <div className="footer-brand">
              <img src="/images/logo.png" alt="Apex Cetacea" />
              <div className="footer-tagline mt-2">{t('footer.tagline')}</div>
            </div>
            <p className="mt-3" style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.35)', lineHeight: 1.6 }}>
              Association loi 1901<br />
              Port de Capbreton, France<br />
              <br />
              Association soutenue par le dispositif FSE + AMPLI
            </p>
          </div>

          {/* Links */}
          <div className="col-6 col-md-4 offset-md-1">
            <div className="footer-title">{t('footer.links.title')}</div>
            <ul className="footer-links">
              {links.map(({ key, to }) => (
                <li key={key}>
                  <Link to={to}>{t(`footer.links.${key}`)}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + CTA */}
          <div className="col-6 col-md-3">
            <div className="footer-title">{t('footer.social.title')}</div>
            <div className="d-flex flex-column gap-2">
              <a
                href="https://www.instagram.com/apexcetacea/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
                onMouseOver={e => e.target.style.color = '#fff'}
                onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >
                Instagram
              </a>
              <a
                href="https://www.linkedin.com/company/apex-cetacea/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', textDecoration: 'none' }}
                onMouseOver={e => e.target.style.color = '#fff'}
                onMouseOut={e => e.target.style.color = 'rgba(255,255,255,0.5)'}
              >
                LinkedIn
              </a>
            </div>

            <div className="mt-4">
              <Link to={bookingPath[lang] || '/reservation'} className="btn btn-primary btn-sm w-100 mb-2">
                {t('common.bookNow')}
              </Link>
              <a
                href="https://www.helloasso.com/associations/apex-cetacea/formulaires/1"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-sm w-100"
              >
                {t('common.donate')}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <span>{t('footer.copyright')}</span>
          <Link to={legalPath[lang] || '/mentions-legales'} style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textDecoration: 'none' }}>
            {t('footer.links.legal')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
