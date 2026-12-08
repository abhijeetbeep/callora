import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ServiceShowcaseBannerProps {
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  alt: string;
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceShowcaseBanner({
  eyebrow,
  headline,
  description,
  image,
  alt,
}: ServiceShowcaseBannerProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.0, 1.05]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={sectionRef} className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 sm:pb-24">
      <div className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] w-full overflow-hidden rounded-[24px] sm:rounded-[28px] border border-[#E2E8F0] bg-[#0F172A] shadow-[0_24px_64px_rgba(15,23,42,0.12)]">
        <motion.div
          style={reducedMotion ? undefined : { scale, y: imageY }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={image}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/55 to-[#0F172A]/25"
        />

        <div className="relative z-10 flex min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] flex-col justify-end p-7 sm:p-12 lg:p-14">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.55, ease: EASE_PREMIUM }}
            className="max-w-3xl space-y-3"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
              {eyebrow}
            </p>
            <h2
              className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-tight tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              {headline}
            </h2>
            <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
              {description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
