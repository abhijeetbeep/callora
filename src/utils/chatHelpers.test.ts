import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_CHAT_MESSAGE_LENGTH,
  sanitizeChatHistory,
  SlidingWindowRateLimiter,
} from './chatHelpers.ts';

test('sanitizeChatHistory rejects empty or non-array payloads', () => {
  assert.ok(sanitizeChatHistory(null).error);
  assert.ok(sanitizeChatHistory([]).error);
  assert.ok(sanitizeChatHistory([{ role: 'user', text: '   ' }]).error);
  assert.ok(sanitizeChatHistory([{ role: 'model', text: 'Hello!' }]).error);
});

test('sanitizeChatHistory strips leading model greeting and preserves multi-turn context', () => {
  const result = sanitizeChatHistory([
    { role: 'model', text: 'Welcome to Callora!' },
    { role: 'user', text: 'What services do you offer?' },
    { role: 'model', text: 'We offer BPO, AI, Digital, Hiring, Tech, and Marketing.' },
    { role: 'user', text: 'I need an AI chatbot for my business.' },
  ]);

  assert.equal(result.error, undefined);
  assert.equal(result.turns.length, 3);
  assert.equal(result.turns[0].role, 'user');
  assert.equal(result.turns[1].role, 'model');
  assert.equal(result.turns[2].role, 'user');
  assert.equal(result.turns[2].parts[0].text, 'I need an AI chatbot for my business.');
});

test('sanitizeChatHistory enforces character limit', () => {
  const tooLong = 'a'.repeat(MAX_CHAT_MESSAGE_LENGTH + 1);
  const result = sanitizeChatHistory([{ role: 'user', text: tooLong }]);
  assert.ok(result.error);
});

test('SlidingWindowRateLimiter enforces max requests per window and resets after window', () => {
  const limiter = new SlidingWindowRateLimiter(2, 1000);
  assert.equal(limiter.allow('ip-1', 100).allowed, true);
  assert.equal(limiter.allow('ip-1', 200).allowed, true);
  const blocked = limiter.allow('ip-1', 300);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 1);
  assert.equal(limiter.allow('ip-1', 1200).allowed, true);
});
