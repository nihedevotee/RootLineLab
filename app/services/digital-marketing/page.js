import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ChartNoAxesCombined, Clapperboard, SearchCheck, Target } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import PageIntro from '@/components/ui/PageIntro';
import CTABand from '@/components/sections/CTABand';
import ServiceDepartmentLinks from '@/components/sections/ServiceDepartmentLinks';
import { marketingServices } from '@/data/digitalMarketing';
import { digitalMarketing, servicesHref, siteConfig, softwareEngineering } from '@/data/site';

const title = 'Digital Marketing Services';
const description = 'Rootline Lab offers digital marketing in Dhaka, including SEO, paid advertising, social media, branding, and website conversion optimization.';
const contactHref = `/contact?service=${digitalMarketing.id}`;
const contactLabel = 'Discuss your marketing goals';
const artworkPath = '/services/marketing';

export const metadata = {
  title,
  description,
  alternates: { canonical: digitalMarketing.href },
  openGraph: {
    type: 'website',
    siteName: siteConfig.name,
    title: `${title} | ${siteConfig.name}`,
    description,
    url: digitalMarketing.href,
  },
  twitter: { card: 'summary', title: `${title} | ${siteConfig.name}`, description },
};

const serviceArtwork = {
  'social-media-management': 'social-content.png',
  'social-media-marketing-advertising': 'paid-advertising.png',
  'branding-brand-identity': 'strategy-branding.png',
  'search-engine-optimization': 'seo-conversion.png',
  'email-whatsapp-marketing': 'email-whatsapp.png',
  'influencer-affiliate-marketing': 'influencer-affiliate.png',
};

const serviceIcons = {
  'content-creation-design': Clapperboard,
  'website-conversion-marketing': ChartNoAxesCombined,
  'search-engine-marketing': SearchCheck,
  'marketing-strategy-business-growth': Target,
};

const reasons = [
  { name: 'Strategic Approach', detail: 'Every campaign starts with a clear objective and a defined strategy.' },
  { name: 'Creative Excellence', detail: 'We combine creativity with purposeful communication to strengthen your brand.' },
  { name: 'Data-Driven Decisions', detail: 'We use campaign insights and performance analytics to guide improvements.' },
  { name: 'Business-Focused Solutions', detail: 'Our services are designed around your business goals and target audience.' },
  { name: 'Integrated Digital Expertise', detail: 'We bring marketing, design, and software development together under one roof.' },
];

const measurement = [
  { name: 'Visibility', detail: 'Search impressions, organic traffic, and social reach.' },
  { name: 'Acquisition', detail: 'Qualified inquiries, sales, and cost per lead where paid media is in scope.' },
  { name: 'Retention', detail: 'Repeat purchases and responses to follow-up campaigns.' },
];

export default function DigitalMarketingPage() {
  return (
    <>
      <PageIntro
        label={<Link href={servicesHref} className="hover:underline">Services</Link>}
        title={digitalMarketing.name}
        description="Grow your brand. Reach your audience. Drive results."
        compact
        visual={
          <Image
            src={`${artworkPath}/hero.png`}
            alt=""
            width={1380}
            height={920}
            sizes="(min-width: 1400px) 640px, (min-width: 900px) 46vw, (min-width: 720px) 672px, calc(100vw - 2rem)"
            loading="eager"
            className="marketing-hero-illustration"
          />
        }
      >
        <Button href={contactHref} iconRight={<ArrowUpRight size={16} aria-hidden="true" />}>
          {contactLabel}
        </Button>
        <a href="#marketing-services" className="studio-text-link marketing-explore-link">
          Explore marketing services <ArrowDown size={16} aria-hidden="true" />
        </a>
      </PageIntro>

      <section id="marketing-services" tabIndex={-1} className="marketing-services" aria-labelledby="marketing-services-heading">
        <Container size="wide">
          <div className="studio-section-heading">
            <h2 id="marketing-services-heading">Marketing services</h2>
          </div>
          <div className="marketing-services__intro">
            <p>At Rootline Lab, we help businesses build a powerful digital presence through strategic marketing, creative content, and data-driven solutions. From building brand awareness to generating leads and increasing sales, our digital marketing services are designed to help your business grow in an increasingly competitive digital world.</p>
            <p>Our goal is to turn your digital presence into measurable business growth.</p>
          </div>
          <nav aria-label="Jump to a marketing service" className="marketing-services__index">
            <ul role="list">
              {marketingServices.map(({ id, name }) => (
                <li key={id}>
                  <a href={`#${id}`} className="studio-text-link">{name} <ArrowDown size={14} aria-hidden="true" /></a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="marketing-services__grid">
            {marketingServices.map(({ id, name, description, deliverables }) => {
              const artwork = serviceArtwork[id];
              const Icon = serviceIcons[id];
              return (
                <article key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className="marketing-service">
                  <div className="marketing-service__heading">
                    {artwork ? (
                      <Image className="marketing-service__spot" src={`${artworkPath}/${artwork}`} alt="" width={72} height={72} unoptimized />
                    ) : (
                      <span className="marketing-service__spot marketing-service__spot--icon" aria-hidden="true">
                        <Icon size={30} strokeWidth={1.6} />
                      </span>
                    )}
                    <h3 id={`${id}-title`}>{name}</h3>
                  </div>
                  <p>{description}</p>
                  <ul>
                    {deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="marketing-measurement marketing-reasons" aria-labelledby="marketing-reasons-heading">
        <Container size="wide" className="marketing-measurement__layout">
          <h2 id="marketing-reasons-heading">Why choose Rootline Lab?</h2>
          <dl>
            {reasons.map(({ name, detail }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="marketing-measurement" aria-labelledby="marketing-measurement-heading">
        <Container size="wide" className="marketing-measurement__layout">
          <div>
            <h2 id="marketing-measurement-heading">What we measure</h2>
            <p>We agree on a goal and record a baseline before launching. For ongoing campaigns, monthly reports explain what changed and what to adjust next.</p>
          </div>
          <dl>
            {measurement.map(({ name, detail }) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <ServiceDepartmentLinks department={softwareEngineering} />
      <CTABand
        title="Let’s grow your business."
        subtitle={(
          <>
            Your next stage of growth starts with the right digital strategy.
            <span className="mt-2 block">Whether you’re launching a startup, expanding an established business, or building an e-commerce brand, Rootline Lab is ready to help you move forward.</span>
            <span className="mt-2 block">Let’s build your digital presence together.</span>
            <span className="mt-5 block text-sm">{siteConfig.tagline}</span>
          </>
        )}
        primaryHref={contactHref}
        primaryLabel={contactLabel}
      />
    </>
  );
}
