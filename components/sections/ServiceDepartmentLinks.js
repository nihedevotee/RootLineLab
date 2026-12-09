import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Container from '@/components/ui/Container';
import { servicesHref } from '@/data/site';

export default function ServiceDepartmentLinks({ department }) {
  return (
    <nav className="department-links" aria-label="Explore other services">
      <Container size="wide" className="department-links__inner">
        <Link href={servicesHref} className="studio-text-link">
          <ArrowLeft size={17} aria-hidden="true" /> All services
        </Link>
        <Link href={department.href} className="studio-text-link">
          {department.name} <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </Container>
    </nav>
  );
}
