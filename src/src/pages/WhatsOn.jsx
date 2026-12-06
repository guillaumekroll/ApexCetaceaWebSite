import { useTranslation } from 'react-i18next';

export default function WhatsOn() {
  const { t } = useTranslation();

  return (
    <>
      <section className="page-hero">
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'url(/images/hero-bg.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.05) 100%)' }} />
        <div className="container pb-5" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem,4.8vw,4rem)' }}>{t('whatsOn.hero.title')}</h1>
          <p style={{ color: 'rgba(255,255,255,0.65)' }}>{t('whatsOn.hero.subtitle')}</p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
          <span className="section-label d-block mb-3">En cours de rédaction</span>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1rem', maxWidth: '500px', margin: '0 auto' }}>
            Nos actualités arrivent bientôt. Revenez nous voir prochainement.
          </p>
        </div>
      </section>
    </>
  );
}
