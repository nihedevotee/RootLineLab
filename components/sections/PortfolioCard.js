import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function PortfolioCard({ project, wide = false }) {
  const desktopWidth = wide ? '50vw' : '33vw';
  const maxWidth = wide ? '660px' : '440px';

  return (
    <li className={wide ? 'portfolio-grid__wide' : undefined}>
      <Link className="portfolio-card" href={`/case-studies/${project.slug}`}>
        <div className="portfolio-card__image">
          <Image
            src={project.cover.src}
            alt=""
            width={1272}
            height={716}
            sizes={`(min-width: 1440px) ${maxWidth}, (min-width: 900px) ${desktopWidth}, (min-width: 620px) 50vw, calc(100vw - 32px)`}
          />
        </div>
        <div className="portfolio-card__body">
          <p className="portfolio-card__industry">
            {project.industry}
            {project.previewLabel && <span>{project.previewLabel}</span>}
          </p>
          <div className="portfolio-card__title">
            <h3>{project.title}</h3>
            <span className="portfolio-card__arrow" aria-hidden="true">
              <ArrowUpRight size={19} />
            </span>
          </div>
          <p className="portfolio-card__summary">{project.summary}</p>
        </div>
      </Link>
    </li>
  );
}
