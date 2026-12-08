import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ServiceItem } from '../data/calloraData';

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  className?: string;
  onSelectDetails: (slug: string) => void;
  onBookCall: (title: string) => void;
}

const CARD_EASE = [0.22, 1, 0.36, 1] as const;

export function ServiceCard({
  service,
  index,
  className = '',
  onSelectDetails,
  onBookCall,
}: ServiceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 5, ry: px * 6, hovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  const isPrimary = Boolean(service.isPrimary);

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reducedMotion ? 0.15 : 0.42,
        delay: reducedMotion ? 0 : index * 0.06,
        ease: CARD_EASE,
      }}
      className={`perspective-stage h-full ${className}`}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          reducedMotion
            ? undefined
            : {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${
                  tilt.hovered ? 6 : 0
                }px)`,
              }
        }
        className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-[border-color,box-shadow,transform] duration-200 ease-out will-change-transform ${
          isPrimary
            ? 'border-[#93C5FD] ring-1 ring-[#DBEAFE] bg-gradient-to-b from-[#F8FBFF] to-white shadow-[0_12px_34px_rgba(37,99,235,0.08)] hover:border-[#2563EB] hover:shadow-[0_20px_50px_rgba(37,99,235,0.14)]'
            : 'border-[#E2E8F0] bg-white shadow-[0_10px_30px_rgba(15,23,42,0.04)] hover:border-[#93C5FD] hover:shadow-[0_20px_50px_rgba(37,99,235,0.11)]'
        }`}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold text-[#2563EB]">{service.index}</span>
            <span
              className={`text-xs font-medium ${
                isPrimary
                  ? 'rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]'
                  : 'text-[#475569]'
              }`}
            >
              {isPrimary ? 'Primary Service' : service.outcomes[0]?.value}
            </span>
          </div>

          <h2 className="font-display text-xl font-bold text-[#0F172A]">{service.title}</h2>
          <p className="text-sm leading-relaxed text-[#475569]">{service.summary}</p>

          <ul className="space-y-1.5 pt-2">
            {service.capabilities.slice(0, 3).map((cap) => (
              <li key={cap} className="flex items-start gap-2 text-xs text-[#0F172A]">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#06B6D4]" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            onClick={() => onSelectDetails(service.slug)}
            className="group/details inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] rounded"
          >
            <span>Service Details</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover/details:translate-x-1" />
          </button>
          <button
            type="button"
            onClick={() => onBookCall(service.title)}
            className="text-xs font-semibold text-[#475569] transition-colors hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] rounded"
          >
            Book Call
          </button>
        </div>
      </div>
    </motion.div>
  );
}
