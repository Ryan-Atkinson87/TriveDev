import type { SiteLink } from '../data/links';
import { ArrowIcon } from './icons';

const STATUS_LABEL: Record<SiteLink['status'], string> = {
  live: 'Live',
  building: 'Building',
  'coming-soon': 'Coming soon',
};

function formatUrl(url: string) {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

interface LinkCardProps {
  link: SiteLink;
}

export function LinkCard({ link }: LinkCardProps) {
  const { title, description, url, status } = link;

  const content = (
    <>
      <div className="link-card-head">
        <h3 className="h4">{title}</h3>
        <span className={`badge ${status}`}>
          <span className="dot" />
          {STATUS_LABEL[status]}
        </span>
      </div>
      <p className="small link-card-desc">{description}</p>
      <div className="link-card-foot">
        <span className="mono link-card-url">{url ? formatUrl(url) : 'Not yet live'}</span>
        {url && <ArrowIcon className="link-card-arrow" />}
      </div>
    </>
  );

  if (!url) {
    return (
      <div className="card link-card link-card-disabled" aria-disabled="true">
        {content}
      </div>
    );
  }

  return (
    <a className="card link-card card-hover" href={url} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
}
