import { CALLORA_SERVICES, ServiceItem } from '../data/calloraData';
import { SERVICE_DETAILS_BY_SLUG } from '../data/serviceDetailsData';
import { ServiceCard } from '../components/ServiceCard';
import { ServiceDetailView } from '../components/service-detail/ServiceDetailView';

interface ServicesPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export function ServicesPage({ slug, onNavigate }: ServicesPageProps) {
  const activeService: ServiceItem | undefined = slug
    ? CALLORA_SERVICES.find((s) => s.slug === slug)
    : undefined;
  const activeDetail = activeService
    ? SERVICE_DETAILS_BY_SLUG[activeService.slug]
    : undefined;

  if (slug && activeService && activeDetail) {
    return (
      <ServiceDetailView
        service={activeService}
        detail={activeDetail}
        detailBySlug={SERVICE_DETAILS_BY_SLUG}
        onNavigate={onNavigate}
      />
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
