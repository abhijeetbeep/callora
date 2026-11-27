import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CALLORA_SERVICES, ServiceItem } from '../data/calloraData';

interface ServicesPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export function ServicesPage({ slug, onNavigate }: ServicesPageProps) {
  const activeService: ServiceItem | undefined = slug
    ? CALLORA_SERVICES.find((s) => s.slug === slug)
    : undefined;

  if (slug && activeService) {
    return (
      <main className="min-h-screen bg-white pt-28 pb-20">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Services</span>
          </button>

          <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FBFF] p-8 sm:p-12 space-y-6">
            <p className="font-mono text-xs font-bold text-[#2563EB]">
              SERVICE {activeService.index} · CALLORA PRACTICE
            </p>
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
                  <p className="mt-1 font-mono text-2xl font-bold text-[#2563EB] tabular-nums">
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

          <section className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-3xl border border-[#DBEAFE] bg-[#EFF6FF] p-8">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-bold text-[#0F172A]">
                Deploy {activeService.title} for Your Team
              </h2>
              <p className="text-sm text-[#475569]">
                Book a scoped architecture session to map workflows, timelines, and SLAs.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(`/appointment?service=${encodeURIComponent(activeService.title)}`)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1D4ED8] whitespace-nowrap"
            >
              <span>Book Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </section>

          {/* Other services switcher */}
          <section className="pt-4 border-t border-[#E2E8F0]">
            <p className="text-xs font-semibold tracking-wide text-[#475569] mb-4">
              Explore Other Callora Services
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {CALLORA_SERVICES.filter((s) => s.slug !== activeService.slug).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onNavigate(`/services/${s.slug}`)}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-left hover:border-[#3B82F6] hover:bg-[#F8FBFF]"
                >
                  <p className="font-mono text-[11px] font-bold text-[#2563EB]">{s.index}</p>
                  <p className="mt-1 text-xs font-semibold text-[#0F172A]">{s.title}</p>
                </button>
              ))}
            </div>
          </section>
        </div>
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
            Six Interconnected Services Engineered for Operational Excellence.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
            Select any capability below to inspect deliverables, benchmark outcomes, and architecture patterns.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CALLORA_SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition-all hover:border-[#93C5FD]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#2563EB]">{svc.index}</span>
                  <span className="text-xs font-medium text-[#475569]">
                    {svc.outcomes[0]?.value}
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  {svc.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#475569]">{svc.summary}</p>
                <ul className="space-y-1.5 pt-2">
                  {svc.capabilities.slice(0, 3).map((cap) => (
                    <li key={cap} className="flex items-start gap-2 text-xs text-[#0F172A]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                <button
                  type="button"
                  onClick={() => onNavigate(`/services/${svc.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                >
                  <span>Service Details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate(`/appointment?service=${encodeURIComponent(svc.title)}`)}
                  className="text-xs font-semibold text-[#475569] hover:text-[#0F172A]"
                >
                  Book Call
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
