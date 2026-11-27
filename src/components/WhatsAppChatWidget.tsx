import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  buildWhatsAppUrl,
  CONTACT_DIRECT_WHATSAPP_MESSAGE,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_QUICK_REPLIES,
  WhatsAppQuickReply,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export const WHATSAPP_OPEN_EVENT = 'callora:open-whatsapp-widget';
export const AI_DRAWER_OPEN_EVENT = 'callora:open-ai-drawer';

function TypingDots({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div
      aria-label="Preparing preview response"
      className="inline-flex items-center gap-1 rounded-2xl rounded-tl-sm border border-[#E2E8F0] bg-white px-3.5 py-2.5 shadow-sm"
    >
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="h-1.5 w-1.5 rounded-full bg-[#25D366]"
          animate={reducedMotion ? { opacity: 0.7 } : { y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
          transition={
            reducedMotion
              ? undefined
              : { duration: 0.75, repeat: Infinity, delay: dot * 0.14, ease: 'easeInOut' }
          }
        />
      ))}
    </div>
  );
}

/**
 * Floating WhatsApp launcher button and light-theme interactive preview widget.
 */
export function WhatsAppChatWidget() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<WhatsAppQuickReply | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [showResponse, setShowResponse] = useState(false);

  const reducedMotion = Boolean(useReducedMotion());
  const typingTimerRef = useRef<number | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  const clearTypingTimer = () => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

  useEffect(() => {
    const onAiOpen = () => {
      setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener(AI_DRAWER_OPEN_EVENT, onAiOpen);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener(AI_DRAWER_OPEN_EVENT, onAiOpen);
      window.removeEventListener('keydown', onKeyDown);
      clearTypingTimer();
    };
  }, []);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }, [open, selectedOption, isTyping, showResponse, reducedMotion]);

  const handleToggleOpen = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next) {
        window.dispatchEvent(new CustomEvent(WHATSAPP_OPEN_EVENT));
      }
      return next;
    });
  };

  const handleSelectQuickReply = (option: WhatsAppQuickReply) => {
    clearTypingTimer();
    setSelectedOption(option);

    if (reducedMotion) {
      setIsTyping(false);
      setShowResponse(true);
      return;
    }

    setShowResponse(false);
    setIsTyping(true);
    typingTimerRef.current = window.setTimeout(() => {
      setIsTyping(false);
      setShowResponse(true);
      typingTimerRef.current = null;
    }, 420);
  };

  const handleResetSelection = () => {
    clearTypingTimer();
    setSelectedOption(null);
    setIsTyping(false);
    setShowResponse(false);
  };

  const continueUrl = selectedOption
    ? buildWhatsAppUrl(selectedOption.prefilledMessage)
    : buildWhatsAppUrl(CONTACT_DIRECT_WHATSAPP_MESSAGE);

  return (
    <div className="fixed bottom-5 right-4 sm:right-5 z-50 flex flex-col items-end">
      {/* Compact Interactive WhatsApp Preview Panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Callora WhatsApp Business Support Preview"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 14 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 flex max-h-[min(540px,calc(100dvh-6.5rem))] w-[min(372px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.18)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] bg-white px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_4px_12px_rgba(37,211,102,0.3)]">
                  <WhatsAppIcon className="h-5 w-5" />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-[#22C55E]"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-sm font-bold text-[#0F172A] truncate">
                    Callora
                  </h2>
                  <p className="text-xs text-[#475569] truncate">
                    Business Support · {WHATSAPP_DISPLAY_NUMBER}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp chat preview"
                className="rounded-lg p-1.5 text-[#475569] transition-colors hover:bg-[#F8FBFF] hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Preview Conversation Area */}
            <div className="flex-1 overflow-y-auto bg-[#F8FBFF] px-4 py-4 space-y-3.5">
              {/* Welcome Message */}
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="max-w-[90%] rounded-2xl rounded-tl-sm border border-[#E2E8F0] bg-white px-3.5 py-3 text-sm leading-relaxed text-[#0F172A] shadow-sm"
              >
                <p>Hello! 👋 Welcome to Callora.</p>
                <p className="mt-1 text-[#475569]">How can we help your business today?</p>
              </motion.div>

              {/* Quick-Reply Options */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-[#475569]">
                    Choose a topic
                  </p>
                  {selectedOption && (
                    <button
                      type="button"
                      onClick={handleResetSelection}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2563EB] hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {WHATSAPP_QUICK_REPLIES.map((option) => {
                    const isSelected = selectedOption?.id === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleSelectQuickReply(option)}
                        className={`min-h-[36px] rounded-xl border px-3 py-1.5 text-left text-xs font-semibold transition-all duration-150 focus-visible:outline-2 focus-visible:outline-[#2563EB] ${
                          isSelected
                            ? 'border-[#25D366] bg-[#DCFCE7] text-[#14532D] shadow-sm'
                            : 'border-[#DBEAFE] bg-white text-[#0F172A] hover:border-[#25D366] hover:bg-[#F0FDF4]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Visitor Selection Preview Bubble */}
              <AnimatePresence mode="wait">
                {selectedOption && (
                  <motion.div
                    key={selectedOption.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="space-y-3 pt-1"
                  >
                    <div className="flex justify-end">
                      <div className="max-w-[85%] rounded-2xl rounded-tr-sm border border-[#BBF7D0] bg-[#DCFCE7] px-3.5 py-2.5 text-xs font-semibold text-[#14532D] shadow-sm">
                        {selectedOption.label}
                      </div>
                    </div>

                    {isTyping && (
                      <div className="flex justify-start">
                        <TypingDots reducedMotion={reducedMotion} />
                      </div>
                    )}

                    {showResponse && (
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2.5"
                      >
                        <div className="max-w-[92%] rounded-2xl rounded-tl-sm border border-[#E2E8F0] bg-white px-3.5 py-3 text-xs leading-relaxed text-[#0F172A] shadow-sm space-y-2">
                          <p>{selectedOption.previewResponse}</p>
                          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FBFF] px-2.5 py-2 text-[11px] text-[#475569]">
                            <span className="font-semibold text-[#0F172A]">Prefilled WhatsApp message: </span>
                            &ldquo;{selectedOption.prefilledMessage}&rdquo;
                          </div>
                        </div>

                        <a
                          href={continueUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(37,211,102,0.28)] transition-all duration-150 hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
                        >
                          <WhatsAppIcon className="h-4 w-4" />
                          <span>Continue on WhatsApp</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </motion.div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div ref={scrollEndRef} />
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] bg-white px-4 py-2.5 text-[11px] text-[#475569]">
              <span>Opens WhatsApp directly</span>
              <a
                href={buildWhatsAppUrl(CONTACT_DIRECT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#15803D] hover:underline"
              >
                <span>Direct Chat</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Fixed Floating WhatsApp Circular Launcher */}
      <div className="relative flex items-center">
        {/* Hover Tooltip */}
        <AnimatePresence>
          {hovered && !open && (
            <motion.div
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.14 }}
              role="tooltip"
              className="pointer-events-none absolute -top-9 right-0 whitespace-nowrap rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] shadow-md"
            >
              Chat with Callora
            </motion.div>
          )}
        </AnimatePresence>

        {/* Soft Pulse Ring */}
        {!open && !reducedMotion && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping"
          />
        )}

        <motion.button
          type="button"
          onClick={handleToggleOpen}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
          whileHover={reducedMotion ? undefined : { scale: 1.05 }}
          whileTap={reducedMotion ? undefined : { scale: 0.96 }}
          aria-label={open ? 'Close WhatsApp chat widget' : 'Chat with Callora on WhatsApp'}
          aria-expanded={open}
          title="Chat with Callora"
          className="relative inline-flex h-13 min-w-13 sm:h-14 sm:min-w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_rgba(37,211,102,0.38)] transition-colors duration-200 hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] px-3.5 gap-0 sm:hover:px-4 sm:hover:gap-2"
        >
          {open ? (
            <X className="h-6 w-6 shrink-0" />
          ) : (
            <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
          )}
          <span
            className={`hidden sm:inline-block overflow-hidden whitespace-nowrap text-xs font-semibold transition-all duration-200 ${
              hovered && !open ? 'max-w-[96px] opacity-100' : 'max-w-0 opacity-0'
            }`}
          >
            Chat with us
          </span>
        </motion.button>
      </div>
    </div>
  );
}
