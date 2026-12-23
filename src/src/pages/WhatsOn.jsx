import { useTranslation } from 'react-i18next';
import PageHero from '../components/ui/PageHero';

export default function WhatsOn() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        title={t('whatsOn.hero.title')}
        description={t('whatsOn.hero.subtitle')}
        image="/images/hero-bg.jpg"
      />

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
