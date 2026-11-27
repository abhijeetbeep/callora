export interface RawChatMessage {
  role?: unknown;
  text?: unknown;
}

export interface GeminiFormattedTurn {
  role: 'user' | 'model';
  parts: [{ text: string }];
}

export const MAX_CHAT_MESSAGES = 30;
export const MAX_CHAT_MESSAGE_LENGTH = 2000;

/**
 * Validates and normalizes incoming chat messages into Gemini conversation turns.
 * Strips leading model welcome messages so the Gemini API always receives a user-first history.
 */
export function sanitizeChatHistory(
  rawMessages: unknown,
): { turns: GeminiFormattedTurn[]; error?: string } {
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return { turns: [], error: 'Conversation messages array is required.' };
  }

  const trimmedSlice = rawMessages.slice(-MAX_CHAT_MESSAGES);
  const normalized: GeminiFormattedTurn[] = [];

  for (const item of trimmedSlice) {
    if (!item || typeof item !== 'object') {
      continue;
    }
    const msg = item as RawChatMessage;
    if (typeof msg.text !== 'string') {
      continue;
    }
    const cleanText = msg.text.trim();
    if (!cleanText) {
      continue;
    }
    if (cleanText.length > MAX_CHAT_MESSAGE_LENGTH) {
      return {
        turns: [],
        error: `Message exceeds the ${MAX_CHAT_MESSAGE_LENGTH}-character limit.`,
      };
    }

    const role: 'user' | 'model' = msg.role === 'model' ? 'model' : 'user';
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === role) {
      prev.parts[0].text = `${prev.parts[0].text}\n\n${cleanText}`;
    } else {
      normalized.push({ role, parts: [{ text: cleanText }] });
    }
  }

  // Gemini generateContent requires history to start with a user turn.
  while (normalized.length > 0 && normalized[0].role !== 'user') {
    normalized.shift();
  }

  if (normalized.length === 0) {
    return { turns: [], error: 'Please enter a non-empty message.' };
  }

  if (normalized[normalized.length - 1].role !== 'user') {
    return { turns: [], error: 'The latest message must be from the user.' };
  }

  return { turns: normalized };
}

/**
 * Simple sliding-window in-memory rate limiter for API routes.
 */
export class SlidingWindowRateLimiter {
  private readonly hits = new Map<string, number[]>();
  private readonly windowMs: number;
  private readonly maxRequests: number;

  constructor(maxRequests = 20, windowMs = 60_000) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  allow(key: string, now = Date.now()): { allowed: boolean; retryAfterSeconds: number } {
    const cutoff = now - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);

    if (recent.length >= this.maxRequests) {
      const oldest = recent[0];
      const retryAfterMs = Math.max(1000, this.windowMs - (now - oldest));
      this.hits.set(key, recent);
      return { allowed: false, retryAfterSeconds: Math.ceil(retryAfterMs / 1000) };
    }

    recent.push(now);
    this.hits.set(key, recent);
    return { allowed: true, retryAfterSeconds: 0 };
  }
}
