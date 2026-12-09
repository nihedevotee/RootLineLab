import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import CTABand from '@/components/sections/CTABand';
import LegacyEngineeringAnchors from '@/components/sections/LegacyEngineeringAnchors';
import { digitalMarketing, servicesHref, softwareEngineering } from '@/data/site';

export const metadata = {
  title: 'Software Engineering & Digital Marketing Services',
  description:
    'Explore Rootline Lab’s two service departments, Software Design & Engineering and Digital Marketing, from custom software to SEO and advertising.',
  alternates: { canonical: servicesHref },
};

const departments = [
  {
    ...softwareEngineering,
    summary: 'Launch a new digital product or make the software you rely on easier to use.',
    specialties: ['Web & mobile', 'Custom software & ERP', 'UI/UX & SaaS'],
    visual: { src: '/work/aerio.webp', width: 1272, height: 716, caption: 'From our portfolio · Aerio' },
    theme: 'engineering',
  },
  {
    ...digitalMarketing,
    summary: 'Get in front of the right people and turn that attention into inquiries and sales.',
    specialties: ['Brand & content', 'SEO & paid media', 'Conversion & retention'],
    visual: { src: '/services/marketing/hero.png', width: 1380, height: 920 },
    theme: 'marketing',
  },
];

export default function ServicesPage() {
  return (
    <>
      <LegacyEngineeringAnchors />
      <section className="services-overview" aria-labelledby="services-overview-title">
        <Container size="wide">
          <div className="services-overview__intro">
            <p className="services-overview__label">Services</p>
            <h1 id="services-overview-title">Build your product.<br />Grow your business.</h1>
            <p className="services-overview__description">Work with our engineering team, our marketing team, or both. Start with what your business needs today.</p>
          </div>

          <nav className="services-overview__departments" aria-label="Service departments">
            {departments.map(({ id, name, href, summary, specialties, visual, theme }) => (
              <Link key={id} href={href} className={`services-overview-card services-overview-card--${theme}`} aria-labelledby={`${id}-name ${id}-action`}>
                <div className="services-overview-card__content">
                  <h2 id={`${id}-name`}>{name}</h2>
                  <p>{summary}</p>
                  <ul role="list" aria-label="Featured specialties">
                    {specialties.map((specialty) => <li key={specialty}>{specialty}</li>)}
                  </ul>
                </div>
                <div className="services-overview-card__visual" aria-hidden="true">
                  <Image
                    src={visual.src}
                    alt=""
                    width={visual.width}
                    height={visual.height}
                    sizes="(min-width: 1400px) 600px, (min-width: 760px) 43vw, 85vw"
                  />
                  {visual.caption && <span>{visual.caption}</span>}
                </div>
                <span id={`${id}-action`} className="services-overview-card__action">
                  Explore services <span><ArrowUpRight size={19} aria-hidden="true" /></span>
                </span>
              </Link>
            ))}
          </nav>
        </Container>
      </section>

      <CTABand
        title="Need a website and a launch plan?"
        subtitle="Tell us what you’re working on. Our engineering and marketing teams can plan the build and the launch together."
        primaryLabel="Talk to our team"
      />
    </>
  );
}
