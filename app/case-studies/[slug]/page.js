import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import CTABand from '@/components/sections/CTABand';
import { caseStudies, projectTypeLabel } from '@/data/caseStudies';

export const ensureStatic = 'navigation';

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = caseStudies.find((entry) => entry.slug === slug);
  if (!project) return { title: 'Project not found' };

  const title = project.title;
  const url = `/case-studies/${slug}`;
  return {
    title,
    description: project.summary,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: project.summary,
      url,
      ...(project.cover && { images: [{ url: project.cover.src, alt: project.cover.alt }] }),
    },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = caseStudies.find((entry) => entry.slug === slug);
  if (!project) notFound();

  const isConcept = project.type === 'concept';
  const isPortfolio = project.type === 'portfolio';
  const organizationLabel = isPortfolio ? 'Brand' : project.type === 'client' ? 'Client' : 'Project owner';
  const related = caseStudies.filter((entry) => entry.slug !== slug && entry.type === project.type).slice(0, 2);
  const story = isPortfolio
    ? [['Project overview', project.overview]]
    : [
      ['The challenge', project.challenge],
      [isConcept ? 'Proposed approach' : 'How we built it', project.approach],
      [isConcept ? 'What it aims to improve' : 'What shipped', project.outcome],
    ];

  return (
    <>
      <section className="project-intro" aria-labelledby="project-title">
        <Container size="wide">
          <Link className="studio-text-link" href="/case-studies">
            <ArrowLeft aria-hidden="true" size={17} /> All work
          </Link>
          <p className="project-intro__type">{project.previewLabel ?? projectTypeLabel(project.type)}</p>
          <h1 id="project-title">{project.title}</h1>
          <p className="project-intro__summary">{project.summary}</p>

          <dl className="project-facts">
            {project.organization && (
              <div>
                <dt>{organizationLabel}</dt>
                <dd>{project.organization}</dd>
              </div>
            )}
            <div><dt>Industry</dt><dd>{project.industry}</dd></div>
            <div><dt>Scope</dt><dd>{project.service}</dd></div>
            {!isPortfolio && <div><dt>{isConcept ? 'Proposed tools' : 'Core stack'}</dt><dd>{project.stack[0].items.join(', ')}</dd></div>}
          </dl>
          {project.url && (
            <Button
              href={project.url}
              className="project-intro__visit"
              iconRight={<ArrowUpRight aria-hidden="true" size={17} />}
            >
              {project.previewLabel ? 'Open demo' : 'Visit website'}
            </Button>
          )}
        </Container>
      </section>

      <section className="project-body" aria-label="Project details">
        <Container size="wide">
          {project.cover && (
            <figure className="project-cover">
              <Image src={project.cover.src} alt={project.cover.alt} width={1272} height={716} sizes="(min-width: 1440px) 1272px, calc(100vw - 32px)" />
              <figcaption>{project.cover.caption}</figcaption>
            </figure>
          )}

          <div className="project-body__layout">
            <div className="project-body__story">
              {isConcept && <p className="project-concept-note">This is an illustrative design for a common workflow. It represents a proposed scope and stack.</p>}
              {story.map(([heading, copy]) => (
                <section key={heading}>
                  <h2>{heading}</h2>
                  <p>{copy}</p>
                </section>
              ))}
            </div>

            <aside className="project-body__details" aria-label="Scope and technology">
              <section>
                <h2>{isConcept ? 'Proposed stack' : 'Technology stack'}</h2>
                <dl>
                  {project.stack.map(({ label, items }) => (
                    <div key={label}><dt>{label}</dt><dd>{items.join(', ')}</dd></div>
                  ))}
                </dl>
              </section>
              <section>
                <h2>{isPortfolio ? 'Features' : isConcept ? 'Suggested deliverables' : 'Deliverables'}</h2>
                <ul>{(project.features ?? project.deliverables).map((item) => <li key={item}>{item}</li>)}</ul>
              </section>
            </aside>
          </div>

          {project.gallery?.map(({ src, alt, caption }) => (
            <figure key={src} className="project-cover project-cover--gallery">
              <Image src={src} alt={alt} width={1272} height={716} sizes="(min-width: 1440px) 1272px, calc(100vw - 32px)" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}

          {related.length > 0 && (
            <nav className="project-related" aria-label="More projects">
              <h2>{isConcept ? 'More concepts' : 'More projects'}</h2>
              {related.map((entry) => (
                <Link className="studio-text-link" href={`/case-studies/${entry.slug}`} key={entry.slug}>
                  {entry.title} <ArrowUpRight aria-hidden="true" size={17} />
                </Link>
              ))}
            </nav>
          )}
        </Container>
      </section>
      <CTABand title="Building something similar?" />
    </>
  );
}
