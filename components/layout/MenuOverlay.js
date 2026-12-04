'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, X } from 'lucide-react';
import { siteConfig } from '@/data/site';
import { wrapDialogFocus } from '@/lib/utils';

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
              <Link href={href} aria-current={pathname === href ? 'page' : undefined} onClick={() => dialogRef.current.close()}>
                {name}<ArrowUpRight aria-hidden="true" size={17} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="site-menu__location">{siteConfig.location}</p>
    </dialog>
  );
}
