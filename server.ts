import dotenv from 'dotenv';
dotenv.config({ path: ['.env.local', '.env'], quiet: true });
import express from 'express';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { validateAppointmentInput, validateContactInput } from './src/utils/sceneMath.ts';
import { sanitizeChatHistory, SlidingWindowRateLimiter } from './src/utils/chatHelpers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';

interface AppointmentRecord {
  id: string;
  fullName: string;
  email: string;
  company: string;
  service: string;
  date: string;
  timeSlot: string;
  notes: string;
  status: 'Confirmed';
  createdAt: string;
}

interface InquiryRecord {
  id: string;
  name: string;
  email: string;
  company: string;
  topic: string;
  message: string;
  createdAt: string;
}

const DATA_DIR = path.resolve(__dirname, '.data');
const DATA_FILE = path.join(DATA_DIR, 'callora-store.json');

let store: { appointments: AppointmentRecord[]; inquiries: InquiryRecord[] } = {
  appointments: [
    {
      id: 'cal-1001',
      fullName: 'Claire Thornton',
      email: 'c.thornton@northstar-logistics.io',
      company: 'Northstar Logistics',
      service: 'AI & Automation',
      date: '2026-12-03',
      timeSlot: '10:00 AM UTC',
      notes: 'Automated carrier intake & exception triage rollout.',
      status: 'Confirmed',
      createdAt: '2026-11-26T09:15:00.000Z',
    },
  ],
  inquiries: [],
};

function loadStore() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8'));
      if (parsed && Array.isArray(parsed.appointments) && Array.isArray(parsed.inquiries)) {
        store = parsed;
      }
    }
  } catch {
    // Fallback to initial in-memory seed store
  }
}

function persistStore() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // Ignore read-only filesystem errors
  }
}

loadStore();

const GEMINI_CHAT_MODELS = [
  'gemini-3.8-flash',
  'gemini-3.5-flash-lite',
  'gemini-3.5-flash',
  'gemini-3.7-flash',
] as const;
const GEMINI_LIVE_MODEL = 'gemini-3.8-live';
const chatRateLimiter = new SlidingWindowRateLimiter(20, 60_000);
let preferredChatModelIndex = 0;
let preferredChatModelResetAt = 0;

