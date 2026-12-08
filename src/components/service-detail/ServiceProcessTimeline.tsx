import { useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export interface ServiceProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  deliverable: string;
}

interface ServiceProcessTimelineProps {
  serviceTitle: string;
  steps: ServiceProcessStep[];
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceProcessTimeline({ serviceTitle, steps }: ServiceProcessTimelineProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const activeStep = steps[activeIdx] ?? steps[0];

  return (
    <section
      ref={containerRef}
      className="border-y border-[#E2E8F0] bg-[#F8FBFF]/75 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            HOW WE WORK · {serviceTitle}
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
            style={{ textWrap: 'balance' }}
          >
            A Structured Engagement Workflow From Discovery to Ongoing Execution.
          </h2>
        </div>

        {/* Desktop Connecting Progress Line */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-8 right-8 top-9 h-[3px] rounded-full bg-[#E2E8F0] overflow-hidden"
          >
            <motion.div
              style={reducedMotion ? { scaleX: 1 } : { scaleX: lineScaleX }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4]"
            />
          </div>

          <div
            className={`relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 ${
              steps.length >= 6 ? 'lg:grid-cols-6' : 'lg:grid-cols-5'
            }`}
          >
            {steps.map((step, idx) => {
              const isActive = idx === activeIdx;
              const isCompleted = idx < activeIdx;
              return (
                <button
                  key={step.number}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'border-[#2563EB] bg-white shadow-[0_16px_40px_rgba(37,99,235,0.14)] -translate-y-1'
                      : 'border-[#E2E8F0] bg-white/85 hover:border-[#93C5FD] hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-xs font-bold shadow-sm transition-all duration-200 ${
                          isActive
                            ? 'bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white scale-105'
                            : isCompleted
                              ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]'
                              : 'bg-[#F8FBFF] text-[#475569] border border-[#E2E8F0]'
                        }`}
                      >
                        {step.number}
                      </span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
                      )}
                    </div>

                    <h3
                      className={`mt-4 font-display text-base font-bold transition-colors ${
                        isActive ? 'text-[#2563EB]' : 'text-[#0F172A]'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {step.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Detail Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep.number}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.24, ease: EASE_PREMIUM }}
            className="rounded-2xl border border-[#BFDBFE] bg-white p-6 sm:p-7 shadow-[0_12px_36px_rgba(37,99,235,0.07)] flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs font-bold text-[#2563EB]">
                STAGE {activeStep.number} · {activeStep.title.toUpperCase()}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-[#0F172A]">
                {activeStep.detail}
              </p>
            </div>
            <div className="shrink-0 rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] px-4 py-3 flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-[#2563EB] shrink-0" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#475569]">
                  Stage Output
                </p>
                <p className="text-xs font-bold text-[#0F172A]">{activeStep.deliverable}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
