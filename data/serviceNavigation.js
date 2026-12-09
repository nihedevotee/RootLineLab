import { digitalMarketing, softwareEngineering } from './site';

export const serviceMenuGroups = [
  {
    ...softwareEngineering,
    links: [
      ['Website Development', 'website-development'],
      ['Web Applications', 'web-application-development'],
      ['Mobile Apps', 'mobile-app-development'],
      ['Custom Software', 'custom-software-development'],
      ['SaaS Engineering', 'saas-development'],
      ['UI/UX Design', 'ui-ux-design'],
      ['ERP Solutions', 'erp-business-management-solutions'],
    ].map(([name, id]) => ({ name, href: `${softwareEngineering.href}#${id}` })),
  },
  {
    ...digitalMarketing,
    links: [
      ['Social Media Management', 'social-media-management'],
      ['Social Media Ads', 'social-media-marketing-advertising'],
      ['Content & Design', 'content-creation-design'],
      ['Branding', 'branding-brand-identity'],
      ['SEO', 'search-engine-optimization'],
      ['Website Conversion', 'website-conversion-marketing'],
      ['Google Ads (SEM)', 'search-engine-marketing'],
    ].map(([name, id]) => ({ name, href: `${digitalMarketing.href}#${id}` })),
  },
];
