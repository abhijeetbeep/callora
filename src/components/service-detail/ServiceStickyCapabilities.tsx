import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion, useScroll } from 'motion/react';

const LazyServiceDetail3DCanvas = lazy(() => import('./ServiceDetail3DCanvas'));

export interface CapabilityItemDetail {
  id: string;
  title: string;
  description: string;
  features: string[];
}

interface ServiceStickyCapabilitiesProps {
  slug: string;
  serviceTitle: string;
  sectionHeadline: string;
  sectionSubtitle: string;
  capabilities: CapabilityItemDetail[];
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceStickyCapabilities({
  slug,
  serviceTitle,
  sectionHeadline,
  sectionSubtitle,
  capabilities,
}: ServiceStickyCapabilitiesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollProgressRef = useRef<number>(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  useEffect(() => {
    const unsub = scrollYProgress.on('change', (v) => {
      scrollProgressRef.current = v;
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          }
        },
        {
          rootMargin: '-32% 0px -48% 0px',
          threshold: 0.1,
        },
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, [capabilities]);

  const capabilityTitles = capabilities.map((c) => c.title);

  return (
    <section
      id="capabilities-section"
      ref={sectionRef}
      className="border-y border-[#E2E8F0] bg-[#F8FBFF]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl space-y-3 pb-10 sm:pb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            CORE CAPABILITIES · {serviceTitle}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-[#0F172A]"
            style={{ textWrap: 'balance' }}
          >
            {sectionHeadline}
          </h2>
          <p className="text-base sm:text-lg leading-relaxed text-[#475569]">
            {sectionSubtitle}
          </p>
        </div>

        {/* 55% Left Capabilities / 45% Right Sticky 3D Stage */}
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-12">
          {/* Mobile & Tablet Visual Stage (stacked neatly before or above list) */}
          <div className="block lg:hidden h-[340px] sm:h-[380px] w-full">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#DBEAFE] bg-white text-xs font-semibold text-[#475569]">
                  Loading 3D Capability View...
                </div>
              }
            >
              <LazyServiceDetail3DCanvas
                slug={slug}
                activeCapabilityIndex={activeIndex}
                capabilityTitles={capabilityTitles}
                scrollProgressRef={scrollProgressRef}
              />
            </Suspense>
          </div>

          {/* Left 55%: Detailed Capability Rows */}
          <div className="w-full lg:w-[55%] divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
            {capabilities.map((cap, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={cap.id}
                  ref={(node) => {
                    itemRefs.current[idx] = node;
                  }}
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: reducedMotion ? 0.1 : 0.42, ease: EASE_PREMIUM }}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  className={`group cursor-pointer py-8 sm:py-9 px-3 sm:px-5 transition-colors duration-200 ${
                    isActive ? 'bg-white/90' : 'hover:bg-white/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold transition-colors ${
                          isActive
                            ? 'bg-[#2563EB] text-white shadow-[0_6px_16px_rgba(37,99,235,0.28)]'
                            : 'border border-[#E2E8F0] bg-white text-[#2563EB]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="space-y-2.5">
                        <h3
                          className={`font-display text-xl sm:text-2xl font-bold tracking-tight transition-colors ${
                            isActive ? 'text-[#2563EB]' : 'text-[#0F172A] group-hover:text-[#2563EB]'
                          }`}
                        >
                          {cap.title}
                        </h3>
                        <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
                          {cap.description}
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-2">
                          {cap.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs sm:text-sm font-medium text-[#0F172A]"
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-4 w-4 shrink-0 transition-colors ${
                                  isActive ? 'text-[#2563EB]' : 'text-[#06B6D4]'
                                }`}
                              />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`mt-1.5 h-5 w-5 shrink-0 transition-all duration-200 ${
                        isActive
                          ? 'translate-x-0.5 -translate-y-0.5 text-[#2563EB]'
                          : 'text-[#94A3B8] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2563EB]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right 45%: Desktop Sticky 3D Canvas */}
          <div className="hidden lg:block lg:w-[45%] lg:sticky lg:top-28">
            <div className="h-[520px] w-full">
              <Suspense
                fallback={
                  <div className="flex h-full w-full items-center justify-center rounded-3xl border border-[#DBEAFE] bg-white text-xs font-semibold text-[#475569]">
                    Loading 3D Capability View...
                  </div>
                }
              >
                <LazyServiceDetail3DCanvas
                  slug={slug}
                  activeCapabilityIndex={activeIndex}
                  capabilityTitles={capabilityTitles}
                  scrollProgressRef={scrollProgressRef}
                />
              </Suspense>
            </div>
            <p className="mt-3 text-center text-xs text-[#64748B]">
              Scroll or select any capability on the left to inspect its 3D module · Drag to orbit
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
