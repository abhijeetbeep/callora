import { ArrowRight, ChevronRight } from 'lucide-react';
import { LiveProductShowcaseSection } from '../components/LiveProductShowcaseSection';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface ShowcasePageProps {
  onNavigate: (path: string) => void;
}

export function ShowcasePage({ onNavigate }: ShowcasePageProps) {
  return (
    <main className="min-h-screen bg-white pt-24 sm:pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-14">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-[#475569]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#2563EB] transition-colors"
          >
            Home
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
          <span className="font-semibold text-[#0F172A]">Live Product Showcase</span>
        </nav>

        <section className="rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF]/75 via-[#F8FBFF] to-white p-8 sm:p-12 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            CALLORA SOFTWARE SHOWCASE
          </p>
          <h1
            className="max-w-3xl font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A]"
            style={{ textWrap: 'balance' }}
          >
            Interactive Business Platforms Built to Be Used.
          </h1>
          <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-[#475569]">
            Test seven working enterprise software demos directly in your browser—spanning CRM, LMS, e-commerce, studio booking, multi-tenant SaaS, property portals, and ERP—plus our proprietary product labs.
          </p>
        </section>

        <LiveProductShowcaseSection />

        <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-3xl border border-[#DBEAFE] bg-[#EFF6FF] p-8 sm:p-10">
          <div className="space-y-1.5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A]">
              Need a Custom Platform Like These?
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Partner with Callora for dedicated Staff Augmentation, Tech &amp; Development, or AI-integrated platforms.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl("Hello Callora! I explored your Live Product Showcase and would like to discuss building a custom platform.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#BBF7D0] bg-white px-5 py-3 text-sm font-semibold text-[#15803D] hover:bg-[#F0FDF4]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>Talk on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onNavigate('/appointment?service=Tech%20%26%20Development')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
