import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { siteConfig } from '@/data/site';
import { ArrowUpRight } from 'lucide-react';

export default function CTABand({
  title = 'Let’s talk about your project.',
  subtitle = 'Tell us what you’re building and where you need help.',
  primaryHref = '/contact',
  primaryLabel = 'Start a project',
  className = '',
}) {
  return (
    <section className={`studio-cta dark-section ${className}`}>
      <Container size="wide" className="studio-cta__layout">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <div className="studio-cta__actions">
          <Button href={primaryHref} variant="lime" iconRight={<ArrowUpRight size={18} aria-hidden="true" />}>
            {primaryLabel}
          </Button>
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </div>
      </Container>
    </section>
  );
}
