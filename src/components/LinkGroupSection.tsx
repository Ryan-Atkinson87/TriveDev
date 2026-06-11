import type { LinkGroup } from '../data/links';
import { LinkCard } from './LinkCard';

interface LinkGroupSectionProps {
  group: LinkGroup;
  index: number;
}

export function LinkGroupSection({ group, index }: LinkGroupSectionProps) {
  return (
    <section className="link-group">
      <div className="seclabel">
        <span className="num">{String(index + 1).padStart(2, '0')}</span>
        <span>{group.name}</span>
      </div>
      <p className="link-group-desc">{group.description}</p>
      <div className="cards-grid">
        {group.links.map((link) => (
          <LinkCard key={link.slug} link={link} />
        ))}
      </div>
    </section>
  );
}
