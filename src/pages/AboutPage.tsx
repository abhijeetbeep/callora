import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CALLORA_SERVICES, PROCESS_STAGES } from '../data/calloraData';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const PRINCIPLES = [
  {
    title: 'Operational Clarity First',
    description:
      'Technology only succeeds when workflows are clean. We map every handoff, SLA threshold, and escalation route before writing code or staffing pods.',
  },
  {
    title: 'Human Expertise + Applied AI',
    description:
      'Automation handles repetitive classification, routing, and document extraction—freeing trained Callora specialists to resolve nuanced customer needs.',
  },
  {
    title: 'Measurable Telemetry',
    description:
      'Every engagement ships with transparent SLA, throughput, and quality metrics rather than opaque monthly slide decks.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-6 space-y-20">
        {/* Intro Header */}
        <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FBFF] p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
            ABOUT CALLORA
          </p>
          <h1
            className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A]"
            style={{ textWrap: 'balance' }}
          >
            Smarter Business. <span className="text-[#2563EB]">Better Operations.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#475569]">
            Callora was founded to solve a common scaling bottleneck: growing businesses outgrow fragmented outsourcing, rigid hiring cycles, and disconnected software agencies. We unify staff augmentation, AI automation, engineering, and customer operations under one roof.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/appointment')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(37,99,235,0.22)] hover:bg-[#1D4ED8]"
            >
              <span>Schedule Discovery Call</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#3B82F6] hover:bg-[#EFF6FF]"
            >
              Explore Our 7 Services
            </button>
          </div>
        </section>

        {/* Operating Principles */}
        <section className="space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
              OPERATING PHILOSOPHY
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
              How Callora Thinks About Scale
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_28px_rgba(15,23,42,0.04)]"
              >
                <p className="font-mono text-xs font-bold text-[#2563EB]">0{idx + 1}</p>
                <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4-Stage Methodology */}
        <section className="rounded-3xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-8 sm:p-10 space-y-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
              EXECUTION FRAMEWORK
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
              From Business Challenges to Smarter Solutions.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-3"
              >
                <span className="font-mono text-xs font-bold text-[#2563EB]">
                  {stage.number}
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">{stage.detail}</p>
                <ul className="space-y-1.5 pt-2 border-t border-[#E2E8F0]">
                  {stage.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-xs text-[#0F172A]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities Index */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                INTEGRATED PRACTICE AREAS
              </p>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#0F172A]">
                Seven Pillars Working in Sync
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/dashboard')}
              className="text-sm font-semibold text-[#2563EB] hover:underline"
            >
              Inspect Live Telemetry →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CALLORA_SERVICES.map((svc, idx) => {
              const isLast = idx === CALLORA_SERVICES.length - 1;
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onNavigate(`/services/${svc.slug}`)}
                  className={`rounded-2xl border p-5 text-left transition-colors ${
                    isLast
                      ? 'sm:col-span-2 sm:w-[calc(50%-0.5rem)] sm:mx-auto lg:col-span-1 lg:w-full lg:mx-0 lg:col-start-2'
                      : ''
                  } ${
                    svc.isPrimary
                      ? 'border-[#93C5FD] ring-1 ring-[#DBEAFE] bg-[#F8FBFF] hover:border-[#2563EB] hover:bg-white'
                      : 'border-[#E2E8F0] bg-[#F8FBFF] hover:border-[#3B82F6] hover:bg-white'
                  }`}
                >
                  <p className="font-mono text-xs font-bold text-[#2563EB]">{svc.index}</p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                    {svc.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569]">{svc.tagline}</p>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}
