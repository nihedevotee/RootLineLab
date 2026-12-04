import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import DrawingFrame from '@/components/team/DrawingFrame';
import { interns } from '@/data/interns';

export default function InternRoster() {
  return (
    <section id="interns" className="intern-roster" aria-labelledby="interns-title">
      <div className="team-shell">
        <header className="intern-roster__header">
          <h2 id="interns-title" className="team-section-title">Meet our interns</h2>
          <Link href="/careers#internships" className="studio-text-link">
            Explore internships <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </header>

        <ul className="intern-roster__grid">
          {interns.map(({ name, role, focus, portrait }) => (
            <li key={name} className="intern-roster__person">
              <div className="intern-roster__avatar" aria-hidden="true">
                <DrawingFrame>
                  {portrait ? (
                    <Image src={portrait} alt="" fill sizes="(min-width: 640px) 88px, 72px" />
                  ) : (
                    <span className="intern-roster__initials">
                      {name.split(' ').slice(0, 2).map((word) => word[0]).join('')}
                    </span>
                  )}
                </DrawingFrame>
              </div>
              <div className="intern-roster__details">
                <h3>{name}</h3>
                <p className="intern-roster__role">{role}</p>
                {focus && <p className="intern-roster__focus">{focus}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
