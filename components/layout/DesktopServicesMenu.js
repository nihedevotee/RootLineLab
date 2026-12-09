'use client';

import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { serviceMenuGroups } from '@/data/serviceNavigation';
import { AllServicesLink, ServiceMenuIcon, ServiceMenuLinks } from './ServiceMenuLinks';

export default function DesktopServicesMenu({ active, open, onToggle, onClose }) {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const container = containerRef.current;
    const desktop = window.matchMedia('(min-width: 900px)');
    const closeOutside = (event) => {
      if (!container.contains(event.target)) onClose();
    };
    const closeOnResize = (event) => {
      if (!event.matches) onClose();
    };

    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    window.addEventListener('popstate', onClose);
    desktop.addEventListener('change', closeOnResize);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
      window.removeEventListener('popstate', onClose);
      desktop.removeEventListener('change', closeOnResize);
    };
  }, [open, onClose]);

  function handleKeyDown(event) {
    if (event.key !== 'Escape' || !open) return;
    event.preventDefault();
    onClose();
    triggerRef.current.focus({ preventScroll: true });
  }

  return (
    <div ref={containerRef} className="site-header__services" onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        className="site-header__service-trigger"
        aria-expanded={open}
        aria-controls="desktop-services-panel"
        data-active={active || undefined}
        onClick={onToggle}
      >
        Services <ChevronDown size={15} aria-hidden="true" />
      </button>
      <div id="desktop-services-panel" className="services-panel" hidden={!open} data-lenis-prevent>
        <div className="services-panel__grid">
          {serviceMenuGroups.map((department) => (
            <section key={department.id} aria-labelledby={`header-${department.id}`} className="services-panel__department">
              <div className="services-panel__heading">
                <ServiceMenuIcon id={department.id} />
                <h2 id={`header-${department.id}`}>{department.name}</h2>
              </div>
              <ServiceMenuLinks department={department} onNavigate={onClose} />
            </section>
          ))}
        </div>
        <div className="services-panel__footer"><AllServicesLink onNavigate={onClose} /></div>
      </div>
    </div>
  );
}
