import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

export interface WhyCalloraItem {
  title: string;
  description: string;
}

interface ServiceWhyCalloraSectionProps {
  serviceTitle: string;
  items: WhyCalloraItem[];
  visualImage: string;
  visualAlt: string;
  visualBadge: string;
  visualSummary: string;
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceWhyCalloraSection({
  serviceTitle,
  items,
  visualImage,
  visualAlt,
  visualBadge,
  visualSummary,
}: ServiceWhyCalloraSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = Boolean(useReducedMotion());
  const activeItem = items[activeIdx] ?? items[0];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-24">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Interactive Feature Cards */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
              WHY CHOOSE CALLORA
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Enterprise Rigor Designed for {serviceTitle}.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {items.map((item, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <motion.button
                  key={item.title}
                  type="button"
                  initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: reducedMotion ? 0.1 : 0.36,
                    delay: reducedMotion ? 0 : idx * 0.04,
                    ease: EASE_PREMIUM,
                  }}
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-2xl border p-5 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? 'border-[#2563EB] bg-[#EFF6FF]/75 shadow-[0_14px_34px_rgba(37,99,235,0.10)]'
                      : 'border-[#E2E8F0] bg-white hover:border-[#93C5FD] hover:bg-[#F8FBFF]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className={`mt-0.5 h-5 w-5 shrink-0 transition-colors ${
                        isSelected ? 'text-[#2563EB]' : 'text-[#06B6D4]'
                      }`}
                    />
                    <div className="space-y-1.5">
                      <h3 className="font-display text-base font-bold text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Service-Specific Animated Visual Panel */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.5, ease: EASE_PREMIUM }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-[26px] border border-[#DBEAFE] bg-gradient-to-br from-[#F8FBFF] via-white to-[#EFF6FF] p-5 shadow-[0_24px_60px_rgba(37,99,235,0.10)] space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EFF6FF]">
              <motion.img
                src={visualImage}
                alt={visualAlt}
                loading="lazy"
                decoding="async"
                animate={reducedMotion ? undefined : { scale: [1.01, 1.05, 1.01] }}
                transition={reducedMotion ? undefined : { duration: 9, repeat: Infinity, ease: 'easeInOut' }}
                className="h-full w-full object-cover will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 via-transparent to-transparent"
              />
              <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/60 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#2563EB] backdrop-blur-md">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{visualBadge}</span>
              </span>
            </div>

            <div className="rounded-2xl border border-[#DBEAFE] bg-white p-4 space-y-1.5">
              <p className="font-mono text-[11px] font-bold text-[#2563EB]">
                0{activeIdx + 1} · {activeItem.title}
              </p>
              <p className="text-sm leading-relaxed text-[#475569]">{visualSummary}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
