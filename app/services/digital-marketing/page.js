import Image from 'next/image';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import PageIntro from '@/components/ui/PageIntro';
import CTABand from '@/components/sections/CTABand';
import { digitalMarketing, siteConfig } from '@/data/site';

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

const marketingServices = [
  {
    name: 'Strategy & Branding',
    artwork: 'strategy-branding.png',
    description: 'Decide who you need to reach, how to stand out, and which channels deserve your budget.',
    deliverables: [
      'Market, competitor, and audience research',
      'Brand positioning, voice, logo, and visual guidelines',
      'Lead generation and customer acquisition plan',
    ],
  },
  {
    name: 'Social Media & Content',
    artwork: 'social-content.png',
    description: 'Keep your channels active with a consistent publishing schedule and a recognizable voice.',
    deliverables: [
      'Account management for Facebook, Instagram, LinkedIn, and TikTok',
      'Content calendars, publishing, and community management',
      'Graphics, carousels, reels, video editing, and shoot coordination',
    ],
  },
  {
    name: 'SEO & Website Conversion',
    artwork: 'seo-conversion.png',
    description: 'Help customers find your site and make it easier for them to inquire, book, or buy.',
    deliverables: [
      'SEO audits, keyword research, and technical, on-page, off-page, and local SEO',
      'Landing pages, lead capture, and improvements to forms or checkout',
      'Google Analytics and Search Console setup to track traffic and conversions',
    ],
  },
  {
    name: 'Paid Advertising',
    artwork: 'paid-advertising.png',
    description: 'Plan campaigns around a clear goal, from reaching new audiences to generating leads and sales.',
    deliverables: [
      'Google Search, Display, Shopping, and YouTube campaigns',
      'Facebook, Instagram, LinkedIn, and TikTok ads',
      'Campaign creative, bidding, retargeting, and performance monitoring',
    ],
  },
  {
    name: 'Email & WhatsApp Marketing',
    artwork: 'email-whatsapp.png',
    description: 'Follow up with interested customers and give existing customers a reason to return.',
    deliverables: [
      'Newsletter and promotional email design and management',
      'Automated email sequences and customer follow-ups',
      'WhatsApp Business setup and retention campaigns',
    ],
  },
  {
    name: 'Influencer & Affiliate Marketing',
    artwork: 'influencer-affiliate.png',
    description: 'Reach new audiences through creators and partners whose followers are a good fit for your business.',
    deliverables: [
      'Creator research, outreach, and campaign coordination',
      'Affiliate strategy and partner recruitment',
      'Campaign tracking and performance reporting',
    ],
  },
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
        label="Services"
        title={digitalMarketing.name}
        description="Get found, reach the right customers, and turn more visits into inquiries or sales. We bring campaign strategy, creative, and website engineering together."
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

      <section id="marketing-services" className="marketing-services" aria-labelledby="marketing-services-heading">
        <Container size="wide">
          <div className="studio-section-heading">
            <h2 id="marketing-services-heading">Marketing services</h2>
          </div>
          <div className="marketing-services__grid">
            {marketingServices.map(({ name, artwork, description, deliverables }) => (
              <article key={name} className="marketing-service">
                <div className="marketing-service__heading">
                  <Image src={`${artworkPath}/${artwork}`} alt="" width={72} height={72} unoptimized />
                  <h3>{name}</h3>
                </div>
                <p>{description}</p>
                <ul>
                  {deliverables.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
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

      <CTABand
        title="What would you like to improve?"
        subtitle="Tell us about your business, the customers you want to reach, and what you’ve already tried."
        primaryHref={contactHref}
        primaryLabel={contactLabel}
      />
    </>
  );
}
