import { ArrowUpRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CONTACT_DIRECT_WHATSAPP_MESSAGE,
  WHATSAPP_DISPLAY_NUMBER,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WhatsAppContactCardProps {
  compact?: boolean;
}

/**
 * Reusable WhatsApp contact card for the Contact section and other conversion surfaces.
 */
export function WhatsAppContactCard({ compact = false }: WhatsAppContactCardProps) {
  const directUrl = buildWhatsAppUrl(CONTACT_DIRECT_WHATSAPP_MESSAGE);

  return (
    <div
      className={`rounded-2xl border border-[#BBF7D0] bg-gradient-to-br from-[#F0FDF4] via-white to-[#F8FBFF] ${
        compact ? 'p-5 space-y-3.5' : 'p-6 space-y-4'
      } shadow-[0_12px_32px_rgba(37,211,102,0.10)]`}
    >
      <div className="flex items-start gap-3.5">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white shadow-[0_6px_18px_rgba(37,211,102,0.28)]">
          <WhatsAppIcon className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-wider uppercase text-[#15803D]">
            Direct Business Messaging
          </p>
          <h2 className="mt-0.5 font-display text-lg font-bold text-[#0F172A]">
            Let&apos;s Talk on WhatsApp
          </h2>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-[#475569]">
        Have a project in mind or need help with your business operations? Connect directly with our team on WhatsApp.
      </p>

      <div className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-mono text-sm font-bold text-[#0F172A] tabular-nums">
            {WHATSAPP_DISPLAY_NUMBER}
          </p>
          <p className="text-xs text-[#475569]">Available for business inquiries.</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-2.5 py-1 text-[11px] font-semibold text-[#15803D] shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
          Online
        </span>
      </div>

      <a
        href={directUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(37,211,102,0.28)] transition-all duration-150 hover:bg-[#1EBE5D] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Chat on WhatsApp</span>
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}
