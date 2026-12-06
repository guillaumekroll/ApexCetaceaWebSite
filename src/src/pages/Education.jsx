import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Education() {
  const { t, i18n } = useTranslation();
  const rawLang = i18n.language?.split('-')[0]; const lang = ['fr','en','es','de'].includes(rawLang) ? rawLang : 'fr';
  const prefix = lang === 'fr' ? '' : `/${lang}`;

  const actions = t('education.actions.items', { returnObjects: true });
  const objectives = t('education.objectives.items', { returnObjects: true });
  const slides = t('education.carousel.slides', { returnObjects: true }) || [];
  const [lightbox, setLightbox] = useState(null); // index ou null

  return (
    <>
      {/* Hero */}
      <section className="page-hero">
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/education-hero.jpg)', backgroundSize: 'cover', backgroundPosition: 'top' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 60%, transparent 100%)' }} />

        {/* Texte visible uniquement sur desktop */}
        <div className="container pb-5 d-none d-md-block" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem,4vw,3.2rem)', marginBottom: '0.5rem' }}>
            {t('education.hero.title')}
          </h1>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontSize: '1.3rem', color: '#00b4d8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
            {t('education.hero.subtitle')}
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '680px', lineHeight: 1.8, fontSize: '1rem', marginBottom: 0 }}>
            {t('education.hero.description')}
          </p>
        </div>
      </section>

      {/* Titre/sous-titre sous le hero — mobile uniquement */}
      <div className="container d-md-none" style={{ padding: '1.5rem 1rem 0' }}>
        <h1 className="section-title" style={{ fontSize: 'clamp(1.6rem,4vw,3.2rem)', marginBottom: '0.5rem' }}>
          {t('education.hero.title')}
        </h1>
        <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 400, fontSize: '1.3rem', color: '#00b4d8', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
          {t('education.hero.subtitle')}
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', maxWidth: '680px', lineHeight: 1.8, fontSize: '1rem', marginBottom: 0 }}>
          {t('education.hero.description')}
        </p>
      </div>

      {/* Nos actions concrètes */}
      <section id="actions" className="section section-dark">
        <div className="container">
          <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '3rem' }}>
            <h2 className="section-title mb-0">{t('education.actions.title')}</h2>
          </div>
          <div className="row g-4">
            {actions.map((item, i) => (
              <div key={i} className="col-12 col-md-6">
                <div style={{
                  height: '100%',
                  display: 'flex', flexDirection: 'column',
                  padding: '2rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.07)',
                  borderTop: '3px solid #00b4d8',
                  borderRadius: '30px',
                }}>
                  {/* Audience tag */}
                  <span style={{
                    display: 'inline-block',
                    fontSize: '0.65rem', fontWeight: 700, letterSpacing: '0.15em',
                    textTransform: 'uppercase', color: '#00b4d8',
                    marginBottom: '0.75rem',
                  }}>
                    {item.audience}
                  </span>
                  {/* Titre */}
                  <h3 style={{
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 700, fontSize: '1.5rem',
                    textTransform: 'uppercase', color: '#fff',
                    lineHeight: 1.2, marginBottom: '1rem',
                  }}>
                    {item.title}
                  </h3>
                  {/* Séparateur */}
                  <div style={{ width: '100%', height: '2px', background: 'rgba(0,180,216,0.35)', marginBottom: '1rem' }} />
                  {/* Texte */}
                  <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem', lineHeight: 1.8, marginBottom: 0, flex: 1 }}>
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos objectifs */}
      <section className="section section-mid">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-5">
              <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3/4' }}>
                <img
                  src="/images/education-objectifs.jpg"
                  alt={t('education.objectives.title')}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(17,17,17,0.5) 0%, transparent 60%)' }} />
              </div>
            </div>
            <div className="col-12 col-lg-7">
              <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
                <h2 className="section-title mb-0">{t('education.objectives.title')}</h2>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {objectives.map((obj, i) => (
                  <li key={i} style={{
                    display: 'flex', alignItems: 'baseline', gap: '1rem',
                    padding: '1rem 0',
                    borderBottom: i < objectives.length - 1 ? '1px solid rgba(255,255,255,0.07)' : 'none',
                    color: 'rgba(255,255,255,0.8)', fontSize: '1rem', lineHeight: 1.7,
                  }}>
                    <span style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 900, fontSize: '2rem',
                      color: '#00b4d8', lineHeight: 1, flexShrink: 0, width: '2.5rem',
                    }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {obj}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Galerie photo */}
      {slides.length > 0 && (
        <section className="section section-dark" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
          <div className="container">
            <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '2rem' }}>
              <h2 className="section-title mb-0">{t('education.carousel.title')}</h2>
            </div>
            {/* Grille */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '0.75rem' }}>
              {slides.map((slide, i) => (
                <div
                  key={i}
                  onClick={() => setLightbox(i)}
                  style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden', borderRadius: '10px', cursor: 'zoom-in', background: '#111' }}
                >
                  <img
                    src={slide.src}
                    alt={slide.caption}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                  />
                  {slide.caption && (
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0.5rem 0.75rem', background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)', color: 'rgba(255,255,255,0.85)', fontSize: '0.8rem' }}>
                      {slide.caption}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Lightbox */}
          {lightbox !== null && (
            <div
              onClick={() => setLightbox(null)}
              style={{ position: 'fixed', inset: 0, zIndex: 9999, background: 'rgba(0,0,0,0.92)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
            >
              {/* Prev */}
              <button
                onClick={e => { e.stopPropagation(); setLightbox(i => (i - 1 + slides.length) % slides.length); }}
                style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', width: '48px', height: '48px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>‹</button>
              {/* Image */}
              <img
                src={slides[lightbox].src}
                alt={slides[lightbox].caption}
                onClick={e => e.stopPropagation()}
                style={{ maxWidth: '90vw', maxHeight: '90vh', objectFit: 'contain', borderRadius: '8px', display: 'block' }}
              />
              {/* Next */}
              <button
                onClick={e => { e.stopPropagation(); setLightbox(i => (i + 1) % slides.length); }}
                style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', width: '48px', height: '48px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>›</button>
              {/* Close */}
              <button
                onClick={() => setLightbox(null)}
                style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', fontSize: '1.2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
              {/* Caption */}
              {slides[lightbox].caption && (
                <div style={{ position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem', textAlign: 'center' }}>
                  {slides[lightbox].caption}
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* CTA contact */}
      <section className="section section-dark">
        <div className="container">
          <div style={{
            background: 'rgba(0,180,216,0.06)',
            border: '1px solid rgba(0,180,216,0.2)',
            padding: '3rem 2.5rem',
            display: 'flex', flexWrap: 'wrap',
            alignItems: 'center', justifyContent: 'space-between', gap: '2rem',
          }}>
            <div style={{ flex: '1 1 400px' }}>
              <h3 style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700, fontSize: '1.6rem',
                textTransform: 'uppercase', color: '#fff',
                marginBottom: '0.75rem',
              }}>
                {t('education.cta.title')}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem', lineHeight: 1.75, marginBottom: '0.75rem' }}>
                {t('education.cta.text')}
              </p>
              <a
                href={`mailto:${t('education.cta.email')}`}
                style={{ color: '#00b4d8', fontSize: '0.95rem', textDecoration: 'none' }}
              >
                {t('education.cta.email')}
              </a>
            </div>
            <div style={{ flexShrink: 0 }}>
              <Link to={`${prefix}/contact`} className="btn btn-primary btn-lg">
                {t('education.cta.ctaContact')}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
