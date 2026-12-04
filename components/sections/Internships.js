import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { siteConfig } from '@/data/site';

const areas = [
  {
    title: 'Client outreach',
    description: 'Research businesses, learn to write relevant outreach, and organize follow-ups for web and software projects.',
  },
  {
    title: 'Marketing',
    description: 'Learn how a software studio explains its services, presents its projects, and reaches the businesses it can help.',
  },
];

export default function Internships() {
  const subject = encodeURIComponent('Internship enquiry');

  return (
    <section id="internships" className="internships" aria-labelledby="internships-title">
      <Container size="wide">
        <div className="internships__layout">
          <header className="internships__intro">
            <h2 id="internships-title">Internships</h2>
            <p>Get to know how a software studio finds clients and communicates its work.</p>
            <Link href="/team#interns" className="studio-text-link">
              Meet the interns <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </header>
          <div className="internships__details">
            <ul className="internships__areas" aria-label="Internship areas">
              {areas.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
            <div className="internships__enquiries">
              <div>
                <h3>Interested in the next intake?</h3>
                <p>Tell us which area you’re interested in and ask about availability.</p>
              </div>
              <Button
                href={`mailto:${siteConfig.email}?subject=${subject}`}
                iconRight={<ArrowUpRight aria-hidden="true" size={17} />}
              >
                Ask about internships
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
