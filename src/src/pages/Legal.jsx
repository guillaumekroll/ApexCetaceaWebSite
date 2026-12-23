import { useTranslation } from 'react-i18next';

export default function Legal() {
  const { t } = useTranslation();

  return (
    <>
      <div style={{ paddingTop: '100px' }} />
      <section className="section section-dark">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-lg-8">
              <h1 className="section-title mb-5">{t('legal.title')}</h1>

              {[
                {
                  title: 'Éditeur du site',
                  content: `Apex Cetacea\nAssociation loi 1901\nPort de Capbreton, Landes, France\nEmail : info@apex-cetacea.com`,
                },
                {
                  title: 'Directeur de la publication',
                  content: 'Clément Brouste, Fondateur et Directeur d\'Apex Cetacea',
                },
                {
                  title: 'Hébergement',
                  content: 'OVH SAS\n2 rue Kellermann, 59100 Roubaix, France\nRCS Lille Métropole 424 761 419 00045\nwww.ovhcloud.com',
                },
                {
                  title: 'Propriété intellectuelle',
                  content: 'L\'ensemble du contenu de ce site (textes, images, vidéos) est la propriété exclusive d\'Apex Cetacea. Toute reproduction est interdite sans autorisation préalable.',
                },
                {
                  title: 'Données personnelles (RGPD)',
                  content: 'Les données collectées via les formulaires de contact et de réservation sont utilisées uniquement pour le traitement de vos demandes. Elles ne sont jamais cédées à des tiers. Conformément au RGPD, vous disposez d\'un droit d\'accès, de rectification et de suppression. Pour exercer ces droits : info@apex-cetacea.com',
                },
              ].map(({ title, content }, i) => (
                <div key={i} style={{ marginBottom: '2.5rem', paddingLeft: '1.25rem', borderLeft: '3px solid rgba(0,180,216,0.3)' }}>
                  <h3 style={{ fontFamily: "'Barlow Condensed',sans-serif", fontWeight: 800, fontSize: '1.2rem', textTransform: 'uppercase', color: '#fff', marginBottom: '0.75rem' }}>
                    {title}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem', lineHeight: 1.8, whiteSpace: 'pre-line', marginBottom: 0 }}>
                    {content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
