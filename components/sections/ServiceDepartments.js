import Link from 'next/link';
import { ArrowUpRight, Code2, Megaphone } from 'lucide-react';
import { digitalMarketing, serviceDepartments, softwareEngineering } from '@/data/site';

const departmentIcons = {
  [softwareEngineering.id]: Code2,
  [digitalMarketing.id]: Megaphone,
};

export default function ServiceDepartments() {
  return (
    <nav aria-label="Service departments">
      <ul className="service-departments" role="list">
        {serviceDepartments.map(({ id, name, href, description }) => {
          const Icon = departmentIcons[id];
          return (
            <li key={id}>
              <Link href={href} aria-label={name} className="service-department">
                <span className="service-department__icon"><Icon size={22} aria-hidden="true" /></span>
                <span className="service-department__copy">
                  <span className="service-department__name">{name}</span>
                  <span className="service-department__summary">{description}</span>
                </span>
                <ArrowUpRight className="service-department__arrow" size={19} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
