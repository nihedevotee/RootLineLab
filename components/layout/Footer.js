'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Copy } from 'lucide-react';
import Container from '@/components/ui/Container';
import Logo from '@/components/ui/Logo';
import SocialLinks from '@/components/ui/SocialLinks';
import { serviceDepartments, servicesHref, siteConfig } from '@/data/site';

export default function Footer() {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Select the email address to copy it');
    }
  }

  return (
    <footer id="site-footer" className="studio-footer">
      <Container size="wide">
        <div className="studio-footer__grid">
          <div className="studio-footer__brand">
            <Logo height={42} imageClassName="h-10 w-auto" />
            <p>Software engineering and digital marketing from {siteConfig.location}.</p>
            <div className="studio-footer__email">
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              <button type="button" aria-label="Copy email address" onClick={copyEmail}>
                {copyStatus === 'Email copied' ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
              </button>
            </div>
            <p role="status" className="studio-footer__status">{copyStatus}</p>
            <nav aria-label="Social media and WhatsApp">
              <SocialLinks includeWhatsApp />
            </nav>
          </div>
          <nav aria-label="Footer services" className="studio-footer__nav">
            <h2>Services</h2>
            <ul className="studio-footer__departments">
              {serviceDepartments.map(({ href, name }) => (
                <li key={href}><Link href={href}>{name}</Link></li>
              ))}
              <li><Link href={servicesHref}>All services</Link></li>
            </ul>
          </nav>
          <nav aria-label="Footer studio links" className="studio-footer__nav">
            <h2>Studio</h2>
            <ul>
              {siteConfig.footerLinks.company.map(({ href, name }) => (
                <li key={href}><Link href={href}>{name}</Link></li>
              ))}
              <li><Link href="/blog">Engineering blog</Link></li>
            </ul>
          </nav>
        </div>
        <div className="studio-footer__bottom">
          <span>© {siteConfig.legalName}</span>
          <Link href="/contact">Contact</Link>
        </div>
      </Container>
    </footer>
  );
}
