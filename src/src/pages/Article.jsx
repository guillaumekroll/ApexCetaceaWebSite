import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import NotFound from './NotFound';
import PageHero from '../components/ui/PageHero';
import { useContent, formatDate } from '../content/content';
import { usePath } from '../paths';

export default function Article() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const { tr } = useContent();
  const path = usePath();
  const [result, setResult] = useState({}); // { slug, article } ; article null = introuvable

  useEffect(() => {
    let ignore = false;
    fetch(`/api/article.php?slug=${encodeURIComponent(slug)}`)
      .then(res => (res.ok ? res.json() : null))
      .catch(() => null)
      .then(article => { if (!ignore) setResult({ slug, article }); });
    return () => { ignore = true; };
  }, [slug]);

  const loading = result.slug !== slug;
  const article = loading ? null : result.article;
  const title = article && (tr(article.seo_title) || tr(article.title));
  useEffect(() => { if (title) document.title = `${title} | Apex Cetacea`; }, [title]);

  if (loading) return <div style={{ minHeight: '80vh' }} />;
  if (!article) return <NotFound />;

  return (
    <article>
      <PageHero
        title={tr(article.title)}
        subtitle={formatDate(article.publish_from, i18n.language)}
        image={article.image || '/images/hero-bg.jpg'}
      />
      <div className="section section-dark">
        <div className="container article-container">
          {tr(article.excerpt) && <p className="article-excerpt">{tr(article.excerpt)}</p>}
          {/* HTML nettoyé à l'enregistrement par public/api/inc/richtext.php */}
          <div className="article-body" dangerouslySetInnerHTML={{ __html: tr(article.body) }} />
          <Link to={path('whatsOn')} className="btn btn-outline-light mt-4">← {t('whatsOn.backToList')}</Link>
        </div>
      </div>
    </article>
  );
}
