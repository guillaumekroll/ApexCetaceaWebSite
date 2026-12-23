import { useTranslation } from 'react-i18next';
import PageHero from '../components/ui/PageHero';
import { useContent, thumbnail } from '../content/content';

function PartnerCard({ partner }) {
  const { tr } = useContent();
  const name = tr(partner.name);
  const card = (
    <>
      <div className="partner-card-logo">
        {partner.logo && (
          <img
            src={thumbnail(partner.logo)}
            alt=""
            loading="lazy"
            // Logo blanc sur fond transparent : inversé pour rester visible
            style={partner.logo === '/images/partenaires/27.svg' ? { filter: 'invert(1)' } : undefined}
          />
        )}
      </div>
      <div className="partner-card-name">
        {name}
        {tr(partner.subcategory) && <span>{tr(partner.subcategory)}</span>}
      </div>
    </>
  );
  return partner.url
    ? <a className="partner-card" href={partner.url} target="_blank" rel="noopener noreferrer">{card}</a>
    : <div className="partner-card">{card}</div>;
}

export default function Partners() {
  const { t } = useTranslation();
  const { partners } = useContent();
  const shown = partners.filter(p => p.on_partners_page);
  const groups = [
    { key: 'scientific', items: shown.filter(p => p.is_scientific) },
    { key: 'general',    items: shown.filter(p => !p.is_scientific) },
  ].filter(group => group.items.length > 0);

  return (
    <>
      <PageHero title={t('partners.title')} description={t('partners.description')} image="/images/hero-bg.jpg" />
      {groups.map(({ key, items }, g) => (
        <section key={key} className={`section ${g % 2 ? 'section-mid' : 'section-dark'}`}>
          <div className="container">
            <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '3rem' }}>
              <h2 className="section-title mb-0">{t(`partners.${key}`)}</h2>
            </div>
            <div className="row g-4">
              {items.map((partner, i) => (
                <div key={partner.id ?? i} className="col-6 col-md-4 col-lg-3">
                  <PartnerCard partner={partner} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
