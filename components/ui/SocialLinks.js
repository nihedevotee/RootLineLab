import Image from 'next/image';
import { siteConfig } from '@/data/site';

export default function SocialLinks({ showLabels = false, includeWhatsApp = false }) {
  const links = includeWhatsApp
    ? [...siteConfig.socialLinks, siteConfig.whatsApp]
    : siteConfig.socialLinks;

  return (
    <ul className="social-links" role="list">
      {links.map(({ name, href, icon }) => (
        <li key={name}>
          <a href={href} aria-label={`Rootline Lab on ${name}`}>
            <span className="social-links__icon">
              <Image src={icon} alt="" width={20} height={20} />
            </span>
            {showLabels && <span className="social-links__label">{name}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
