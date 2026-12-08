import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ProjectItem, ServiceItem } from '../../data/calloraData';

interface ServiceRelatedSectionProps {
  relatedServices: { service: ServiceItem; thumbnail: string; thumbnailAlt: string }[];
  relatedProjects: ProjectItem[];
  onNavigate: (path: string) => void;
  onOpenProject: (project: ProjectItem, originRect?: DOMRect | null) => void;
}

export function ServiceRelatedSection({
  relatedServices,
  relatedProjects,
  onNavigate,
  onOpenProject,
}: ServiceRelatedSectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            CONNECTED CAPABILITIES &amp; PROJECTS
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Explore Related Services &amp; Deployments
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('/services')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
        >
          <span>View All 7 Services</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Related Services Cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {relatedServices.map(({ service, thumbnail, thumbnailAlt }) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onNavigate(`/services/${service.slug}`)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white text-left shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition-all duration-200 hover:border-[#93C5FD] hover:shadow-[0_18px_48px_rgba(37,99,235,0.12)] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFF6FF]">
              <img
                src={thumbnail}
                alt={thumbnailAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs font-bold text-[#2563EB]">{service.index}</p>
                <h3 className="font-display text-lg font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#475569] line-clamp-2">
                  {service.summary}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                <span>Explore Service</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Relevant Verified Callora Projects */}
      {relatedProjects.length > 0 && (
        <div className="space-y-5 pt-4 border-t border-[#E2E8F0]">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-bold text-[#0F172A]">
              Relevant Callora Project Deployments
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
            >
              All Projects →
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {relatedProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={(e) => onOpenProject(project, e.currentTarget.getBoundingClientRect())}
                className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] text-left transition-all duration-200 hover:border-[#93C5FD] hover:bg-white hover:shadow-[0_14px_40px_rgba(37,99,235,0.10)] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              >
                <div className="sm:w-44 shrink-0 aspect-[4/3] sm:aspect-auto overflow-hidden bg-[#EFF6FF]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 space-y-2">
                  <div>
                    <p className="text-[11px] font-semibold text-[#2563EB]">
                      {project.category} · {project.year}
                    </p>
                    <h4 className="mt-1 font-display text-base font-bold text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
                      {project.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569] line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB]">
                    <span>Inspect Deployment</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
