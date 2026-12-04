import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import PageIntro from '@/components/ui/PageIntro';
import FeaturedProject from '@/components/sections/FeaturedProject';
import PortfolioCard from '@/components/sections/PortfolioCard';
import CTABand from '@/components/sections/CTABand';
import { caseStudies } from '@/data/caseStudies';
import { portfolioProjects } from '@/data/portfolioProjects';

export const metadata = {
  title: 'Work and case studies',
  description: 'Explore Rootline Lab’s websites, storefronts, and software platforms across eight portfolio projects.',
  alternates: { canonical: '/case-studies' },
};

export default function WorkPage() {
  const studioProjects = caseStudies.filter((project) => project.type === 'studio');
  const concepts = caseStudies.filter((project) => project.type === 'concept');

  return (
    <>
      <PageIntro
        label="Work"
        title="Websites and software we’ve built."
        description="Explore eight projects across commerce, hospitality, gaming, marketplaces, and healthcare."
        compact
      />
      <section className="work-section work-section--listing" aria-labelledby="portfolio-list">
        <Container size="wide">
          <h2 id="portfolio-list" className="sr-only">Project portfolio</h2>
          <ul className="portfolio-grid portfolio-grid--listing">
            {portfolioProjects.map((project, index) => (
              <PortfolioCard key={project.slug} project={project} wide={index < 2} />
            ))}
          </ul>
        </Container>
      </section>
      <section className="work-section work-section--studio" aria-labelledby="studio-work">
        <Container size="wide">
          <div className="studio-section-heading">
            <h2 id="studio-work">Our own website</h2>
          </div>
          <div className="work-section__features">
            {studioProjects.map((project) => <FeaturedProject key={project.slug} project={project} />)}
          </div>
        </Container>
      </section>
      <section className="work-section work-section--concepts" aria-labelledby="concept-list">
        <Container size="wide">
          <div className="studio-section-heading">
            <div>
              <h2 id="concept-list">Software concepts</h2>
              <p>Example architectures that explore how we’d approach common industry problems.</p>
            </div>
          </div>
          <ul className="work-concepts">
            {concepts.map((project) => (
              <li key={project.slug}>
                <Link href={`/case-studies/${project.slug}`}>
                  <p>{project.industry}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <span>Explore the concept <ArrowUpRight aria-hidden="true" size={16} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CTABand />
    </>
  );
}
