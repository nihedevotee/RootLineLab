import { Suspense } from 'react';
import Container from '@/components/ui/Container';
import PageIntro from '@/components/ui/PageIntro';
import ContactForm from '@/components/sections/ContactForm';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import SocialLinks from '@/components/ui/SocialLinks';
import { marketingServices } from '@/data/digitalMarketing';
import { digitalMarketing, siteConfig } from '@/data/site';
import { Mail, MapPin, Clock, CheckCircle2, MessageCircle } from 'lucide-react';

export const metadata = {
  title: 'Start a project',
  alternates: { canonical: '/contact' },
  description:
    'Contact Rootline Lab in Dhaka, Bangladesh to discuss custom software, web design and development, or digital marketing.',
};

const marketingOptions = marketingServices.map(({ id, name }) => ({ id, name }));

async function ProjectInquiry({ searchParams }) {
  const { service } = await searchParams;
  const initialService = service === digitalMarketing.id ? digitalMarketing.name : '';
  return <ContactForm key={initialService} initialService={initialService} marketingOptions={marketingOptions} />;
}

export default function ContactPage({ searchParams }) {
  return (
    <div className="bg-[#FBFAF2] pb-20">
      <PageIntro
        label="Contact"
        title="Tell us about your project."
        description="Tell us what you want to build or where you need help with software, design, or digital marketing."
      />
      <Container size="wide" className="pt-8 sm:pt-12">
        {/* Two-Column Grid: Form Left, Info Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Form */}
          <div className="lg:col-span-7">
            <Suspense fallback={<p role="status" className="p-6">Loading the inquiry form…</p>}>
              <ProjectInquiry searchParams={searchParams} />
            </Suspense>
          </div>

          {/* Right Column: Contact Details & Promises */}
          <div className="lg:col-span-5 space-y-8">
            {/* Direct Details Card */}
            <RevealOnScroll
              delay={0.1}
              className="bg-gradient-to-br from-[#146375] to-[#0E3D47] text-[#FBFAF2] rounded-3xl p-8 sm:p-9 border border-[#3C8D70]/40 shadow-xl space-y-6"
            >
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#99CB5B] font-semibold mb-1">
                  Dhaka Headquarters
                </p>
                <h3 className="text-2xl font-bold text-white tracking-tight">
                  Rootline Lab Studio
                </h3>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D4EA50] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#F5EFB3]/75 font-mono">Location</p>
                    <p className="text-sm font-medium text-white">{siteConfig.location}</p>
                    <p className="text-xs text-[#F5EFB3]/60 mt-0.5">Serving clients locally and internationally</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#99CB5B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-neutral-400 font-mono">Primary Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-semibold text-[#D4EA50] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MessageCircle aria-hidden="true" className="w-5 h-5 text-[#99CB5B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-[#F5EFB3]/75 font-mono">WhatsApp</p>
                    <a
                      href={siteConfig.whatsApp.href}
                      aria-label={`Chat with Rootline Lab on WhatsApp at ${siteConfig.whatsApp.number}`}
                      className="text-sm font-semibold text-[#D4EA50] hover:underline"
                    >
                      {siteConfig.whatsApp.number}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#3C8D70] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-neutral-400 font-mono">Working Hours</p>
                    <p className="text-sm font-medium text-white">{siteConfig.hours}</p>
                    <p className="text-xs text-neutral-400 mt-0.5">Prompt response guarantee</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-xs text-[#99CB5B] font-mono">
                  <span className="w-2 h-2 rounded-full bg-[#99CB5B] animate-pulse" />
                  <span>We reply within 24 hours</span>
                </div>
              </div>
            </RevealOnScroll>

            {/* What to Expect Card */}
            <RevealOnScroll
              delay={0.2}
              className="bg-[#FBFAF2] border border-[#146375]/15 rounded-3xl p-8 sm:p-9 shadow-sm space-y-4"
            >
              <h4 className="text-lg font-bold text-[#0B2A33] tracking-tight">
                What happens after you reach out?
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-[#0B2A33]/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3C8D70] shrink-0 mt-0.5" />
                  <span><strong>NDA & Privacy:</strong> Your proprietary concepts and business information are treated with strict confidentiality.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3C8D70] shrink-0 mt-0.5" />
                  <span><strong>Project scoping.</strong> A specialist reviews your goals and identifies what the work would involve.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#3C8D70] shrink-0 mt-0.5" />
                  <span><strong>Transparent Estimate:</strong> You receive a structured scope breakdown with milestone deliverables and timeline options.</span>
                </li>
              </ul>
            </RevealOnScroll>

            <section className="contact-social" aria-labelledby="contact-social-heading">
              <h2 id="contact-social-heading">Follow Rootline Lab</h2>
              <SocialLinks showLabels />
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
