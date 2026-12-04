import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import ProjectPreview from '@/components/sections/ProjectPreview';
import { projectTypeLabel } from '@/data/caseStudies';

export default function FeaturedProject({ project }) {
  const images = [project.cover, ...(project.gallery ?? [])].filter(Boolean);

  return (
    <article className="project-feature" data-has-preview={images.length > 0}>
      <div className="project-feature__intro">
        <p className="project-feature__type">{project.type === 'portfolio' ? project.industry : projectTypeLabel(project.type)}</p>
        <h3>{project.title}</h3>
        <p className="project-feature__summary">{project.summary}</p>
      </div>

      {images.length > 0 && <ProjectPreview images={images} />}

      <div className="project-feature__details">
        <dl className="project-feature__facts">
          {project.organization && (
            <div>
              <dt>{project.type === 'portfolio' ? 'Brand' : project.type === 'client' ? 'Built for' : 'Project owner'}</dt>
              <dd>{project.organization}</dd>
            </div>
          )}
          <div>
            <dt>Scope</dt>
            <dd>{project.service}</dd>
          </div>
          {project.stack[0] && (
            <div>
              <dt>Core stack</dt>
              <dd>{project.stack[0].items.join(', ')}</dd>
            </div>
          )}
        </dl>
        <Button
          href={`/case-studies/${project.slug}`}
          variant="lime"
          className="project-feature__link"
          iconRight={<ArrowRight aria-hidden="true" size={16} />}
        >
          {project.type === 'portfolio' ? 'Explore the project' : 'Read the case study'}
        </Button>
      </div>
    </article>
  );
}
