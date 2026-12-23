import { useContent } from '../../content/content';

export default function MemberCard({ member, badge }) {
  const { tr } = useContent();
  return (
    <div className="member-card">
      {member.photo
        ? <img src={member.photo} alt={member.name} loading="lazy" />
        : <div className="member-card-placeholder" aria-hidden="true">{member.name.charAt(0)}</div>}
      <div className="member-card-body">
        <p className="member-card-role">{tr(member.role)}</p>
        <h3 className="member-card-name">{member.name}</h3>
        {tr(member.bio) && <p className="member-card-bio">{tr(member.bio)}</p>}
        {badge && <span className="member-card-badge">{badge}</span>}
      </div>
    </div>
  );
}
