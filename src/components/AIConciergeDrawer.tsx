import { Fragment, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageSquare, Mic, MicOff, Send, Trash2, Volume2, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AI_DRAWER_OPEN_EVENT, WHATSAPP_OPEN_EVENT } from './WhatsAppChatWidget';
import { WhatsAppIcon } from './WhatsAppIcon';
import { MAX_CHAT_MESSAGE_LENGTH } from '../utils/chatHelpers';
import {
  buildWhatsAppUrl,
  CONTACT_DIRECT_WHATSAPP_MESSAGE,
  WHATSAPP_DISPLAY_NUMBER,
} from '../utils/whatsapp';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface TranscriptEntry {
  id: string;
  speaker: 'You' | 'Callora AI';
  text: string;
}

const CHAT_STORAGE_KEY = 'callora_ai_chat_history_v2';

const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'welcome',
    role: 'model',
    text: "Hello! 👋 Welcome to Callora — Smarter Business. Better Operations. Ask me in English or Hinglish about our Staff Augmentation, AI & Automation, Digital Solutions, Hiring Solutions, Tech & Development, Digital Marketing, or BPO & Customer Operations services.",
  },
];

const SUGGESTIONS = [
  'What services does Callora provide?',
  'I need Staff Augmentation for my team.',
  'How is Staff Augmentation different from Hiring Solutions?',
  'I want an AI chatbot for my business.',
  'I need a website developed.',
  'I need BPO & Customer Operations support.',
];

function loadSessionChat(): ChatMessage[] {
  if (typeof window === 'undefined') return INITIAL_CHAT;
  try {
    const raw = window.sessionStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return INITIAL_CHAT;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed.filter(
        (m): m is ChatMessage =>
          Boolean(m && typeof m.id === 'string' && (m.role === 'user' || m.role === 'model') && typeof m.text === 'string'),
      );
    }
  } catch {
    // Fallback to initial greeting
  }
  return INITIAL_CHAT;
}

