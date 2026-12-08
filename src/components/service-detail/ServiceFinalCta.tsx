import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface ServiceFinalCtaProps {
  serviceTitle: string;
  onBookConsultation: (serviceTitle: string) => void;
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

export function ServiceFinalCta({ serviceTitle, onBookConsultation }: ServiceFinalCtaProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const whatsappMessage = `Hello Callora! I'm interested in your ${serviceTitle} services. I would like to discuss my business requirements.`;

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-20 sm:pb-24">
      <motion.div
        initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: reducedMotion ? 0.1 : 0.5, ease: EASE_PREMIUM }}
        className="relative overflow-hidden rounded-[28px] border border-[#DBEAFE] bg-gradient-to-br from-[#EFF6FF] via-white to-[#F8FBFF] p-8 sm:p-14 text-center shadow-[0_24px_70px_rgba(37,99,235,0.12)]"
      >
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#BFDBFE] bg-white text-[#2563EB] shadow-sm">
            <Sparkles className="h-6 w-6" />
          </div>

          <h2
            className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A]"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s Build Something Together.
          </h2>

          <p className="mx-auto max-w-xl text-base sm:text-lg leading-relaxed text-[#475569]">
            Tell us about your business requirements, and let&apos;s explore the right {serviceTitle} solution for your goals.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onBookConsultation(serviceTitle)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(37,99,235,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#BBF7D0] bg-white px-6 py-3.5 text-sm font-semibold text-[#15803D] shadow-[0_8px_22px_rgba(37,211,102,0.14)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F0FDF4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              <span>Talk on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
