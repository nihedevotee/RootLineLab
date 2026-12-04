'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, List } from 'lucide-react';
import Container from '@/components/ui/Container';
import { services } from '@/data/services';

function positionMenu(picker, trigger, menu) {
  const { top, bottom } = trigger.getBoundingClientRect();
  const margin = 14;
  const headerBottom = Math.max(0, document.querySelector('.site-header')?.getBoundingClientRect().bottom ?? 0);
  const above = top - headerBottom - margin;
  const below = document.documentElement.clientHeight - bottom - margin;
  const minimumMenuSpace = Math.min(224, menu.scrollHeight);
  const opensAbove = below < minimumMenuSpace && above > below;
  picker.dataset.placement = opensAbove ? 'above' : 'below';
  menu.style.setProperty('--services-menu-space', `${Math.max(0, opensAbove ? above : below)}px`);
}

function isAtServiceAnchor(section, top) {
  if (window.location.hash !== `#${section.id}`) return false;
  // A deep link reserves room for both navigation bars even if the main header slides away.
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const margin = parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
  return top <= padding + margin + 1;
}

export default function ServicesSubnav() {
  const [activeId, setActiveId] = useState(services[0].id);
  const navRef = useRef(null);
  const pickerRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const activeService = services.find(({ id }) => id === activeId) ?? services[0];

  useEffect(() => {
    const serviceNav = navRef.current;
    const picker = pickerRef.current;
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    const syncActive = () => {
      const sectionLine = Math.max(0, serviceNav.getBoundingClientRect().bottom) + 28;
      const active = services.findLast(({ id }) => {
        const section = document.getElementById(id);
        if (!section) return false;
        const top = section.getBoundingClientRect().top;
        return top <= sectionLine || isAtServiceAnchor(section, top);
      });
      setActiveId(active?.id ?? services[0].id);
      if (picker.open) positionMenu(picker, trigger, menu);
    };
    const closeOutside = (event) => {
      if (picker.open && !picker.contains(event.target)) picker.open = false;
    };

    syncActive();
    window.addEventListener('scroll', syncActive, { passive: true });
    window.addEventListener('resize', syncActive);
    serviceNav.addEventListener('transitionend', syncActive);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      window.removeEventListener('scroll', syncActive);
      window.removeEventListener('resize', syncActive);
      serviceNav.removeEventListener('transitionend', syncActive);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, []);

  const handleOpen = () => {
    const picker = pickerRef.current;
    if (!picker.open) return;
    const menu = menuRef.current;
    positionMenu(picker, triggerRef.current, menu);
    if (menu.contains(document.activeElement)) return;
    const current = menu.querySelector('[aria-current="location"]');
    if (current) menu.scrollTop = current.offsetTop - (menu.clientHeight - current.offsetHeight) / 2;
  };

  const handleKeyDown = (event) => {
    const picker = pickerRef.current;
    const trigger = triggerRef.current;
    const menu = menuRef.current;
    if (event.key === 'Escape' && picker.open) {
      event.preventDefault();
      picker.open = false;
      trigger.focus({ preventScroll: true });
      return;
    }

    const isArrow = event.key === 'ArrowDown' || event.key === 'ArrowUp';
    if (!isArrow && (!picker.open || (event.key !== 'Home' && event.key !== 'End'))) return;
    event.preventDefault();
    if (!picker.open) {
      picker.open = true;
      positionMenu(picker, trigger, menu);
    }

    const links = Array.from(menu.querySelectorAll('a'));
    const focused = links.indexOf(document.activeElement);
    if (event.key === 'Home') links[0].focus();
    else if (event.key === 'End') links.at(-1).focus();
    else if (focused < 0) menu.querySelector('[aria-current="location"]').focus();
    else links[Math.min(links.length - 1, Math.max(0, focused + (event.key === 'ArrowDown' ? 1 : -1)))].focus();
  };

  return (
    <nav ref={navRef} aria-label="Services sub-navigation" className="services-jump">
      <Container size="wide" className="services-jump__inner">
        <details ref={pickerRef} className="services-jump__picker" onToggle={handleOpen} onKeyDown={handleKeyDown}>
          <summary ref={triggerRef} className="services-jump__trigger">
            <span className="services-jump__icon"><List size={17} aria-hidden="true" /></span>
            <span className="services-jump__text">
              <span className="services-jump__label">Jump to a service</span>
              <span className="services-jump__value">{activeService.title}</span>
            </span>
            <ChevronDown className="services-jump__chevron" size={18} aria-hidden="true" />
          </summary>
          <ul ref={menuRef} className="services-jump__menu" role="list" data-lenis-prevent>
            {services.map(({ id, title }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={id === activeId ? 'location' : undefined}
                  onClick={() => { pickerRef.current.open = false; }}
                >
                  <span>{title}</span>
                  {id === activeId && <Check size={16} aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </Container>
    </nav>
  );
}
