import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, Calendar, CheckCircle2, ExternalLink, Github, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ProjectItem } from '../data/calloraData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  originRect?: DOMRect | null;
  onClose: () => void;
  onBookConsultation: () => void;
}

const MODAL_EASE = [0.22, 1, 0.36, 1] as const;

const contentContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
      delayChildren: 0.14,
    },
  },
};

const contentItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: MODAL_EASE },
  },
};

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function ProjectDetailModal({
  project,
  originRect,
  onClose,
  onBookConsultation,
}: ProjectDetailModalProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const savedScrollYRef = useRef<number>(0);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [imageParallax, setImageParallax] = useState({ x: 0, y: 0 });

  // Compute subtle emerging vector from clicked card rect to viewport center
  const initialOffset = useMemo(() => {
    if (typeof window === 'undefined' || !originRect) {
      return { x: 0, y: 26, rotateY: 0 };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardCx = originRect.left + originRect.width / 2;
    const cardCy = originRect.top + originRect.height / 2;
    const dx = clamp((cardCx - vw / 2) * 0.42, -240, 240);
    const dy = clamp((cardCy - vh / 2) * 0.42, -180, 180);
    return {
      x: dx,
      y: dy + 18,
      rotateY: clamp(-dx * 0.02, -5, 5),
    };
  }, [originRect]);

  // Body scroll lock, scroll position preservation, Escape key, and focus trap
  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    savedScrollYRef.current = window.scrollY;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      if (window.scrollY !== savedScrollYRef.current) {
        window.scrollTo({ top: savedScrollYRef.current, behavior: 'instant' as ScrollBehavior });
      }
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [project]);

  useEffect(() => {
    setImageParallax({ x: 0, y: 0 });
  }, [project?.id]);

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setImageParallax({ x: px * -10, y: py * -10 });
  };

  if (typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-overlay"
          role="presentation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={reducedMotion ? { duration: 0.12 } : { duration: 0.28, ease: MODAL_EASE }}
          onClick={onClose}
          style={{ perspective: 1400 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-md p-3 sm:p-6 overflow-hidden"
        >
          <motion.div
            key={project.id}
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            aria-describedby="project-modal-summary"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.85,
                    x: initialOffset.x,
                    y: initialOffset.y,
                    rotateX: 8,
                    rotateY: initialOffset.rotateY,
                  }
            }
            animate={
              reducedMotion
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    x: 0,
                    y: 0,
                    rotateX: 0,
                    rotateY: 0,
                  }
            }
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    scale: 0.92,
                    y: 12,
                    transition: { duration: 0.22, ease: MODAL_EASE },
                  }
            }
            transition={
              reducedMotion
                ? { duration: 0.12 }
                : {
                    type: 'spring',
                    stiffness: 260,
                    damping: 24,
                    mass: 0.88,
                  }
            }
            className="relative flex max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] w-full max-w-[1040px] flex-col overflow-hidden rounded-3xl border border-white/80 bg-white/95 backdrop-blur-xl shadow-[0_32px_90px_rgba(15,23,42,0.22),0_12px_32px_rgba(37,99,235,0.12)] focus:outline-none"
          >
            {/* Floating Close Button (always accessible on desktop & mobile) */}
            <motion.button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              whileHover={reducedMotion ? undefined : { scale: 1.06 }}
              whileTap={reducedMotion ? undefined : { scale: 0.94 }}
              className="absolute right-4 top-4 sm:right-5 sm:top-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white/90 text-[#475569] shadow-sm backdrop-blur-sm transition-colors hover:border-[#93C5FD] hover:bg-[#EFF6FF] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
            >
              <X className="h-4 w-4" />
            </motion.button>

            {/* Scrollable Body */}
            <div className="overflow-y-auto overscroll-contain p-5 sm:p-8 lg:p-9">
              <motion.div
                variants={reducedMotion ? undefined : contentContainerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-8 items-start"
              >
                {/* Left Column (Desktop): Cover Image + Technologies + Optional Links */}
                <motion.div
                  variants={reducedMotion ? undefined : contentItemVariants}
                  className="lg:col-span-5 space-y-5"
                >
                  <div
                    onMouseMove={handleImageMouseMove}
                    onMouseLeave={() => setImageParallax({ x: 0, y: 0 })}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] shadow-[0_16px_40px_rgba(15,23,42,0.08)]"
                  >
                    <motion.img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      initial={reducedMotion ? false : { scale: 1.08, opacity: 0.7 }}
                      animate={{
                        scale: 1.03,
                        opacity: 1,
                        x: imageParallax.x,
                        y: imageParallax.y,
                      }}
                      transition={{ duration: 0.45, ease: MODAL_EASE }}
                      className="h-full w-full object-cover will-change-transform"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/15 via-transparent to-transparent" />
                    <span className="pointer-events-none absolute left-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-lg border border-white/70 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0F172A] backdrop-blur-md shadow-sm">
                      <Calendar className="h-3 w-3 text-[#2563EB]" />
                      <span>{project.timeline ?? project.year}</span>
                    </span>
                  </div>

                  {/* Technologies Used */}
                  <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-4 space-y-2.5">
                    <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#475569]">
                      Technologies &amp; Capabilities
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#DBEAFE] bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Real External Links (rendered only when present on project data) */}
                  {(project.liveUrl || project.githubUrl) && (
                    <div className="flex flex-wrap gap-2.5">
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={reducedMotion ? undefined : { y: -2 }}
                          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2.5 text-xs font-semibold text-[#2563EB] transition-colors hover:bg-[#DBEAFE]"
                        >
                          <span>Live Website</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </motion.a>
                      )}
                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={reducedMotion ? undefined : { y: -2 }}
                          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#0F172A] transition-colors hover:border-[#93C5FD] hover:bg-[#F8FBFF]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>GitHub</span>
                        </motion.a>
                      )}
                    </div>
                  )}
                </motion.div>

                {/* Right Column (Desktop): Title, Overview, Details, Outcomes, Actions */}
                <div className="lg:col-span-7 space-y-5 pr-0 sm:pr-2">
                  <motion.div variants={reducedMotion ? undefined : contentItemVariants}>
                    <p className="text-xs font-semibold tracking-wide text-[#2563EB] pr-10">
                      {project.category} · {project.year}
                    </p>
                    <h2
                      id="project-modal-title"
                      className="mt-2 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] pr-8"
                      style={{ textWrap: 'balance' }}
                    >
                      {project.title}
                    </h2>
                    <p
                      id="project-modal-summary"
                      className="mt-3 text-sm sm:text-base leading-relaxed text-[#475569]"
                    >
                      {project.summary}
                    </p>
                  </motion.div>

                  <motion.div
                    variants={reducedMotion ? undefined : contentItemVariants}
                    className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                  >
                    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-4 space-y-1.5">
                      <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
                        Operational Challenge
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">
                        {project.challenge}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-4 space-y-1.5">
                      <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
                        Callora Architecture
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">
                        {project.solution}
                      </p>
                    </div>
                  </motion.div>

                  <motion.div
                    variants={reducedMotion ? undefined : contentItemVariants}
                    className="rounded-2xl border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF]/75 to-[#F8FBFF] p-5"
                  >
                    <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
                      Key Features &amp; Measured Outcomes
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {project.impact.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>

                  <motion.div
                    variants={reducedMotion ? undefined : contentItemVariants}
                    className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#E2E8F0]"
                  >
                    <motion.button
                      type="button"
                      onClick={onClose}
                      whileHover={reducedMotion ? undefined : { y: -1 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                      className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#93C5FD] hover:bg-[#F8FBFF] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                    >
                      Close
                    </motion.button>
                    <motion.button
                      type="button"
                      onClick={() => {
                        onClose();
                        onBookConsultation();
                      }}
                      whileHover={reducedMotion ? undefined : { y: -2 }}
                      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,99,235,0.26)] transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>Plan Similar Solution</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
