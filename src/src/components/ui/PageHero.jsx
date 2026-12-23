// Hero commun à toutes les pages intérieures.
// La hauteur est un minimum : si le texte est long (mobile), le hero grandit au lieu de le couper.
// `position` = point de la photo à garder visible au recadrage (background-position CSS).
export default function PageHero({ title, subtitle, description, image, position = 'center' }) {
  return (
    <section className="page-hero">
      <div
        className="page-hero-bg"
        style={{ backgroundImage: `url(${image})`, backgroundPosition: position }}
      />
      <div className="container page-hero-content">
        <h1 className="page-hero-title">{title}</h1>
        {subtitle && <p className="page-hero-subtitle">{subtitle}</p>}
        {description && <p className="page-hero-description">{description}</p>}
      </div>
    </section>
  );
}
