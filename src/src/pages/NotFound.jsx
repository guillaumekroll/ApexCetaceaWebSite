import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { usePath } from '../paths';

export default function NotFound() {
  const { t } = useTranslation();
  const path = usePath();
  const title = t('notFound.title');
  useEffect(() => { document.title = `${title} | Apex Cetacea`; }, [title]);

  return (
    <section className="section section-dark text-center" style={{ minHeight: '60vh' }}>
      <div className="container">
        <h1 className="page-hero-title mb-3">{title}</h1>
        <p className="mb-4">{t('notFound.text')}</p>
        <Link to={path('home')} className="btn btn-primary">{t('notFound.back')}</Link>
      </div>
    </section>
  );
}
