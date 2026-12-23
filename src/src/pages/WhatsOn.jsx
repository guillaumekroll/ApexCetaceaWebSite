import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHero from '../components/ui/PageHero';
import { useContent, formatDate } from '../content/content';
import { usePath } from '../paths';

export default function WhatsOn() {
  const { t, i18n } = useTranslation();
  const { articles, linkedin_posts: posts, tr } = useContent();
  const path = usePath();

  return (
    <>
      <PageHero title={t('whatsOn.hero.title')} description={t('whatsOn.hero.subtitle')} image="/images/hero-bg.jpg" />

      <section className="section section-dark">
        <div className="container">
          {articles.length === 0 && <p className="text-center mb-0">{t('whatsOn.noArticles')}</p>}
          <div className="row g-4">
            {articles.map(article => (
              <div key={article.id} className="col-12 col-md-6 col-lg-4">
                <Link to={`${path('whatsOn')}/${article.slug}`} className="news-card">
                  {article.image && <img src={article.image} alt="" loading="lazy" />}
                  <div className="news-card-body">
                    <time dateTime={article.publish_from}>{formatDate(article.publish_from, i18n.language)}</time>
                    <h2>{tr(article.title)}</h2>
                    <p>{tr(article.excerpt)}</p>
                    <span className="pillar-link">{t('whatsOn.readMore')} →</span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="section section-mid">
          <div className="container">
            <div style={{ borderLeft: '3px solid #00b4d8', paddingLeft: '2rem', marginBottom: '3rem' }}>
              <h2 className="section-title mb-0">{t('whatsOn.linkedin')}</h2>
            </div>
            <div className="row g-4">
              {posts.map(post => (
                <div key={post.id} className="col-12 col-md-6 col-lg-4">
                  <a href={post.url} target="_blank" rel="noopener noreferrer" className="news-card">
                    {post.image && <img src={post.image} alt="" loading="lazy" />}
                    <div className="news-card-body">
                      {post.posted_on && <time dateTime={post.posted_on}>{formatDate(post.posted_on, i18n.language)}</time>}
                      <h3>{post.author}</h3>
                      <p>{tr(post.text)}</p>
                      <span className="pillar-link">{t('whatsOn.viewPost')} →</span>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
