import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Code2, Megaphone } from 'lucide-react';
import { digitalMarketing, servicesHref, softwareEngineering } from '@/data/site';

const departmentIcons = {
  [softwareEngineering.id]: Code2,
  [digitalMarketing.id]: Megaphone,
};

export function ServiceMenuIcon({ id }) {
  const Icon = departmentIcons[id];
  return <span className="service-menu-icon"><Icon size={19} aria-hidden="true" /></span>;
}

export function ServiceMenuLinks({ department, onNavigate }) {
  function handleSectionClick(event) {
    if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      onNavigate();
    }
  }

  return (
    <>
      <ul className="service-menu-links" role="list">
        {department.links.map(({ name, href }) => (
          <li key={href}>
            <a href={href} onClick={handleSectionClick}>
              {name}<ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <Link href={department.href} onNavigate={onNavigate} className="service-menu-all" aria-label={`View all ${department.name} services`}>
        View all <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </>
  );
}

export function AllServicesLink({ onNavigate }) {
  return (
    <Link href={servicesHref} onNavigate={onNavigate} className="service-menu-all">
      All services <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}
