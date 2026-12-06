import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Research() {
  const { t, i18n } = useTranslation();
  const rawLang = i18n.language?.split('-')[0]; const lang = ['fr','en','es','de'].includes(rawLang) ? rawLang : 'fr';
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  const dataAxes       = t('research.data.axes',                  { returnObjects: true }) || [];
  const contributions  = t('research.partners.contributions',     { returnObjects: true }) || [];
  const partnersList   = t('research.partners.list',             { returnObjects: true }) || [];
  const statsItems     = t('research.results.stats.items',        { returnObjects: true }) || [];
  const pubItems       = t('research.results.publications.items', { returnObjects: true }) || [];
  const roles          = t('research.contribute.join.roles',      { returnObjects: true }) || [];

  const expPath = { fr: '/expeditions', en: '/en/expeditions', es: '/es/expediciones', de: '/de/expeditionen' };
  const obsPath = { fr: '/zone-observation', en: '/en/observation-area', es: '/es/zona-observacion', de: '/de/beobachtungsgebiet' };

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/research-hero.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 100%)' }} />
        <div className="container pb-5" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem,4.8vw,4rem)' }}>{t('research.hero.title')}</h1>
        </div>
      </section>

      {/* Mission */}
      <section className="section section-dark" style={{ overflow: 'hidden' }}>
        <div className="container">
          <div className="row align-items-stretch g-0">
            {/* Texte */}
            <div className="col-12 col-lg-7" style={{ padding: '3rem 3rem 3rem 0', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '2rem' }}>
                <h2 className="section-title mb-0">{t('research.mission.title')}</h2>
              </div>
              {t('research.mission.text').split('\n\n').map((para, i) => (
                <p key={i} style={{ color: 'rgba(255,255,255,0.75)', lineHeight: 1.9, fontSize: '1rem', marginBottom: '1.25rem' }}>
                  {para.trim()}
                </p>
              ))}
            </div>
            {/* Photo */}
            <div className="col-12 col-lg-5" style={{ minHeight: '420px', position: 'relative' }}>
              <img
                src="/images/research-objectif.png"
                alt="Globicéphale"
                style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%',
                  objectFit: 'cover', objectPosition: 'right',
                  display: 'block',
                }}
              />
              
            </div>
          </div>
        </div>
      </section>

      {/* Données collectées */}
      <section className="section section-mid">
        <div className="container">
          <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '3rem' }}>
            <h2 className="section-title mb-0">{t('research.data.title')}</h2>
          </div>
          <div className="row g-4">
            {dataAxes.map((axis, i) => {
              const images = [
                '/images/research-observation.png',
                '/images/research-photo-id.jpg',
                '/images/research-acoustique.png',
                '/images/research-comportement.png',
              ];
              return (
                <div key={axis.key || i} className="col-12 col-md-6">
                  <div style={{ height: '100%', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                    {/* Image */}
                    <div className="no-radius" style={{ position: 'relative', height: '392px', overflow: 'hidden', flexShrink: 0 }}>
                      <img
                        src={images[i]}
                        alt={axis.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', filter: 'brightness(1.2)' }}
                      />
                      {/* Content */}
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(17,17,17,0.9) 0%, transparent 20%)' }} />
                      <div style={{ position: 'absolute', bottom: '1.25rem', left: '1.25rem', fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fff', lineHeight: 1 }}>
                        {axis.title}
                      </div>
                    </div>
                    {/* Content */}
                    <div className="no-radius" style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', flex: 1, borderTop: '2px solid rgba(0,180,216,0.4)' }}>
                      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: 0 }}>
                        {axis.text}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partenaires & contributions */}
      <section className="section section-dark">
        <div className="container">
          <div className="row g-5 align-items-start mb-5">
            <div className="col-12 col-lg-7">
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
                <h2 className="section-title mb-0">{t('research.partners.title')}</h2>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                {t('research.partners.text')}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {contributions.map((item, i) => (
                  <li key={i} style={{ display: 'flex', gap: '0.75rem', color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>
                    <span style={{ color: '#00b4d8', flexShrink: 0 }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-12 col-lg-5 d-flex align-items-center">
              <Link to={obsPath[lang]} className="btn btn-outline-light btn-sm">
                {t('research.partners.ctaObs')} →
              </Link>
            </div>
          </div>

          {/* Partner tags */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {partnersList.map((name, i) => (
              <span key={i} style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                border: '1px solid rgba(0,180,216,0.35)',
                padding: '0.5rem 1.1rem',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 600,
                fontSize: '0.95rem',
                letterSpacing: '0.04em',
                color: 'rgba(255,255,255,0.8)',
                background: 'rgba(0,180,216,0.06)',
              }}>
                <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#00b4d8', flexShrink: 0 }} />
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Résultats & publications */}
      <section className="section section-mid">
        <div className="container">
          <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '5rem' }}>
            <h2 className="section-title mb-0">{t('research.results.title')}</h2>
          </div>

          {/* Stats */}
          <div className="row g-5 mb-5">
            {statsItems.map((s, i) => (
              <div key={i} className="col-6 col-md-3 text-center" style={{ padding: '1.5rem 1rem' }}>
                <div className="stat-number">{s.value}</div>
                <div className="stat-label mt-2">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="row g-5">
            <div className="col-12">
              <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.15rem', textTransform: 'uppercase', color: '#00b4d8', marginBottom: '1.5rem' }}>
                {t('research.results.publications.title')}
              </h3>
              <div style={{ borderLeft: '2px solid rgba(0,180,216,0.3)', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                {pubItems.map((item, i) => (
                  <p key={i} style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', lineHeight: 1.8, margin: 0, fontStyle: 'italic' }}>
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appel à participation */}
      <section className="section section-dark">
        <div className="container">
          <div className="row g-5">
            <div className="col-12 col-md-6">
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '1.5rem' }}>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.4rem', textTransform: 'uppercase', color: '#fff', marginBottom: '0.75rem' }}>
                  {t('research.contribute.citizen.title')}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: 0 }}>
                  {t('research.contribute.citizen.text')}
                </p>
              </div>
            </div>
            <div className="col-12 col-md-6">
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '1.5rem' }}>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.4rem', textTransform: 'uppercase', color: '#fff', marginBottom: '0.75rem' }}>
                  {t('research.contribute.join.title')}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
                  {t('research.contribute.join.intro')}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {roles.map((role, i) => (
                    <li key={i} style={{ display: 'flex', gap: '0.75rem', color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem' }}>
                      <span style={{ color: '#00b4d8', flexShrink: 0 }}>•</span>
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-12">
              <div style={{ background: 'rgba(0,180,216,0.06)', border: '1px solid rgba(0,180,216,0.2)', padding: '2rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.4rem', textTransform: 'uppercase', color: '#fff', marginBottom: '0.25rem' }}>
                    {t('research.contribute.cta.title')}
                  </h4>
                  <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: 0, fontSize: '0.9rem' }}>
                    {t('research.contribute.cta.text')}
                  </p>
                </div>
                <div className="d-flex flex-column flex-sm-row gap-2">
                  <Link to={`${prefix}/contact`} className="btn btn-primary">{t('research.contribute.cta.ctaContact')}</Link>
                  <Link to={`${expPath[lang]}#reserver`} className="btn btn-outline-light">{t('research.contribute.cta.ctaBook')}</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
