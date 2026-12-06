const partners = [
  { id: '01', ext: 'png',  name: 'Union européenne',                          category: 'institutions' },
  { id: '02', ext: 'jpg',  name: 'Région Nouvelle-Aquitaine',                 category: 'institutions' },
  { id: '03', ext: 'jpg',  name: 'MACS',                                      category: 'institutions' },
  { id: '04', ext: 'png',  name: 'Ville de Capbreton',                        category: 'institutions' },
  { id: '05', ext: 'png',  name: 'Port de Capbreton',                         category: 'institutions' },
  { id: '06', ext: 'png',  name: "Université Côte d'Azur",                    category: 'science' },
  { id: '07', ext: 'png',  name: 'Université de Nantes',                      category: 'science' },
  { id: '08', ext: 'png', name: 'Université de Pau',                         category: 'science' },
  { id: '09', ext: 'png',  name: 'Université de La Rochelle',                 category: 'science' },
  { id: '10', ext: 'png',  name: 'Université de Floride',                     category: 'science' },
  { id: '11', ext: 'png',  name: 'Université de Bordeaux',                    category: 'science' },
  { id: '12', ext: 'png',  name: 'Université des Antilles',                   category: 'science' },
  { id: '37', ext: 'png',  name: 'Observatoire Pelagis',                       category: 'associations' },
  { id: '13', ext: 'png',  name: 'BDMLR — British Divers Marine Life Rescue', category: 'associations' },
  { id: '14', ext: 'jpg',  name: 'LWDT — Large Whale Disentanglement Team',   category: 'associations' },
  { id: '15', ext: 'png',  name: 'Sea Shepherd France',                       category: 'associations' },
  { id: '16', ext: 'jpg',  name: "Aquarium de La Rochelle",                   category: 'associations' },
  { id: '17', ext: 'png',  name: "Bureaux d'études Aquasearch",               category: 'associations' },
  { id: 'ensta', ext: 'jpg', name: 'Institut Polytechnique de Paris — ENSTA', category: 'associations' },
  { id: 'biotope', ext: 'png', name: "Bureau d'études Biotope",              category: 'associations' },
  { id: 'ofb', ext: 'jpg',  name: 'Office français de la Biodiversité (OFB)', category: 'associations' },
  { id: '18', ext: 'png',  name: 'Association AL LARK',                       category: 'associations' },
  { id: '19', ext: 'png',  name: 'Association Save La Mermaid',               category: 'associations' },
  { id: '20', ext: 'svg',  name: "Association Les Voiles s'en mêlent",        category: 'associations' },
  { id: '21', ext: 'png',  name: 'Planet Sporting Club — fonds de dotation' },
  { id: '22', ext: 'png',  name: 'Nomads Surfing',                            category: 'partenaires' },
  { id: 'be-cause', ext: 'webp', name: 'Be Cause',                            category: 'partenaires' },
  { id: '23', ext: 'jpg',  name: 'Centre de plongée Les Aquanautes',          category: 'partenaires' },
  { id: '24', ext: 'png',  name: 'Collège Jean Rostand Capbreton',            category: 'education' },
  { id: '25', ext: 'png',  name: 'Efflorescence — Maternelle, Primaire et Collège', category: 'education' },
  { id: '26', ext: 'png',  name: 'Joe & Jo',                                  category: 'partenaires' },
  { id: '27', ext: 'svg',  name: 'Hossegor Villas',                           category: 'partenaires' },
  { id: '70hectares', ext: 'png', name: "70 Hectares et l'Océan",             category: 'partenaires' },
  { id: '29', ext: 'png',  name: 'Chipiron Shop & Surfschool',                category: 'partenaires' },
  { id: '30', ext: 'png',  name: 'VOITED',                                    category: 'partenaires' },
  { id: '31', ext: 'svg',  name: 'Quiksilver France & Quiksilver Festival',   category: 'partenaires' },
  { id: '32', ext: 'png',  name: 'Orca Tecnic',                               category: 'partenaires' },
  { id: '33', ext: 'png',  name: 'Moken Organic Eyewear',                     category: 'partenaires' },
  { id: '34', ext: 'jpg',  name: 'OLATU — Jus et boissons bio',               category: 'partenaires' },
  { id: '35', ext: 'png',  name: 'Volt Café & Brûlerie',                      category: 'partenaires' },
  { id: '36', ext: 'jpg',  name: 'Stop THT 40',                               category: 'associations' },
];

export default function Partners() {
  return (
    <>
      <section className="page-hero" style={{ minHeight: '30vh', height: '30vh' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%)' }} />
        <div className="container pb-3" style={{ position: 'relative', zIndex: 1 }}>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem,4.8vw,4rem)' }}>Partenaires</h1>
          <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.1rem', marginTop: '0.5rem', maxWidth: '700px' }}>
            Ils nous font confiance et soutiennent nos missions d'observation, de recherche et de sauvetage.
          </p>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <div className="row g-4">
            {partners.map(p => (
              <div key={p.id} className="col-6 col-md-4 col-lg-3">
                <div style={{
                  background: '#141414', border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '6px', overflow: 'hidden',
                  display: 'flex', flexDirection: 'column',
                  transition: 'border-color 0.2s, transform 0.2s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(0,180,216,0.4)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                >
                  {/* Zone logo */}
                  <div style={{
                    background: '#fff', padding: '1.5rem',
                    height: '140px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <img
                      src={`/images/partenaires/${p.id}.${p.ext}`}
                      alt={p.name}
                      loading="lazy"
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        borderRadius: '4px',
                        filter: p.id === '27' ? 'invert(1)' : 'none'
                      }}
                    />
                  </div>
                  {/* Titre */}
                  <div style={{ padding: '0.85rem 1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <p style={{
                      fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700,
                      fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em',
                      color: '#fff', textAlign: 'center', lineHeight: 1.4, margin: 0,
                    }}>
                      {p.name}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