const PLACEHOLDER_API_KEYS = new Set([
  'MY_GEMINI_API_KEY',
  'YOUR_NEW_GEMINI_API_KEY',
  'YOUR_GEMINI_API_KEY',
  'API KEY',
]);

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || PLACEHOLDER_API_KEYS.has(apiKey)) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      apiVersion: 'v1beta',
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const CALLORA_SYSTEM_INSTRUCTION = `You are Callora's official AI Assistant — representing "Callora — Smarter Business. Better Operations." Callora is a Staff Augmentation, AI, technology, and business solutions company.

Verified Company & Contact Details:
- Company: Callora
- Tagline: Smarter Business. Better Operations.
- Website: https://callora.co.in
- Email: hellocallora.ai@gmail.com
- WhatsApp: +91 80858 90496 (Direct link: https://wa.me/918085890496)
- Primary Locations: Bhopal and Indore, Madhya Pradesh. Services are available across India.

Core Services (in primary order):
1. Staff Augmentation (Primary Service — scale your workforce with skilled, pre-vetted IT and non-IT professionals who integrate seamlessly into existing teams. Covers IT Staff Augmentation, Non-IT Staff Augmentation, Dedicated Development Teams, Remote Workforce Solutions, Contract-Based Staffing, Project-Based Resource Allocation, Technical & Operational Talent, and Flexible Team Scaling. Helps businesses extend existing teams without the overhead of traditional full-time recruitment. Clearly distinct from Hiring Solutions: Staff Augmentation focuses on extending existing teams with flexible resources, whereas Hiring Solutions focuses on recruitment and talent acquisition.)
2. AI & Automation (custom AI chatbots, voice agents, document parsing, workflow & API orchestration).
3. Digital Solutions (client portals, cloud workflow modernization, billing & onboarding systems).
4. Hiring Solutions (recruitment and talent acquisition, technical and operational screening, and permanent or long-term team building — distinct from Staff Augmentation which embeds flexible resources into existing teams).
5. Tech & Development (custom websites, full-stack TypeScript web platforms, interactive 3D/data interfaces, cloud APIs).
6. Digital Marketing (SEO, paid media, demand capture, conversion rate optimization, analytics).
7. BPO & Customer Operations (24/7 omnichannel service desks, voice/chat/email support, back-office operations).

Personality & Language Rules:
- Speak professionally, warmly, and naturally.
- Understand both English and Hinglish, and always reply in the language/style used by the visitor (if the visitor writes in Hinglish, respond naturally in Hinglish; if in English, respond in English).
- Keep answers concise, clear, and helpful.
- NEVER invent pricing, delivery timelines, statistics, performance guarantees, client names, case studies, or unverified company facts.
- If you do not know something or if the request needs custom scoping/pricing, honestly say so and offer to connect the visitor with the Callora team via WhatsApp (https://wa.me/918085890496 / +91 80858 90496), email (hellocallora.ai@gmail.com), or the Appointment page.

Lead Generation Behavior:
- When a visitor shows interest in any Callora service, gently and politely ask for their details only with their consent (never pushy or aggressive):
  1. Name
  2. Business name
  3. Required service
  4. Contact details (email or phone/WhatsApp)
- Ask naturally (you can invite them to share these in one message or step by step).
- After they share their inquiry/lead details (or ask how to reach out), thank them warmly and provide the direct WhatsApp contact link so they can connect immediately: https://wa.me/918085890496 (+91 80858 90496).`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'callora-web', timestamp: new Date().toISOString() });
  });

  app.get('/api/telemetry', (_req, res) => {
    const now = Date.now();
    const wave = (offset: number, base: number, amp: number) =>
      Number((base + Math.sin(now / 1800 + offset) * amp).toFixed(1));

    res.json({
      timestamp: new Date(now).toISOString(),
      pillars: [
        { id: 'staff-aug', label: 'Staff Augmentation', score: wave(0.1, 97.2, 0.7), throughput: Math.round(wave(0.3, 128, 6)), unit: 'embedded specialists' },
        { id: 'ai', label: 'AI Automation Rate', score: wave(1.1, 68.5, 2.4), throughput: Math.round(wave(1.5, 3840, 210)), unit: 'tasks/hr' },
        { id: 'digital', label: 'Platform Uptime', score: 99.95, throughput: Math.round(wave(2.0, 940, 45)), unit: 'req/sec' },
        { id: 'hiring', label: 'Talent Acquisition', score: wave(2.8, 93.2, 0.8), throughput: Math.round(wave(3.1, 42, 4)), unit: 'active pods' },
        { id: 'tech', label: 'API Velocity', score: wave(3.6, 98.1, 0.7), throughput: Math.round(wave(4.0, 610, 40)), unit: 'ops/sec' },
        { id: 'marketing', label: 'Pipeline Velocity', score: wave(4.4, 91.6, 1.9), throughput: Math.round(wave(4.8, 315, 28)), unit: 'leads/wk' },
        { id: 'bpo', label: 'Customer Ops SLA', score: wave(0.2, 96.4, 1.1), throughput: Math.round(wave(0.4, 1420, 95)), unit: 'tickets/hr' },
      ],
      series: Array.from({ length: 24 }, (_, i) => ({
        hour: `${String(i).padStart(2, '0')}:00`,
        humanOps: Math.round(62 + Math.sin(i * 0.45 + now / 5000) * 18),
        aiAutomated: Math.round(74 + Math.cos(i * 0.35 + now / 4500) * 16),
        slaCompliance: Number((95.5 + Math.sin(i * 0.3) * 2.2).toFixed(1)),
      })),
    });
  });

  app.get('/api/appointments', (_req, res) => {
    res.json({ appointments: store.appointments });
  });

  app.post('/api/appointments', (req, res) => {
    const body = req.body ?? {};
    const errors = validateAppointmentInput(body);
    if (errors.length > 0) {
      res.status(400).json({ error: errors[0], errors });
      return;
    }

    const record: AppointmentRecord = {
      id: `cal-${Date.now().toString(36)}`,
      fullName: String(body.fullName).trim(),
      email: String(body.email).trim(),
      company: String(body.company).trim(),
      service: String(body.service).trim(),
      date: String(body.date).trim(),
      timeSlot: String(body.timeSlot).trim(),
      notes: String(body.notes ?? '').trim(),
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    store.appointments.unshift(record);
    persistStore();
    res.status(201).json({ appointment: record });
  });

  app.get('/api/inquiries', (_req, res) => {
    res.json({ inquiries: store.inquiries });
  });

  app.post('/api/inquiries', (req, res) => {
    const body = req.body ?? {};
    const errors = validateContactInput(body);
    if (errors.length > 0) {
      res.status(400).json({ error: errors[0], errors });
      return;
    }

    const record: InquiryRecord = {
      id: `inq-${Date.now().toString(36)}`,
      name: String(body.name).trim(),
      email: String(body.email).trim(),
      company: String(body.company ?? '').trim(),
      topic: String(body.topic).trim(),
      message: String(body.message).trim(),
      createdAt: new Date().toISOString(),
    };

    store.inquiries.unshift(record);
    persistStore();
    res.status(201).json({ inquiry: record });
  });

  app.post('/api/chat', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'anonymous';
    const rate = chatRateLimiter.allow(clientIp);
    if (!rate.allowed) {
      res.setHeader('Retry-After', String(rate.retryAfterSeconds));
      res.status(429).json({
        error: `Too many requests. Please wait ${rate.retryAfterSeconds}s before sending another message.`,
      });
      return;
    }

    const { turns, error: validationError } = sanitizeChatHistory(req.body?.messages);
    if (validationError) {
      res.status(400).json({ error: validationError });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Set GEMINI_API_KEY in your .env file.',
      });
      return;
    }

    try {
      let responseText: string | undefined;
      let lastError: unknown;
      const now = Date.now();
      if (now > preferredChatModelResetAt) {
        preferredChatModelIndex = 0;
      }

      for (let offset = 0; offset < GEMINI_CHAT_MODELS.length; offset++) {
        const idx = (preferredChatModelIndex + offset) % GEMINI_CHAT_MODELS.length;
        const model = GEMINI_CHAT_MODELS[idx];
        try {
          const response = await ai.models.generateContent({
            model,
            contents: turns,
            config: {
              systemInstruction: CALLORA_SYSTEM_INSTRUCTION,
              temperature: 0.6,
              maxOutputTokens: 2048,
              abortSignal: AbortSignal.timeout(10_000),
            },
          });
          responseText = response.text?.trim();
          preferredChatModelIndex = idx;
          preferredChatModelResetAt = Date.now() + 120_000;
          lastError = undefined;
          break;
        } catch (modelErr: unknown) {
          lastError = modelErr;
          const msg = modelErr instanceof Error ? modelErr.message : '';
          const name = modelErr instanceof Error ? modelErr.name : '';
          const isTransientOrModelMissing =
            name === 'AbortError' ||
            name === 'TimeoutError' ||
            /503|429|404|UNAVAILABLE|RESOURCE_EXHAUSTED|NOT_FOUND|aborted|timeout/i.test(msg);
          if (!isTransientOrModelMissing) {
            throw modelErr;
          }
        }
      }

      if (lastError) {
        throw lastError;
      }

      const reply =
        responseText ||
        'I could not generate a response right now. Please try again or reach us on WhatsApp at +91 80858 90496.';
      res.json({ reply });
    } catch (err: unknown) {
      const rawMsg = err instanceof Error ? err.message : '';
      const isAuthError = /401|403|API_KEY_INVALID|PERMISSION_DENIED/i.test(rawMsg);
      const isRateLimit = /429|RESOURCE_EXHAUSTED|quota/i.test(rawMsg);
      const status = isAuthError ? 502 : isRateLimit ? 429 : 500;
      const safeError = isAuthError
        ? 'AI service authentication failed on the server. Please verify GEMINI_API_KEY.'
        : isRateLimit
          ? 'The AI assistant is temporarily busy. Please try again shortly or connect on WhatsApp.'
          : 'Unable to generate a response right now. Please try again or connect with our team on WhatsApp.';
      res.status(status).json({ error: safeError });
    }
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    const urlPath = (request.url || '').split('?')[0];
    if (urlPath === '/api/live') {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  });

  wss.on('connection', async (clientWs: WebSocket) => {
    const ai = getGeminiClient();
    if (!ai) {
      clientWs.send(
        JSON.stringify({
          error: 'Gemini API key is not configured on the server. Set GEMINI_API_KEY in your .env file.',
        }),
      );
      clientWs.close();
      return;
    }

    let liveSession: Awaited<ReturnType<typeof ai.live.connect>> | null = null;

    try {
      liveSession = await ai.live.connect({
        model: GEMINI_LIVE_MODEL,
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: CALLORA_SYSTEM_INSTRUCTION,
        },
        callbacks: {
          onopen: () => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ ready: true }));
            }
          },
          onmessage: (message: LiveServerMessage) => {
            if (clientWs.readyState !== WebSocket.OPEN) return;
            const content = message.serverContent;
            if (content?.inputTranscription?.text) {
              clientWs.send(JSON.stringify({ inputTranscript: content.inputTranscription.text }));
            }
            if (content?.outputTranscription?.text) {
              clientWs.send(JSON.stringify({ outputTranscript: content.outputTranscription.text }));
            }
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
              }
            }
            if (content?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
            if (content?.turnComplete) {
              clientWs.send(JSON.stringify({ turnComplete: true }));
            }
          },
          onerror: (err: unknown) => {
            if (clientWs.readyState === WebSocket.OPEN) {
              const msg = err instanceof Error ? err.message : 'Live session error occurred.';
              clientWs.send(JSON.stringify({ error: msg }));
            }
          },
          onclose: () => {
            if (clientWs.readyState === WebSocket.OPEN) {
              clientWs.send(JSON.stringify({ closed: true }));
            }
          },
        },
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to connect to Gemini Live API.';
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify({ error: msg }));
        clientWs.close();
      }
      return;
    }

    clientWs.on('message', (raw) => {
      if (!liveSession) return;
      try {
        const parsed = JSON.parse(raw.toString());
        if (parsed.audio) {
          liveSession.sendRealtimeInput({
            audio: { data: parsed.audio, mimeType: 'audio/pcm;rate=16000' },
          });
        } else if (parsed.text) {
          liveSession.sendRealtimeInput({ text: String(parsed.text) });
        }
      } catch {
        // Ignore malformed frame
      }
    });

    clientWs.on('close', () => {
      try {
        liveSession?.close();
      } catch {
        // Ignore close errors
      }
    });
  });

  // Serve static sub-demo directories (/showcase/crm/, etc.) while letting exact /showcase route to the React SPA
  app.use('/showcase', (req, res, next) => {
    const cleanPath = req.path;
    const isExactSpaRoute = req.originalUrl.split('?')[0] === '/showcase';
    if (!isExactSpaRoute && (cleanPath === '/' || !path.extname(cleanPath))) {
      const staticRoot = IS_PROD
        ? path.resolve(__dirname, 'dist', 'showcase')
        : path.resolve(__dirname, 'public', 'showcase');
      const targetIndex = path.join(staticRoot, cleanPath.replace(/^\/+/, ''), 'index.html');
      if (fs.existsSync(targetIndex)) {
        res.sendFile(targetIndex);
        return;
      }
    }
    next();
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Callora server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