function renderMessageText(text: string, isUser: boolean) {
  const tokenRegex = /(https:\/\/[^\s)]+|hellocallora\.ai@gmail\.com)/g;
  const parts = text.split(tokenRegex);
  return parts.map((part, idx) => {
    if (part.startsWith('https://')) {
      const cleanUrl = part.replace(/[.,;!?]+$/, '');
      const trailing = part.slice(cleanUrl.length);
      return (
        <Fragment key={idx}>
          <a
            href={cleanUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`underline underline-offset-2 font-semibold break-all ${
              isUser ? 'text-white' : 'text-[#2563EB] hover:text-[#1D4ED8]'
            }`}
          >
            {cleanUrl}
          </a>
          {trailing}
        </Fragment>
      );
    }
    if (part === 'hellocallora.ai@gmail.com') {
      return (
        <a
          key={idx}
          href={`mailto:${part}`}
          className={`underline underline-offset-2 font-semibold ${
            isUser ? 'text-white' : 'text-[#2563EB] hover:text-[#1D4ED8]'
          }`}
        >
          {part}
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function float32ToBase64Pcm16(float32: Float32Array): string {
  const int16 = new Int16Array(float32.length);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
  }
  const bytes = new Uint8Array(int16.buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64Pcm16ToFloat32(base64: string): Float32Array<ArrayBuffer> {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer);
  const float32 = new Float32Array(new ArrayBuffer(int16.length * 4));
  for (let i = 0; i < int16.length; i++) {
    float32[i] = int16[i] / 32768;
  }
  return float32;
}

export function AIConciergeDrawer({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'chat' | 'voice'>('chat');

  // Text chat state (Gemini Flash via /api/chat)
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadSessionChat());
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const threadEndRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  // Live voice state (gemini-3.8-live)
  const [voiceState, setVoiceState] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');
  const [voiceMuted, setVoiceMuted] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<TranscriptEntry[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const mutedRef = useRef(false);
  const voiceStateRef = useRef(voiceState);

  mutedRef.current = voiceMuted;
  voiceStateRef.current = voiceState;

  useEffect(() => {
    try {
      window.sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // Ignore storage quota issues
    }
  }, [messages]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [messages, sending, open, reducedMotion]);

  const stopVoiceSession = () => {
    try {
      processorRef.current?.disconnect();
      processorRef.current = null;
    } catch {
      // ignore
    }
    try {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    } catch {
      // ignore
    }
    try {
      inputCtxRef.current?.close();
      inputCtxRef.current = null;
    } catch {
      // ignore
    }
    try {
      activeSourcesRef.current.forEach((s) => {
        try {
          s.stop();
        } catch {
          // ignore
        }
      });
      activeSourcesRef.current = [];
      outputCtxRef.current?.close();
      outputCtxRef.current = null;
    } catch {
      // ignore
    }
    try {
      wsRef.current?.close();
      wsRef.current = null;
    } catch {
      // ignore
    }
    nextStartTimeRef.current = 0;
    setVoiceState('idle');
  };

  useEffect(() => {
    const onWhatsAppOpen = () => {
      stopVoiceSession();
      setOpen(false);
    };
    window.addEventListener(WHATSAPP_OPEN_EVENT, onWhatsAppOpen);
    return () => {
      window.removeEventListener(WHATSAPP_OPEN_EVENT, onWhatsAppOpen);
      stopVoiceSession();
    };
  }, []);

  const sendMessage = async (textToSend?: string) => {
    const content = (textToSend ?? input).trim();
    if (!content || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: content,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setChatError(null);
    setSending(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setChatError(data.error || 'Unable to reach Callora AI right now.');
      } else {
        setMessages((prev) => [
          ...prev,
          { id: `m-${Date.now()}`, role: 'model', text: data.reply },
        ]);
      }
    } catch {
      setChatError('Network error communicating with Callora AI.');
    } finally {
      setSending(false);
    }
  };

  const playPcm24k = (base64: string) => {
    const ctx = outputCtxRef.current;
    if (!ctx) return;
    const samples = base64Pcm16ToFloat32(base64);
    const buffer = ctx.createBuffer(1, samples.length, 24000);
    buffer.copyToChannel(samples, 0);

    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(ctx.destination);

    const now = ctx.currentTime;
    if (nextStartTimeRef.current < now) {
      nextStartTimeRef.current = now + 0.02;
    }
    src.start(nextStartTimeRef.current);
    nextStartTimeRef.current += buffer.duration;
    activeSourcesRef.current.push(src);
    src.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((item) => item !== src);
    };
  };

  const startVoiceSession = async () => {
    if (voiceState === 'connected' || voiceState === 'connecting') return;
    setVoiceError(null);
    setVoiceState('connecting');

    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        throw new Error('Microphone access is not supported in this browser.');
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const inputCtx = new AudioContext({ sampleRate: 16000 });
      const outputCtx = new AudioContext({ sampleRate: 24000 });
      inputCtxRef.current = inputCtx;
      outputCtxRef.current = outputCtx;

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${protocol}//${window.location.host}/api/live`);
      wsRef.current = ws;

      ws.onopen = () => {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        source.connect(processor);
        processor.connect(inputCtx.destination);

        processor.onaudioprocess = (e) => {
          if (mutedRef.current || ws.readyState !== WebSocket.OPEN) return;
          const channelData = e.inputBuffer.getChannelData(0);
          const b64 = float32ToBase64Pcm16(channelData);
          ws.send(JSON.stringify({ audio: b64 }));
        };
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);
          if (msg.ready) {
            setVoiceState('connected');
          }
          if (msg.error) {
            setVoiceError(msg.error);
            stopVoiceSession();
            setVoiceState('error');
          }
          if (msg.audio) {
            playPcm24k(msg.audio);
          }
          if (msg.interrupted) {
            activeSourcesRef.current.forEach((s) => {
              try {
                s.stop();
              } catch {
                // ignore
              }
            });
            activeSourcesRef.current = [];
            nextStartTimeRef.current = 0;
          }
          if (msg.inputTranscript) {
            setTranscripts((prev) => [
              ...prev.slice(-14),
              { id: `in-${Date.now()}-${Math.random()}`, speaker: 'You', text: msg.inputTranscript },
            ]);
          }
          if (msg.outputTranscript) {
            setTranscripts((prev) => [
              ...prev.slice(-14),
              { id: `out-${Date.now()}-${Math.random()}`, speaker: 'Callora AI', text: msg.outputTranscript },
            ]);
          }
        } catch {
          // ignore malformed messages
        }
      };

      ws.onerror = () => {
        setVoiceError('Unable to establish live voice connection.');
        stopVoiceSession();
        setVoiceState('error');
      };

      ws.onclose = () => {
        if (voiceStateRef.current === 'connected') {
          setVoiceState('idle');
        }
      };
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Microphone permission or audio setup failed.';
      setVoiceError(message);
      stopVoiceSession();
      setVoiceState('error');
    }
  };

  return (
    <>
      {/* Floating compact trigger stacked cleanly above WhatsApp launcher */}
      {!open && (
        <button
          type="button"
          onClick={() => {
            window.dispatchEvent(new CustomEvent(AI_DRAWER_OPEN_EVENT));
            setOpen(true);
          }}
          aria-label="Open Callora AI Concierge"
          className="fixed bottom-[86px] right-4 sm:right-5 z-40 inline-flex items-center gap-2 rounded-xl border border-[#DBEAFE] bg-white px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#0F172A] shadow-[0_10px_30px_rgba(37,99,235,0.16)] transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
            <MessageSquare className="h-4 w-4" />
          </span>
          <span>Callora AI</span>
        </button>
      )}

      {/* Slide-over AI Concierge Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            aria-label="Callora AI Concierge"
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 right-4 z-50 flex h-[min(560px,calc(100dvh-5.5rem))] w-[min(410px,calc(100vw-2rem))] origin-bottom-right flex-col rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.16)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
              <div>
                <h2 className="font-display text-sm font-bold text-[#0F172A]">
                  Callora AI Assistant
                </h2>
                <p className="text-xs text-[#475569]">
                  English &amp; Hinglish · Bhopal, Indore &amp; Pan-India
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  stopVoiceSession();
                  setOpen(false);
                }}
                aria-label="Close Callora AI Concierge"
                className="rounded-lg p-1.5 text-[#475569] hover:bg-[#F8FBFF] hover:text-[#0F172A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Mode Tabs */}
            <div className="flex items-center gap-1 border-b border-[#E2E8F0] bg-[#F8FBFF] p-1.5">
              <button
                type="button"
                onClick={() => setTab('chat')}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'chat'
                    ? 'bg-white text-[#2563EB] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Chat Assistant
              </button>
              <button
                type="button"
                onClick={() => setTab('voice')}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  tab === 'voice'
                    ? 'bg-white text-[#2563EB] shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Live Voice
              </button>
            </div>

            {tab === 'chat' ? (
              <>
                {/* Scrollable conversation thread */}
                <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-white">
                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16 }}
                      className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          m.role === 'user'
                            ? 'bg-[#2563EB] text-white'
                            : 'border border-[#E2E8F0] bg-[#F8FBFF] text-[#0F172A]'
                        }`}
                      >
                        {renderMessageText(m.text, m.role === 'user')}
                      </div>
                    </motion.div>
                  ))}

                  {sending && (
                    <div className="flex items-start">
                      <div
                        aria-label="Callora AI is typing"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2.5"
                      >
                        {[0, 1, 2].map((dot) => (
                          <motion.span
                            key={dot}
                            className="h-1.5 w-1.5 rounded-full bg-[#2563EB]"
                            animate={
                              reducedMotion
                                ? { opacity: 0.7 }
                                : { y: [0, -4, 0], opacity: [0.45, 1, 0.45] }
                            }
                            transition={
                              reducedMotion
                                ? undefined
                                : { duration: 0.75, repeat: Infinity, delay: dot * 0.14 }
                            }
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {chatError && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
                    >
                      {chatError}
                    </div>
                  )}
                  <div ref={threadEndRef} />
                </div>

                {/* Quick Suggestions */}
                {messages.length <= 2 && (
                  <div className="border-t border-[#E2E8F0] bg-[#F8FBFF] px-3 py-2 flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        disabled={sending}
                        onClick={() => sendMessage(s)}
                        className="rounded-lg border border-[#DBEAFE] bg-white px-2.5 py-1 text-left text-[11px] font-medium text-[#2563EB] hover:bg-[#EFF6FF] disabled:opacity-50"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                {/* WhatsApp direct connect strip */}
                <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FBFF] px-3.5 py-2 text-[11px] text-[#475569]">
                  <span className="truncate">Prefer direct messaging?</span>
                  <a
                    href={buildWhatsAppUrl(CONTACT_DIRECT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#25D366] px-2.5 py-1 font-semibold text-white hover:bg-[#1EBE5D]"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5" />
                    <span>WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>

                {/* Input bar */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                  }}
                  className="flex items-center gap-2 border-t border-[#E2E8F0] p-3 bg-white rounded-b-2xl"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setMessages(INITIAL_CHAT);
                      setChatError(null);
                      try {
                        window.sessionStorage.removeItem(CHAT_STORAGE_KEY);
                      } catch {
                        // ignore
                      }
                    }}
                    aria-label="Clear chat history"
                    title="Clear chat"
                    className="rounded-lg p-2 text-[#475569] hover:bg-[#F8FBFF] hover:text-[#0F172A]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                  <input
                    type="text"
                    value={input}
                    maxLength={MAX_CHAT_MESSAGE_LENGTH}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask in English or Hinglish..."
                    aria-label="Message Callora AI"
                    className="flex-1 rounded-lg border border-[#E2E8F0] bg-[#F8FBFF] px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={sending || !input.trim()}
                    aria-label="Send message"
                    className="inline-flex items-center justify-center rounded-lg bg-[#2563EB] p-2 text-white disabled:opacity-45 hover:bg-[#1D4ED8]"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              </>
            ) : (
            /* Live Voice Tab (gemini-3.8-live) */
            <div className="flex flex-1 flex-col justify-between p-4 bg-white rounded-b-2xl overflow-hidden">
              <div className="space-y-3">
                <div className="rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] p-4 text-center space-y-2">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#2563EB] shadow-sm">
                    <Volume2 className="h-6 w-6" />
                  </div>
                  <p className="text-sm font-semibold text-[#0F172A]">
                    {voiceState === 'connected'
                      ? 'Live Voice Session Active'
                      : voiceState === 'connecting'
                      ? 'Connecting to Callora Voice...'
                      : 'Speak Directly with Callora AI'}
                  </p>
                  <p className="text-xs text-[#475569]">
                    Real-time two-way voice consultation powered by Gemini Live.
                  </p>
                </div>

                {voiceError && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700"
                  >
                    {voiceError}
                  </div>
                )}

                {/* Live transcripts */}
                <div className="h-44 overflow-y-auto rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] p-3 space-y-2">
                  {transcripts.length === 0 ? (
                    <p className="text-xs text-[#64748B] text-center pt-14">
                      Start a live session to see real-time speech transcripts.
                    </p>
                  ) : (
                    transcripts.map((t) => (
                      <div key={t.id} className="text-xs leading-relaxed">
                        <span className="font-semibold text-[#2563EB]">{t.speaker}: </span>
                        <span className="text-[#0F172A]">{t.text}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E2E8F0]">
                {voiceState === 'connected' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setVoiceMuted((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FBFF] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#EFF6FF]"
                    >
                      {voiceMuted ? <MicOff className="h-4 w-4 text-red-600" /> : <Mic className="h-4 w-4 text-[#2563EB]" />}
                      {voiceMuted ? 'Unmute' : 'Mute Mic'}
                    </button>
                    <button
                      type="button"
                      onClick={stopVoiceSession}
                      className="rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      End Voice Session
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onNavigate('/appointment');
                      }}
                      className="text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      Prefer to schedule?
                    </button>
                    <button
                      type="button"
                      onClick={startVoiceSession}
                      disabled={voiceState === 'connecting'}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8] disabled:opacity-50"
                    >
                      <Mic className="h-4 w-4" />
                      {voiceState === 'connecting' ? 'Connecting...' : 'Start Voice Call'}
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </motion.aside>
      )}
      </AnimatePresence>
    </>
  );
}
