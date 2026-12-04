'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu } from 'lucide-react';
import Container from '@/components/ui/Container';
import Logo from '@/components/ui/Logo';
import MenuOverlay from '@/components/layout/MenuOverlay';
import { primaryNavLinks } from '@/data/site';

const KEEP_VISIBLE_NEAR_TOP = 96;
const HIDE_AFTER_SCROLL = 28;
const REVEAL_AFTER_SCROLL = 14;

export default function Navbar() {
  const [menuPath, setMenuPath] = useState(null);
  const headerRef = useRef(null);
  const pathname = usePathname();
  const isMenuOpen = menuPath === pathname;
  const isHome = pathname === '/';
  const usesReadingHeader =
    pathname === '/services' || pathname.startsWith('/blog/') || pathname.startsWith('/case-studies/');

  useEffect(() => {
    const header = headerRef.current;
    const compact = window.matchMedia('(width < 900px)');
    const short = window.matchMedia('(max-height: 480px)');
    const scrollPosition = () => Math.max(0, window.scrollY);
    let lastY = scrollPosition();
    let turnY = lastY;
    let direction = 0;

    const showHeader = () => {
      delete header.dataset.scrollHidden;
      lastY = scrollPosition();
      turnY = lastY;
      direction = 0;
    };

    const onScroll = () => {
      if (short.matches || (!compact.matches && !usesReadingHeader)) return;

      const y = scrollPosition();
      if (
        y <= KEEP_VISIBLE_NEAR_TOP ||
        document.documentElement.classList.contains('rl-scroll-lock') ||
        header.querySelector(':focus-visible')
      ) {
        showHeader();
        return;
      }

      const delta = y - lastY;
      if (!delta) return;
      const nextDirection = Math.sign(delta);
      if (nextDirection !== direction) {
        direction = nextDirection;
        turnY = lastY;
      }
      lastY = y;

      if (y - turnY >= HIDE_AFTER_SCROLL) header.dataset.scrollHidden = 'true';
      else if (turnY - y >= REVEAL_AFTER_SCROLL) delete header.dataset.scrollHidden;
    };

    showHeader();
    if (isMenuOpen) return;

    // Reset for browser history, section jumps, viewport changes and keyboard entry.
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('hashchange', showHeader);
    window.addEventListener('pageshow', showHeader);
    header.addEventListener('focusin', showHeader);
    compact.addEventListener('change', showHeader);
    short.addEventListener('change', showHeader);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('hashchange', showHeader);
      window.removeEventListener('pageshow', showHeader);
      header.removeEventListener('focusin', showHeader);
      compact.removeEventListener('change', showHeader);
      short.removeEventListener('change', showHeader);
      showHeader();
    };
  }, [pathname, isMenuOpen, usesReadingHeader]);

  return (
    <>
      <header ref={headerRef} className={isHome ? 'site-header site-header--home dark-section' : 'site-header'}>
        <Container size="wide" className="site-header__inner">
          <Logo light={isHome} height={35} className="site-header__logo" imageClassName="h-8 w-auto sm:h-9" />
          <nav className="site-header__nav" aria-label="Primary navigation">
            {primaryNavLinks.map(({ name, href }) => {
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link key={href} href={href} aria-current={active ? 'page' : undefined}>{name}</Link>
              );
            })}
          </nav>
          <div className="site-header__actions">
            <Link href="/contact" className="site-header__contact" aria-current={pathname === '/contact' ? 'page' : undefined}>
              <span className="site-header__contact-short">Contact</span>
              <span className="site-header__contact-long">Start a project</span>
              <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
            <button
              type="button"
              className="site-header__menu"
              aria-label="Open site menu"
              aria-haspopup="dialog"
              aria-controls="site-menu"
              aria-expanded={isMenuOpen}
              onClick={() => setMenuPath(pathname)}
            >
              <Menu aria-hidden="true" size={20} />
            </button>
          </div>
        </Container>
      </header>
      <MenuOverlay isOpen={isMenuOpen} onClose={() => setMenuPath(null)} />
    </>
  );
}
