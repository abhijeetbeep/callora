import { useRef, useState } from 'react';
import { ArrowRight, Layers, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface ServiceIntroSectionProps {
  title: string;
  overview: string;
  challenge: string;
  approach: string;
  outcomes: { label: string; value: string }[];
  visualImage: string;
  visualAlt: string;
  visualCaption: string;
  differentiation?: {
    title: string;
    staffAugmentationPoint: string;
    hiringSolutionsPoint: string;
    relatedSlug: string;
    relatedLabel: string;
  };
  onNavigate: (path: string) => void;
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceIntroSection({
  title,
  overview,
  challenge,
  approach,
  outcomes,
  visualImage,
  visualAlt,
  visualCaption,
  differentiation,
  onNavigate,
}: ServiceIntroSectionProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 0, my: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 6,
      ry: px * 7,
      mx: px * 16,
      my: py * 16,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 0, my: 0, active: false });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Column: Overview, Challenges, Approach */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.5, ease: EASE_PREMIUM }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
              SERVICE OVERVIEW · {title}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Built Around How Modern Organizations Actually Scale.
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#475569]">{overview}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                Business Challenge
              </p>
              <p className="text-sm leading-relaxed text-[#475569]">{challenge}</p>
            </div>
            <div className="rounded-2xl border border-[#DBEAFE] bg-gradient-to-b from-[#EFF6FF]/70 to-white p-5 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB]">
                Callora Approach
              </p>
              <p className="text-sm leading-relaxed text-[#475569]">{approach}</p>
            </div>
          </div>

          {differentiation && (
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#F8FBFF] p-5 sm:p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  {differentiation.title}
                </h3>
                <button
                  type="button"
                  onClick={() => onNavigate(`/services/${differentiation.relatedSlug}`)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline shrink-0"
                >
                  <span>{differentiation.relatedLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#BFDBFE] bg-white p-3.5 space-y-1">
                  <p className="text-xs font-bold text-[#2563EB]">Staff Augmentation</p>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {differentiation.staffAugmentationPoint}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-3.5 space-y-1">
                  <p className="text-xs font-bold text-[#0F172A]">Hiring Solutions</p>
                  <p className="text-xs leading-relaxed text-[#475569]">
                    {differentiation.hiringSolutionsPoint}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Structured Key Attributes */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-1">
            {outcomes.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3.5 shadow-[0_6px_20px_rgba(15,23,42,0.03)]"
              >
                <p className="text-[11px] font-medium text-[#475569]">{item.label}</p>
                <p className="mt-1 font-mono text-base font-bold text-[#2563EB] tabular-nums">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Interactive Floating Visual with Mouse Tilt */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.55, delay: reducedMotion ? 0 : 0.1, ease: EASE_PREMIUM }}
          className="lg:col-span-6 perspective-stage"
        >
          <div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={
              reducedMotion
                ? undefined
                : {
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }
            }
            className="relative rounded-[26px] border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] via-white to-[#F8FBFF] p-4 sm:p-5 shadow-[0_24px_64px_rgba(37,99,235,0.10)] transition-transform duration-200 ease-out will-change-transform"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#EFF6FF]">
              <img
                src={visualImage}
                alt={visualAlt}
                loading="lazy"
                decoding="async"
                style={
                  reducedMotion
                    ? undefined
                    : {
                        transform: `translate3d(${tilt.mx * -0.4}px, ${tilt.my * -0.4}px, 0) scale(${
                          tilt.active ? 1.05 : 1.01
                        })`,
                      }
                }
                className="h-full w-full object-cover transition-transform duration-300 ease-out"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/28 via-transparent to-transparent"
              />
            </div>

            {/* Floating Glassmorphic Accent Card */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={reducedMotion ? undefined : { duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-4 flex items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white/95 px-4 py-3.5 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur-md"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                  <Layers className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                    Callora Architecture
                  </p>
                  <p className="truncate text-xs sm:text-sm font-semibold text-[#0F172A]">
                    {visualCaption}
                  </p>
                </div>
              </div>
              <Sparkles className="h-4 w-4 shrink-0 text-[#06B6D4]" aria-hidden="true" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
