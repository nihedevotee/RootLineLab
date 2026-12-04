import { portfolioProjects } from './portfolioProjects';

export const caseStudies = [
  ...portfolioProjects,
  {
    slug: 'rootline-lab-website',
    title: 'Rootline Lab website',
    type: 'studio',
    organization: 'Rootline Lab',
    industry: 'Software & technology',
    service: 'Web design and development',
    summary: 'A studio website that brings engineering services, project stories, and the people behind the work into one place.',
    challenge: 'Visitors needed a clearer way to understand what the studio builds, explore relevant work, and reach the right page on a phone or laptop.',
    approach: 'We rebuilt the main navigation around common journeys, shortened the page introductions, and put the inquiry and services links within the opening screen. Project details use a shared content model so new work can be published without rebuilding the layout.',
    outcome: 'The site brings service navigation, a project library, leadership profiles, and a direct inquiry form into one responsive experience. The Team page pairs an interactive root illustration with profile links and a static SVG fallback.',
    deliverables: [
      'Responsive public website and shared navigation',
      'Project index and individual case study pages',
      'Interactive Team experience with shareable profiles',
      'Project inquiry form and confirmation flow',
    ],
    stack: [
      { label: 'Application', items: ['Next.js App Router', 'React'] },
      { label: 'Design system', items: ['Tailwind CSS', 'CSS'] },
      { label: 'Animation & graphics', items: ['Three.js', 'Framer Motion'] },
      { label: 'Contact email', items: ['Nodemailer', 'SMTP'] },
    ],
    cover: {
      label: 'Team experience',
      src: '/rootline-team-preview.webp',
      alt: 'Rootline Lab’s Team page with its custom interactive root illustration',
      caption: 'Each branch of the custom root illustration opens a leadership profile.',
    },
    gallery: [
      {
        label: 'Homepage',
        src: '/rootline-site-preview.webp',
        alt: 'Rootline Lab’s teal homepage showing the original headline and device mockups',
        caption: 'The original homepage design gives prospective clients a clear path to services and project inquiries.',
      },
    ],
  },
  {
    slug: 'omnichannel-retail-inventory-engine',
    title: 'Omnichannel retail inventory engine',
    type: 'concept',
    industry: 'Retail & e-commerce',
    service: 'E-commerce development',
    summary: 'A concept for keeping online stock in sync with multiple stores and warehouses.',
    challenge: 'Retailers selling in several locations can show inventory online that has already sold in a store. That can cause manual reconciliations and order cancellations.',
    approach: 'A central inventory service would receive sales and returns from point-of-sale terminals and publish stock updates to the storefront. The design also accounts for delayed, duplicate, or out-of-order updates.',
    outcome: 'The design goal is to reduce cancellations caused by stale stock data and shorten the time staff spend reconciling counts.',
    deliverables: ['Customer storefront', 'Branch inventory portal', 'Point-of-sale synchronization', 'Sales and inventory reporting'],
    stack: [
      { label: 'Storefront', items: ['Next.js', 'React', 'Tailwind CSS'] },
      { label: 'Inventory service', items: ['Node.js', 'PostgreSQL', 'Redis'] },
    ],
  },
  {
    slug: 'specialty-clinic-patient-portal-hub',
    title: 'Clinic scheduling and patient portal',
    type: 'concept',
    industry: 'Healthcare & clinics',
    service: 'Web application development',
    summary: 'A concept for appointment booking, front-desk coordination, and role-based access.',
    challenge: 'Appointment requests spread across phone calls and messages can make availability and handoffs hard for patients and clinic staff to track.',
    approach: 'A shared scheduling service would support booking, rescheduling, and reminders. Separate patient, practitioner, and reception views would limit access to the information each group needs.',
    outcome: 'The design goal is to make availability easier to see, reduce scheduling conflicts, and give the front desk one place to track appointments.',
    deliverables: ['Self-service appointment booking', 'Practitioner schedule', 'Reception check-in and queue', 'Appointment reminders'],
    stack: [
      { label: 'Patient and staff interfaces', items: ['React', 'Tailwind CSS'] },
      { label: 'Scheduling service', items: ['Node.js', 'Express', 'PostgreSQL', 'Docker'] },
    ],
  },
  {
    slug: 'supply-chain-fleet-telemetry-dispatch',
    title: 'Fleet telemetry and dispatch system',
    type: 'concept',
    industry: 'Logistics & fleet',
    service: 'Custom software development',
    summary: 'A concept for dispatch planning, trip status, and digital proof of delivery.',
    challenge: 'Phone updates and paper delivery records can leave dispatchers without a dependable view of where shipments are or what happened at a stop.',
    approach: 'A dispatch map would combine trip milestones and location updates. A mobile driver interface would support status updates, exception reporting, and proof of delivery.',
    outcome: 'The design goal is to give dispatchers a shared view of active trips and make delivery records easier to retrieve.',
    deliverables: ['Dispatch console', 'Driver trip checklist', 'Shipment status page', 'Delivery and exception reporting'],
    stack: [
      { label: 'Interfaces and mapping', items: ['React', 'Tailwind CSS', 'Mapbox'] },
      { label: 'Trip data and updates', items: ['Node.js', 'PostgreSQL', 'WebSockets'] },
    ],
  },
];

export function projectTypeLabel(type) {
  if (type === 'studio') return 'Studio project';
  if (type === 'client') return 'Client project';
  if (type === 'portfolio') return 'Portfolio project';
  return 'Concept';
}
