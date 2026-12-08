import { useState } from 'react';
import { Plus } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

interface ServiceFaqAccordionProps {
  serviceTitle: string;
  faqs: ServiceFaqItem[];
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceFaqAccordion({ serviceTitle, faqs }: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <section className="border-t border-[#E2E8F0] bg-[#F8FBFF]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-10">
        <div className="text-center space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
            style={{ textWrap: 'balance' }}
          >
            Common Questions About {serviceTitle}
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-trigger-${idx}`;

            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#93C5FD] bg-white shadow-[0_12px_32px_rgba(37,99,235,0.08)]'
                    : 'border-[#E2E8F0] bg-white hover:border-[#BFDBFE]'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] rounded-2xl"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#0F172A]">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-all duration-200 ${
                        isOpen
                          ? 'border-[#2563EB] bg-[#2563EB] text-white rotate-45'
                          : 'border-[#E2E8F0] bg-[#F8FBFF] text-[#2563EB] rotate-0'
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0.1 : 0.28, ease: EASE_PREMIUM }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#E2E8F0]/80 px-5 sm:px-6 py-4 sm:py-5 text-sm sm:text-base leading-relaxed text-[#475569]">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
