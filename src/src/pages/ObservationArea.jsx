import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function ObservationArea() {
  const { t, i18n } = useTranslation();
  const rawLang = i18n.language?.split('-')[0]; const lang = ['fr','en','es','de'].includes(rawLang) ? rawLang : 'fr';
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  const geologyStats = t('observation.why.geology.stats', { returnObjects: true });
  const magnetReasons = t('observation.why.magnet.reasons', { returnObjects: true });
  const species = t('observation.species.items', { returnObjects: true });
  const scienceItems = t('observation.science.items', { returnObjects: true });

  const frequencyColor = (f) => {
    if (f === 'Fréquent' || f === 'Frequent') return '#00b4d8';
    if (f === 'Régulier' || f === 'Regular') return 'rgba(0,180,216,0.6)';
    return 'rgba(255,255,255,0.3)';
  };

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/observation-hero.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 60%, transparent 100%)' }} />


        <div className="container pb-5" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem,4vw,3.2rem)', marginBottom: '0.5rem' }}>
            {t('observation.hero.title')}
          </h1>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontSize: '1.3rem', color: '#00b4d8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
            {t('observation.hero.subtitle')}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '680px', lineHeight: 1.8, fontSize: '1rem', marginBottom: 0 }}>
            {t('observation.hero.description')}
          </p>
        </div>
      </section>

      {/* Pourquoi ce lieu est spécial — 50/50 image + texte */}
      <section className="section section-dark">
        <div className="container">
          <div className="row align-items-stretch g-5">

            {/* Carte / image */}
            <div className="col-12 col-lg-5 order-lg-2" style={{ minHeight: '400px', position: 'relative' }}>
              <img
                src="/images/gouf-map.jpg"
                alt="Carte du Gouf de Capbreton"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={e => { e.target.style.display = 'none'; }}
              />
            </div>

            {/* Texte */}
            <div className="col-12 col-lg-7 order-lg-1">
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '3rem' }}>
                <h2 className="section-title mb-0">{t('observation.why.title')}</h2>
              </div>

              {/* Géologie */}
              <div style={{ marginBottom: '2.5rem' }}>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.3rem', textTransform: 'uppercase', color: '#00b4d8', marginBottom: '1rem' }}>
                  {t('observation.why.geology.title')}
                </h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {geologyStats.map((stat, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '0.4rem' }}>
                      <span style={{ color: '#00b4d8', flexShrink: 0 }}>—</span>
                      {stat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Aimant à cétacés */}
              <div>
                <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.3rem', textTransform: 'uppercase', color: '#00b4d8', marginBottom: '0.5rem' }}>
                  {t('observation.why.magnet.title')}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  {t('observation.why.magnet.intro')}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem' }}>
                  {magnetReasons.map((r, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.7, fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                      <span style={{ color: '#00b4d8', flexShrink: 0 }}>—</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Espèces */}
      <section className="section section-mid">
        <div className="container">
          <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '3rem' }}>
            <h2 className="section-title mb-0">{t('observation.species.title')}</h2>
          </div>
          <div className="row g-3">
            {species.map((sp, i) => (
              <div key={i} className="col-12 col-sm-6 col-md-4">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', padding: '1rem 1.25rem', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: '1.1rem', textTransform: 'uppercase', color: '#fff', letterSpacing: '0.03em' }}>
                    {sp.name}
                  </span>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: frequencyColor(sp.frequency), flexShrink: 0 }}>
                    {sp.frequency}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Un terrain précieux pour la science */}
      <section className="section section-dark">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-7">
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
                <h2 className="section-title mb-0">{t('observation.science.title')}</h2>
              </div>
              <p style={{ marginBottom: '0.75rem', fontSize: '0.9rem' }}>
                {t('observation.science.intro')}
              </p>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.5rem' }}>
                {scienceItems.map((item, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.8, fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                    <span style={{ color: '#00b4d8', flexShrink: 0 }}>—</span>
                    {item}
                  </li>
                ))}
              </ul>
              <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.8, marginTop: '1.5rem', marginBottom: 0 }}>
                {t('observation.science.text')}
              </p>
            </div>

            <div className="col-12 col-lg-5 text-lg-center">
              <Link to={`${prefix}/expeditions#reserver`} className="btn btn-primary btn-lg">
                {t('observation.science.cta')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
