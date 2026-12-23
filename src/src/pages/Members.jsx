import { useTranslation } from 'react-i18next';
import PageHero from '../components/ui/PageHero';
import MemberCard from '../components/ui/MemberCard';
import { useContent } from '../content/content';

export default function Members() {
  const { t } = useTranslation();
  const { members } = useContent();

  return (
    <>
      <PageHero title={t('members.title')} description={t('members.description')} image="/images/hero-bg.jpg" />
      <section className="section section-dark">
        <div className="container">
          <div className="row g-4">
            {members.map((member, i) => (
              <div key={member.id ?? i} className="col-12 col-sm-6 col-lg-3">
                <MemberCard member={member} badge={member.on_board ? t('members.onBoard') : null} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
