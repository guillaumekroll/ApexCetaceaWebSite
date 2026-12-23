import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Icon from '../components/ui/Icon';
import { usePath } from '../paths';
import { useContent } from '../content/content';

// ── Hero ──────────────────────────────────────────────────────
function HeroSection() {
  const { t } = useTranslation();
  const path = usePath();

  return (
    <section className="home-hero">
      {/* L'image d'attente est aussi l'image fixe si l'utilisateur a désactivé les animations */}
      <video
        className="home-hero-video"
        poster="/images/hero-poster.jpg"
        autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
        loop muted playsInline aria-hidden="true"
      >
        <source src="/videos/hero-loop-mobile.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/hero-loop.mp4" type="video/mp4" />
      </video>
      <div className="home-hero-overlay" />

      <div className="container home-hero-content">
        <h1 className="hero-title mb-3">{t('home.hero.title')}</h1>
        <p className="hero-subtitle">{t('home.hero.subtitle')}</p>
        <div className="d-flex flex-wrap gap-3 justify-content-center">
          <Link to={path('booking')} className="btn btn-primary btn-lg">{t('home.hero.ctaPrimary')}</Link>
          <Link to={path('expeditions')} className="btn btn-outline-light btn-lg">{t('home.hero.ctaSecondary')}</Link>
        </div>
      </div>

      <div className="home-hero-scroll" aria-hidden="true">
        <span>{t('home.hero.scroll')}</span>
        <div className="home-hero-scroll-line" />
      </div>
    </section>
  );
}

