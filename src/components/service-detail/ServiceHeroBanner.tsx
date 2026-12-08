import { useRef } from 'react';
import { ArrowDown, ArrowRight, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

interface ServiceHeroBannerProps {
  index: string;
  title: string;
  categoryLabel: string;
  headline: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  isPrimary?: boolean;
  onNavigate: (path: string) => void;
  onExploreCapabilities: () => void;
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceHeroBanner({
  index,
  title,
  categoryLabel,
  headline,
  subtitle,
  heroImage,
  heroAlt,
  isPrimary,
  onNavigate,
  onExploreCapabilities,
}: ServiceHeroBannerProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-24 sm:pt-28">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#475569]">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="hover:text-[#2563EB] transition-colors"
        >
          Home
        </a>
        <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
        <a
          href="/services"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/services');
          }}
          className="hover:text-[#2563EB] transition-colors"
        >
          Services
        </a>
        <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
        <span className="font-semibold text-[#0F172A]">{title}</span>
      </nav>

      {/* Large Cinematic Rounded Hero Banner */}
      <div
        ref={heroRef}
        className="relative min-h-[420px] sm:min-h-[450px] lg:h-[490px] w-full overflow-hidden rounded-[22px] sm:rounded-[28px] border border-[#DBEAFE] bg-[#0F172A] shadow-[0_28px_72px_rgba(15,23,42,0.14)]"
      >
        {/* Background Visual with Reveal & Scroll Parallax */}
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reducedMotion ? 0.1 : 0.75, ease: EASE_PREMIUM }}
          style={reducedMotion ? undefined : { y: parallaxY, scale: imageScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={heroImage}
            alt={heroAlt}
            decoding="async"
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        {/* Subtle Dark Navy Gradient Overlay for Typography Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/68 to-[#0F172A]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/65 via-transparent to-transparent"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 flex h-full min-h-[420px] sm:min-h-[450px] lg:min-h-0 flex-col justify-between p-6 sm:p-10 lg:p-14">
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.45, delay: reducedMotion ? 0 : 0.08, ease: EASE_PREMIUM }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-1 text-xs font-semibold tracking-wider text-white backdrop-blur-md">
              <span className="font-mono text-[#60A5FA]">{index}</span>
              <span>·</span>
              <span className="uppercase">{categoryLabel}</span>
            </span>
            {isPrimary && (
              <span className="inline-flex items-center rounded-full border border-[#60A5FA]/50 bg-[#2563EB]/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                Primary Service
              </span>
            )}
          </motion.div>

          <div className="max-w-3xl space-y-5 pt-8 sm:pt-4">
            <motion.h1
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.55, delay: reducedMotion ? 0 : 0.15, ease: EASE_PREMIUM }}
              className="font-display font-extrabold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.95rem, 4.1vw, 3.45rem)', lineHeight: 1.08, textWrap: 'balance' }}
            >
              {headline}
            </motion.h1>

            <motion.p
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.5, delay: reducedMotion ? 0 : 0.22, ease: EASE_PREMIUM }}
              className="max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-slate-200"
            >
              {subtitle}
            </motion.p>

            <motion.div
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0.1 : 0.48, delay: reducedMotion ? 0 : 0.28, ease: EASE_PREMIUM }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => onNavigate(`/appointment?service=${encodeURIComponent(title)}`)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(37,99,235,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Book a Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onExploreCapabilities}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/12 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
              >
                <span>Explore Capabilities</span>
                <ArrowDown className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
