import { ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ProjectItem } from '../../data/calloraData';

export interface ServiceUseCaseItem {
  id: string;
  badge: string;
  isVerifiedCaseStudy?: boolean;
  linkedProjectId?: string;
  headline: string;
  challenge: string;
  solution: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
}

interface ServiceUseCasesSectionProps {
  serviceTitle: string;
  useCases: ServiceUseCaseItem[];
  projectsById: Map<string, ProjectItem>;
  onOpenProject: (project: ProjectItem, originRect?: DOMRect | null) => void;
  onBookService: (serviceTitle: string) => void;
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceUseCasesSection({
  serviceTitle,
  useCases,
  projectsById,
  onOpenProject,
  onBookService,
}: ServiceUseCasesSectionProps) {
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24 space-y-16 sm:space-y-24">
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
          USE CASES &amp; DEPLOYMENTS · {serviceTitle}
        </p>
        <h2
          className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
          style={{ textWrap: 'balance' }}
        >
          How Organizations Apply {serviceTitle} in Practice.
        </h2>
        <p className="text-base leading-relaxed text-[#475569]">
          Explore verified Callora system deployments alongside illustrative operational scenarios designed around real enterprise challenges.
        </p>
      </div>

      <div className="space-y-16 sm:space-y-24">
        {useCases.map((item, idx) => {
          const imageFirst = idx % 2 === 0;
          const linkedProject = item.linkedProjectId
            ? projectsById.get(item.linkedProjectId)
            : undefined;

          return (
            <div
              key={item.id}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              {/* Image Side */}
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: imageFirst ? -28 : 28 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.55, ease: EASE_PREMIUM }}
                className={`lg:col-span-6 perspective-stage ${
                  imageFirst ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="group relative overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-[#F8FBFF] p-3 shadow-[0_20px_54px_rgba(15,23,42,0.08)] transition-all duration-300 hover:border-[#93C5FD] hover:shadow-[0_24px_64px_rgba(37,99,235,0.12)]">
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[18px] bg-[#EFF6FF]">
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/20 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </motion.div>

              {/* Content Side */}
              <motion.div
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: imageFirst ? 28 : -28 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.55, ease: EASE_PREMIUM }}
                className={`lg:col-span-6 space-y-5 ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-wider uppercase ${
                    item.isVerifiedCaseStudy
                      ? 'border border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]'
                      : 'border border-[#E2E8F0] bg-[#F8FBFF] text-[#475569]'
                  }`}
                >
                  {item.badge}
                </span>

                <h3
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  {item.headline}
                </h3>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-4 sm:p-5 space-y-1.5">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                      Business Challenge
                    </p>
                    <p className="text-sm leading-relaxed text-[#475569]">{item.challenge}</p>
                  </div>

                  <div className="rounded-2xl border border-[#DBEAFE] bg-white p-4 sm:p-5 space-y-1.5 shadow-[0_6px_20px_rgba(37,99,235,0.04)]">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                      Solution Architecture
                    </p>
                    <p className="text-sm leading-relaxed text-[#475569]">{item.solution}</p>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                    {item.isVerifiedCaseStudy ? 'Measured Outcomes' : 'Expected Business Benefits'}
                  </p>
                  <ul className="space-y-2">
                    {item.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm text-[#0F172A]"
                      >
                        <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#2563EB]" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      if (linkedProject) {
                        onOpenProject(linkedProject, e.currentTarget.getBoundingClientRect());
                      } else {
                        onBookService(serviceTitle);
                      }
                    }}
                    className="group/btn inline-flex items-center gap-2 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-5 py-2.5 text-sm font-semibold text-[#2563EB] transition-colors hover:bg-[#2563EB] hover:text-white"
                  >
                    <span>{item.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
