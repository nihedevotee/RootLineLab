import TeamExperience from '@/components/team/TeamExperience';
import InternRoster from '@/components/team/InternRoster';
import CTABand from '@/components/sections/CTABand';
import { team, publicLinks } from '@/data/team';
import { siteConfig } from '@/data/site';

export const metadata = {
  title: 'Team',
  description:
    'Meet Rootline Lab’s founders, directors, and interns working across software engineering, product design, quality assurance, client outreach, and marketing.',
  alternates: { canonical: '/team' },
  openGraph: {
    title: `Team | ${siteConfig.name}`,
    description: 'Meet the founders, directors, and interns behind Rootline Lab in Dhaka.',
    url: `${siteConfig.url}/team`,
  },
};

export default function TeamPage() {
  // Only confirmed facts: names and titles, plus portfolio links the company has verified.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    employee: team.map((m) => {
      const sameAs = publicLinks(m)
        .filter((l) => l.kind === 'portfolio')
        .map((l) => l.href);
      return {
        '@type': 'Person',
        name: m.name,
        jobTitle: m.role,
        worksFor: { '@type': 'Organization', name: siteConfig.name },
        ...(sameAs.length ? { sameAs } : {}),
      };
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <TeamExperience internRoster={<InternRoster />} />
      <CTABand
        title="Work with the people behind the systems."
        subtitle="Share what you are building. Our leads review every submission and schedule a discovery call within 24 hours."
      />
    </>
  );
}
