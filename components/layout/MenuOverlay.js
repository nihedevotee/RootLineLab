'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, X } from 'lucide-react';
import { servicesHref, siteConfig } from '@/data/site';
import { serviceMenuGroups } from '@/data/serviceNavigation';
import { wrapDialogFocus } from '@/lib/utils';
import { AllServicesLink, ServiceMenuIcon, ServiceMenuLinks } from './ServiceMenuLinks';

function MobileServicesMenu({ active, onNavigate }) {
  const [expanded, setExpanded] = useState(false);
  const [activeDepartment, setActiveDepartment] = useState(null);

  return (
    <>
      <button
        type="button"
        className="site-menu__services-trigger"
        aria-expanded={expanded}
        aria-controls="mobile-services-panel"
        data-active={active || undefined}
        onClick={() => setExpanded(!expanded)}
      >
        Services <ChevronDown size={18} aria-hidden="true" />
      </button>
      <div id="mobile-services-panel" className="mobile-services" hidden={!expanded}>
        {serviceMenuGroups.map((department) => {
          const open = activeDepartment === department.id;
          const id = `mobile-${department.id}`;
          return (
            <div key={department.id} className="mobile-services__department">
              <button
                type="button"
                className="mobile-services__department-trigger"
                aria-controls={id}
                aria-expanded={open}
                onClick={() => setActiveDepartment(open ? null : department.id)}
              >
                <ServiceMenuIcon id={department.id} />
                <span>{department.name}</span>
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div id={id} hidden={!open} className="mobile-services__links">
                <ServiceMenuLinks department={department} onNavigate={onNavigate} />
              </div>
            </div>
          );
        })}
        <AllServicesLink onNavigate={onNavigate} />
      </div>
    </>
  );
}

export default function MenuOverlay({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen) {
      if (dialog.open) dialog.close();
      return;
    }

    dialog.showModal();
    document.documentElement.classList.add('rl-scroll-lock');
    return () => {
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('rl-scroll-lock');
    };
  }, [isOpen]);

  return (
    <dialog id="site-menu" ref={dialogRef} className="site-menu" aria-labelledby="site-menu-title" onClose={onClose} onKeyDown={wrapDialogFocus} data-lenis-prevent>
      <div className="site-menu__header">
        <h2 id="site-menu-title">Explore Rootline Lab</h2>
        <button type="button" autoFocus onClick={() => dialogRef.current.close()} aria-label="Close site menu">
          <X aria-hidden="true" size={23} />
        </button>
      </div>
      <nav aria-label="All site pages">
        <ul className="site-menu__links">
          {siteConfig.navLinks.map(({ href, name }) => (
            <li key={href}>
              {href === servicesHref ? (
                <MobileServicesMenu
                  active={pathname === href || pathname.startsWith(`${href}/`)}
                  onNavigate={() => dialogRef.current.close()}
                />
              ) : (
                <Link href={href} aria-current={pathname === href ? 'page' : undefined} onNavigate={() => dialogRef.current.close()}>
                  {name}<ArrowUpRight aria-hidden="true" size={17} />
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <p className="site-menu__location">{siteConfig.location}</p>
    </dialog>
  );
}
