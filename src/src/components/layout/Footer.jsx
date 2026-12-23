import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usePath } from '../../paths';

export default function Footer() {
  const { t } = useTranslation();
  const path = usePath();
  const links = [
    ['expeditions', 'expeditions'], ['research', 'research'], ['observation', 'observation'], ['rescue', 'rescue'],
    ['education', 'education'], ['actu', 'whatsOn'], ['partners', 'partners'], ['members', 'members'],
    ['booking', 'booking'], ['contact', 'contact'], ['legal', 'legal'],
  ].map(([key, page]) => ({ key, to: path(page) }));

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
              <Link to={path('booking')} className="btn btn-primary btn-sm w-100 mb-2">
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
          <Link to={path('legal')} style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.8rem', textDecoration: 'none' }}>
            {t('footer.links.legal')}
          </Link>
        </div>
      </div>
    </footer>
  );
}