// ── Stats ─────────────────────────────────────────────────────
function StatsSection() {
  const { t } = useTranslation();
  const { stats: allStats, tr } = useContent();
  const stats = allStats.filter(s => s.on_home);

  return (
    <section style={{
      position: 'relative',
      padding: '6rem 0',
      backgroundImage: 'url(/images/marcos-stats-bg.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
    }}>
      {/* Overlay sombre */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(13,13,13,0.72)' }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <p className="section-label text-center mb-4">{t('home.stats.label')}</p>
        <div className="row g-4 justify-content-center">
          {stats.map(({ value, unit, label }, i) => (
            <div key={i} className="col-6 col-md-3 text-center">
              <div style={{
                background: 'linear-gradient(135deg, rgba(0,180,216,0.15) 0%, rgba(0,180,216,0.05) 100%)',
                border: '2px solid #00b4d8',
                padding: '1.25rem 1rem',
                height: '100%',
              }}>
                <div className="stat-number">{value}{unit && ` ${unit}`}</div>
                <div className="stat-label mt-1">{tr(label)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Pillars ───────────────────────────────────────────────────
function PillarsSection() {
  const { t } = useTranslation();
  const path = usePath();

  const pillars = [
    {
      key: 'observation',
      to: path('expeditions'),
      bg: '/images/observation.jpg',
    },
    {
      key: 'research',
      to: path('research'),
      bg: '/images/underwater-light.jpg',
    },
    {
      key: 'rescue',
      to: path('rescue'),
      bg: '/images/rescue-boat.jpg',
    },
    {
      key: 'education',
      to: path('education'),
      bg: '/images/dolphins-underwater.jpg',
    },
  ];

  return (
    <section className="section section-dark">
      <div className="container">
        <div className="row mb-5">
          <div className="col-12 col-md-8">
            <span className="section-label d-block mb-2">{t('home.pillars.label')}</span>
            <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem' }}>
              <h2 className="section-title mb-0">{t('home.pillars.title')}</h2>
            </div>
          </div>
        </div>

        <div className="row g-3">
          {pillars.map(({ key, to }) => (
            <div key={key} className="col-12 col-sm-6 col-lg-3">
              <div className="pillar-card">
                <div className="pillar-icon"><Icon name={key} size={34} /></div>
                <div className="pillar-title">{t(`home.pillars.${key}.title`)}</div>
                <p className="pillar-text">{t(`home.pillars.${key}.text`)}</p>
                <Link to={to} className="pillar-link">
                  {t(`home.pillars.${key}.cta`)} →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


// ── CTA Banner ────────────────────────────────────────────────
function CTABannerSection() {
  const { t } = useTranslation();
  const path = usePath();

  return (
    <section className="cta-banner">
      <div className="container">
        <div className="row align-items-center gy-4">
          <div className="col-12 col-md-8">
            <span
              className="d-block mb-2"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: '0.75rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(0,0,0,0.5)',
              }}
            >
              {t('home.ctaBanner.label')}
            </span>
            <h2
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: 'clamp(1.6rem, 4vw, 2.8rem)',
                textTransform: 'uppercase',
                color: '#000',
                marginBottom: '0.75rem',
              }}
            >
              {t('home.ctaBanner.title')}
            </h2>
            <p style={{ color: 'rgba(0,0,0,0.65)', maxWidth: '540px', marginBottom: 0 }}>
              {t('home.ctaBanner.text')}
            </p>
          </div>
          <div className="col-12 col-md-4 d-flex flex-column flex-sm-row flex-md-column gap-2">
            <Link to={path('booking')} className="btn btn-lg">
              {t('home.ctaBanner.cta')}
            </Link>
            <Link
              to={path('booking')}
              className="btn btn-lg"
              style={{
                background: 'transparent',
                border: '2px solid rgba(0,0,0,0.3)',
                color: '#000',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {t('home.ctaBanner.ctaGift')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Expedition Preview ────────────────────────────────────────
function ExpeditionPreviewSection() {
  const { t } = useTranslation();
  const path = usePath();

  return (
    <section className="section section-mid">
      <div className="container">
        <div className="row align-items-center gy-5">
          <div className="col-12 col-lg-6">
            <div style={{ position: 'relative', overflow: 'hidden' }}>
              <img
                src="/images/rescue-boat.jpg"
                alt="Expédition Apex Cetacea"
                loading="lazy"
                style={{ width: '100%', display: 'block', objectFit: 'cover', height: '420px' }}
              />
              <div style={{
                position: 'absolute',
                bottom: '1.5rem',
                left: '1.5rem',
                background: '#FFFFFF',
                color: '#000',
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 800,
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                padding: '0.4rem 0.75rem',
              }}>
                Apex Cetacea - PILOT WHALE
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-6 ps-lg-5">
            <span className="section-label d-block mb-3">{t('nav.links.expeditions')}</span>
            <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <h2 className="section-title mb-0">{t('expeditions.hero.title')}</h2>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, marginBottom: '2rem' }}>
              {t('expeditions.practical.duration.text')}<br />
              {t('expeditions.practical.capacity.text')}
            </p>
            {/* Encart tarif */}
            <div className="price-tag">
              <div>
                <div className="price-amount">{t('expeditions.booking.price')}</div>
                <div className="price-label">{t('expeditions.booking.priceLabel')}</div>
              </div>
              <Link to={`${path('expeditions')}#reserver`} className="btn btn-primary">
                {t('expeditions.cta')}
              </Link>
            </div>
            <div>
              <Link to={path('expeditions')} className="btn btn-outline-light btn-sm">
                {t('common.learnMore')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Location ──────────────────────────────────────────────────
const MAPS_URL = 'https://www.google.fr/maps/place/APEX+CETACEA/@43.6547343,-1.4415508,889m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd515bce0e0fb92b:0xbd701036f8131664!8m2!3d43.6547343!4d-1.4389705!16s%2Fg%2F11rfmz1n6q';
const EMBED_URL = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2795.0!2d-1.4389705!3d43.6547343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd515bce0e0fb92b%3A0xbd701036f8131664!2sAPEX%20CETACEA!5e0!3m2!1sfr!2sfr!4v1710000000000!5m2!1sfr!2sfr';

function LocationSection() {
  const { t } = useTranslation();

  return (
    <section className="section section-darker">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          {/* Infos */}
          <div className="col-12 col-lg-4 d-flex flex-column justify-content-center">
            <span className="section-label d-block mb-3">{t('location.label')}</span>
            <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '1.5rem' }}>
              <h2 className="section-title mb-0" style={{ fontSize: 'clamp(1.4rem,3vw,2rem)' }}>{t('location.title')}</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <Icon name="pin" size={20} style={{ color: '#00b4d8', marginTop: '0.1rem' }} />
                <div>
                  <div style={{ color: '#fff', fontWeight: 500, fontSize: '0.9rem', marginBottom: '0.2rem' }}>{t('location.detail')}</div>
                  <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem' }}>{t('location.address')}</div>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ width: 'fit-content' }}
              >
                {t('location.openMaps')}
              </a>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=APEX+CETACEA,+Port+de+Capbreton`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light btn-sm"
                style={{ width: 'fit-content' }}
              >
                {t('location.directions')}
              </a>
            </div>
          </div>

          {/* Carte embed */}
          <div className="col-12 col-lg-8">
            <div style={{ position: 'relative', width: '100%', paddingBottom: '56%', minHeight: '280px' }}>
              <iframe
                src={EMBED_URL}
                title="Apex Cetacea — Port de Capbreton"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{
                  position: 'absolute', inset: 0,
                  width: '100%', height: '100%',
                  border: 0, filter: 'grayscale(30%) contrast(1.05)',
                }}
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Main Home ─────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <PillarsSection />
      <ExpeditionPreviewSection />
      <LocationSection />
      <CTABannerSection />
    </>
  );
}
