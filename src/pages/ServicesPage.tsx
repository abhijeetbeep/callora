import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CALLORA_SERVICES, ServiceItem } from '../data/calloraData';
import { ServiceCard } from '../components/ServiceCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface ServicesPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

const DETAIL_EASE = [0.22, 1, 0.36, 1] as const;

export function ServicesPage({ slug, onNavigate }: ServicesPageProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const activeService: ServiceItem | undefined = slug
    ? CALLORA_SERVICES.find((s) => s.slug === slug)
    : undefined;

  if (slug && activeService) {
    const whatsappMessage = `Hello Callora! I'm interested in your ${activeService.title} services. I would like to discuss my requirements.`;

    return (
      <main className="min-h-screen bg-white pt-28 pb-20">
        <motion.div
          key={activeService.slug}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0.12 : 0.32, ease: DETAIL_EASE }}
          className="mx-auto max-w-6xl px-6 space-y-12"
        >
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Services</span>
          </button>

          <section
            className={`rounded-3xl border p-8 sm:p-12 space-y-6 ${
              activeService.isPrimary
                ? 'border-[#93C5FD] bg-gradient-to-br from-[#EFF6FF]/75 via-[#F8FBFF] to-white'
                : 'border-[#E2E8F0] bg-[#F8FBFF]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-xs font-bold text-[#2563EB]">
                SERVICE {activeService.index} · {activeService.isPrimary ? 'PRIMARY CALLORA PRACTICE' : 'CALLORA PRACTICE'}
              </p>
              {activeService.isPrimary && (
                <span className="rounded-full border border-[#BFDBFE] bg-white px-3 py-1 text-xs font-semibold text-[#2563EB]">
                  Primary Service
                </span>
              )}
            </div>

            <h1
              className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              {activeService.title}
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-[#475569]">
              {activeService.description}
            </p>

            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              {activeService.outcomes.map((o) => (
                <div
                  key={o.label}
                  className="rounded-2xl border border-[#DBEAFE] bg-white p-5"
                >
                  <p className="text-xs font-medium text-[#475569]">{o.label}</p>
                  <p className="mt-1 font-mono text-xl sm:text-2xl font-bold text-[#2563EB] tabular-nums">
                    {o.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Core Deliverables
              </h2>
              <ul className="space-y-3">
                {activeService.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-3 text-sm text-[#0F172A]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#0F172A]">
                Operational Architecture
              </h2>
              <ul className="space-y-3">
                {activeService.architecture.map((arch, idx) => (
                  <li key={arch} className="flex items-start gap-3 text-sm text-[#475569]">
                    <span className="font-mono text-xs font-bold text-[#2563EB] pt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{arch}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {activeService.coverageAreas && activeService.coverageAreas.length > 0 && (
            <section className="space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                  AUGMENTATION MODELS &amp; COVERAGE
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                  Flexible Workforce Solutions Tailored to Your Teams
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {activeService.coverageAreas.map((area) => (
                  <div
                    key={area.title}
                    className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.03)] space-y-2 transition-colors hover:border-[#93C5FD]"
                  >
                    <div className="flex items-center gap-2">
                      <Layers className="h-4 w-4 shrink-0 text-[#2563EB]" />
                      <h3 className="font-display text-sm font-bold text-[#0F172A]">
                        {area.title}
                      </h3>
                    </div>
                    <p className="text-xs leading-relaxed text-[#475569]">{area.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(activeService.extendingTeamsExplanation || activeService.differentiation) && (
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {activeService.extendingTeamsExplanation && (
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 space-y-3">
                  <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                    OPERATIONAL ADVANTAGE
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0F172A]">
                    Extending Existing Teams Without Full-Time Recruitment Overhead
                  </h2>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {activeService.extendingTeamsExplanation}
                  </p>
                </div>
              )}

              {activeService.differentiation && (
                <div className="rounded-2xl border border-[#DBEAFE] bg-[#F8FBFF] p-7 space-y-4">
                  <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                    CHOOSING THE RIGHT MODEL
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#0F172A]">
                    {activeService.differentiation.title}
                  </h2>

                  <div className="space-y-3">
                    <div className="rounded-xl border border-[#BFDBFE] bg-white p-4 space-y-1">
                      <p className="text-xs font-bold text-[#2563EB]">Staff Augmentation</p>
                      <p className="text-xs leading-relaxed text-[#475569]">
                        {activeService.differentiation.staffAugmentationPoint}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 space-y-1">
                      <p className="text-xs font-bold text-[#0F172A]">Hiring Solutions</p>
                      <p className="text-xs leading-relaxed text-[#475569]">
                        {activeService.differentiation.hiringSolutionsPoint}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${activeService.differentiation!.relatedSlug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
                  >
                    <span>{activeService.differentiation.relatedLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </section>
          )}

          <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-3xl border border-[#DBEAFE] bg-[#EFF6FF] p-8">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Deploy {activeService.title} for Your Team
              </h2>
              <p className="text-sm text-[#475569]">
                Book a scoped consultation session to align on requirements, workflows, and integration structure.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#BBF7D0] bg-white px-4 py-3 text-sm font-semibold text-[#15803D] hover:bg-[#F0FDF4] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>WhatsApp Inquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate(`/appointment?service=${encodeURIComponent(activeService.title)}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>

          {/* Other services switcher */}
          <section className="pt-4 border-t border-[#E2E8F0]">
            <p className="text-xs font-semibold tracking-wide text-[#475569] mb-4">
              Explore Other Callora Services
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CALLORA_SERVICES.filter((s) => s.slug !== activeService.slug).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigate(`/services/${s.slug}`)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    s.isPrimary
                      ? 'border-[#93C5FD] bg-[#F8FBFF] hover:border-[#2563EB]'
                      : 'border-[#E2E8F0] bg-white hover:border-[#3B82F6] hover:bg-[#F8FBFF]'
                  }`}
                >
                  <p className="font-mono text-[11px] font-bold text-[#2563EB]">{s.index}</p>
                  <p className="mt-1 text-xs font-semibold text-[#0F172A]">{s.title}</p>
                </button>
              ))}
            </div>
          </section>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-6 space-y-12">
        <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FBFF] p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
            CALLORA CAPABILITIES
          </p>
          <h1
            className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A]"
            style={{ textWrap: 'balance' }}
          >
            Seven Interconnected Services Engineered for Operational Excellence.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
            Select any capability below to inspect deliverables, workforce and system models, and operational architecture.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch">
          {CALLORA_SERVICES.map((svc, idx) => {
            const isLast = idx === CALLORA_SERVICES.length - 1;
            return (
              <ServiceCard
                key={svc.id}
                service={svc}
                index={idx}
                className={
                  isLast
                    ? 'md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto lg:col-span-1 lg:w-full lg:mx-0 lg:col-start-2'
                    : ''
                }
                onSelectDetails={(s) => onNavigate(`/services/${s}`)}
                onBookCall={(title) => onNavigate(`/appointment?service=${encodeURIComponent(title)}`)}
              />
            );
          })}
        </section>
      </div>
    </main>
  );
}
