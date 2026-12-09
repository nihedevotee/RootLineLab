export const servicesHref = '/services';

export const softwareEngineering = {
  id: 'software-design-engineering',
  name: 'Software Design & Engineering',
  href: `${servicesHref}/software-design-engineering`,
  description: 'Websites, web applications, mobile apps, custom software, SaaS engineering, UI/UX design, ERP, and other software solutions.',
};

export const digitalMarketing = {
  id: 'digital-marketing',
  name: 'Digital Marketing',
  href: `${servicesHref}/digital-marketing`,
  description: 'Social media, content, branding, SEO, paid campaigns, conversion optimization, and customer retention.',
};

export const serviceDepartments = [softwareEngineering, digitalMarketing];

const whatsAppNumber = '+880 1915-622447';

export const siteConfig = {
  name: 'Rootline Lab',
  legalName: 'Rootline Lab Software Ltd.',
  tagline: 'Building smart software for modern businesses.',
  heroStatement: 'Your business is unique. Your software should be, too.',
  introCopy: 'At Rootline Lab, we build websites, applications, and custom software, and help businesses reach more customers through digital marketing.',
  email: 'rootlinelab.info@gmail.com',
  location: 'Dhaka, Bangladesh',
  phone: '+880 1700-000000', // Owner can update
  whatsApp: {
    name: 'WhatsApp',
    number: whatsAppNumber,
    href: `https://wa.me/${whatsAppNumber.replace(/\D/g, '')}`,
    icon: '/social/whatsapp.svg',
  },
  hours: 'Sun – Thu: 10:00 AM – 7:00 PM (GMT+6)',
  founded: '2024',
  url: 'https://rootlinelab.com',
  socialLinks: [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/rootlinelab_offical?lqvp=Z2FsdzVqOTZ5aGFk',
      icon: '/social/instagram.svg',
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/share/1KXqvdXjf7/',
      icon: '/social/facebook.svg',
    },
  ],
  navLinks: [
    { name: 'Home', href: '/', index: '01' },
    { name: 'Services', href: servicesHref, index: '02' },
    { name: 'Solutions', href: '/solutions', index: '03' },
    { name: 'Products', href: '/products', index: '04' },
    { name: 'Industries', href: '/industries', index: '05' },
    { name: 'Work', href: '/case-studies', index: '06' },
    { name: 'About', href: '/about', index: '07' },
    { name: 'Team', href: '/team', index: '08' },
    { name: 'Careers', href: '/careers', index: '09' },
    { name: 'Blog', href: '/blog', index: '10' },
    { name: 'Contact', href: '/contact', index: '11' },
  ],
  capabilities: [
    'Web Applications',
    'Mobile Apps',
    'SaaS Platforms',
    'Custom ERPs',
    'API Integrations',
    'UI/UX Design',
    'E-commerce Systems',
    'Enterprise WordPress',
    'Cloud Architecture',
    'Performance Auditing',
  ],
  footerLinks: {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Leadership Team', href: '/team' },
      { name: 'Solutions', href: '/solutions' },
      { name: 'Products & Platforms', href: '/products' },
      { name: 'Industries', href: '/industries' },
      { name: 'Work', href: '/case-studies' },
      { name: 'Careers', href: '/careers' },
      { name: 'Internships', href: '/careers#internships' },
    ],
    resources: [
      { name: 'Engineering Blog', href: '/blog' },
      { name: 'Contact & Inquiries', href: '/contact' },
      { name: 'Request a Quote', href: '/contact' },
      { name: 'Client Portal', href: '/contact' },
    ],
  },
};

export const primaryNavLinks = [servicesHref, '/case-studies', '/about', '/team', '/careers']
  .map((href) => siteConfig.navLinks.find((link) => link.href === href));
