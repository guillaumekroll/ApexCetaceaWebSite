import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Rescue() {
  const { t, i18n } = useTranslation();
  const rawLang = i18n.language?.split('-')[0]; const lang = ['fr','en','es','de'].includes(rawLang) ? rawLang : 'fr';
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  const rescueStats    = t('rescue.stats.items',          { returnObjects: true }) || [];
  const certifications = t('rescue.certifications.items', { returnObjects: true }) || [];
  const interventions  = t('rescue.interventions.items',  { returnObjects: true }) || [];
  const trainingItems  = t('rescue.training.items',       { returnObjects: true }) || [];
  const partners       = t('rescue.network.partners',     { returnObjects: true }) || [];

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/rescue-hero.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 100%)' }} />
        <div className="container pb-5" style={{ position: 'relative', zIndex: 1 }}>
          
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem,4.8vw,4rem)' }}>{t('rescue.hero.title')}</h1>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontSize: '1.3rem', color: '#00b4d8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
            {t('rescue.hero.subtitle')}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1rem', maxWidth: '620px', lineHeight: 1.75 }}>{t('rescue.hero.description')}</p>
        </div>
      </section>

      {/* Stats */}
      <section className="section section-dark" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <div className="container">
          <div className="row g-3 text-center">
            {rescueStats.map((s, i) => (
              <div key={i} className="col-6 col-sm-3">
                <div className="stat-number">{s.value}</div>
                <div className="stat-label mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section section-mid">
        <div className="container">
          
          <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '3rem' }}>
            <h2 className="section-title mb-0">{t('rescue.certifications.title')}</h2>
          </div>
          <div className="row g-4">
            {certifications.map((item, i) => (
              <div key={i} className="col-12 col-md-6">
                <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '4px', padding: '2rem', height: '100%' }}>
                  <div style={{ color: '#00d4ff', fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginBottom: '0.75rem' }}>{item.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, fontSize: '0.9rem', margin: 0 }}>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
          {t('rescue.certifications.note') && (
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.85rem', marginTop: '2rem', fontStyle: 'italic' }}>{t('rescue.certifications.note')}</p>
          )}
        </div>
      </section>

      {/* Interventions */}
      <section className="section section-dark">
        <div className="container">
          <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '3rem' }}>
            <h2 className="section-title mb-0">{t('rescue.interventions.title')}</h2>
          </div>
          {(() => {
              const images = [
                '/images/rescue-intervention-1.png',
                '/images/rescue-intervention-2.jpg',
                '/images/rescue-intervention-3.png',
                '/images/rescue-intervention-4.png',
              ];
              return (
                <div className="row g-4">
                  {interventions.map((item, i) => (
                    <div key={i} className="col-12 col-md-6">
                      <div style={{ height: '100%', display: 'flex', flexDirection: 'column', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                        {/* Image */}
                        <div className="no-radius" style={{ position: 'relative', height: '360px', overflow: 'hidden', flexShrink: 0 }}>
                          <img
                            src={images[i]}
                            alt={item.title}
                            loading="lazy"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                          {/* Numéro */}
                          <div className="badge-round" style={{ position: 'absolute', top: '1.25rem', left: '1.25rem', width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(0,212,255,0.15)', border: '1px solid rgba(0,212,255,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00d4ff', fontWeight: 700, fontSize: '0.8rem' }}>
                            {String(i + 1).padStart(2, '0')}
                          </div>
                        </div>
                        {/* Content */}
                        <div className="no-radius" style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', flex: 1, borderTop: '2px solid rgba(0,180,216,0.4)' }}>
                          <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: '1.4rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#fff', marginBottom: '0.75rem' }}>{item.title}</h3>
                          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: 0 }}>{item.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
        </div>
      </section>

      {/* Training */}
      <section className="section section-mid">
        <div className="container">
          <div className="row g-5 align-items-stretch">
            <div className="col-12 col-lg-6" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1rem' }}>
                <h2 className="section-title mb-0">{t('rescue.training.title')}</h2>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '1.5rem' }}>{t('rescue.training.intro')}</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {trainingItems.map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem' }}>
                    <span style={{ color: '#00d4ff', marginTop: '0.15rem', flexShrink: 0 }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginTop: '1.25rem', lineHeight: 1.7 }}>{t('rescue.training.text')}</p>
            </div>
            <div className="col-12 col-lg-6" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/images/rescue-training.jpeg" alt="Entraînements sauvetage" loading="lazy" style={{ width: '100%', maxHeight: '700px', objectFit: 'contain', display: 'block', borderRadius: '30px' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Network */}
      <section className="section section-dark">
        <div className="container">
          <div className="row g-5 align-items-start">
            <div className="col-12 col-lg-7">
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1rem' }}>
                <h2 className="section-title mb-0">{t('rescue.network.title')}</h2>
              </div>
              <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '2rem' }}>{t('rescue.network.intro')}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {partners.map((p, i) => (
                  <span key={i} style={{ background: 'rgba(0,212,255,0.1)', border: '1px solid rgba(0,212,255,0.25)', borderRadius: '2px', padding: '0.4rem 1rem', color: '#00d4ff', fontSize: '0.85rem', fontWeight: 500 }}>
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <div className="col-12 col-lg-5">
              <p style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8, fontSize: '0.95rem' }}>{t('rescue.network.text')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section section-bg" style={{ backgroundImage: 'url(/images/waves-bg.jpg)', padding: '8rem 0' }}>
        <div className="container text-center">
          <h2 className="section-title mb-5" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>{t('rescue.cta')}</h2>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <a href="https://www.helloasso.com/associations/apex-cetacea/formulaires/1" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              {t('common.donate')}
            </a>
            <Link to={`${prefix}/contact`} className="btn btn-outline-light" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
              {t('research.contribute.cta.ctaContact')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
