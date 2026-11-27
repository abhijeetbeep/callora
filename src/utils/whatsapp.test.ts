import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  CONTACT_DIRECT_WHATSAPP_MESSAGE,
  CONTACT_EMAIL,
  WHATSAPP_BASE_URL,
  WHATSAPP_DISPLAY_NUMBER,
  WHATSAPP_QUICK_REPLIES,
} from './whatsapp.ts';

test('WhatsApp contact constants match configured business details', () => {
  assert.equal(WHATSAPP_DISPLAY_NUMBER, '+91 80858 90496');
  assert.equal(WHATSAPP_BASE_URL, 'https://wa.me/918085890496');
  assert.equal(CONTACT_EMAIL, 'hellocallora.ai@gmail.com');
});

test('buildWhatsAppUrl generates exact direct contact CTA link and fallback', () => {
  assert.equal(buildWhatsAppUrl(), 'https://wa.me/918085890496');
  assert.equal(buildWhatsAppUrl('   '), 'https://wa.me/918085890496');
  assert.equal(
    buildWhatsAppUrl(CONTACT_DIRECT_WHATSAPP_MESSAGE),
    'https://wa.me/918085890496?text=Hello%20Callora%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services.',
  );
});

test('WHATSAPP_QUICK_REPLIES covers all 6 business inquiry options with contextual messages', () => {
  const expected: Record<string, string> = {
    'BPO & Customer Support':
      "Hello Callora! I'm interested in your BPO & Customer Support services. I would like to discuss my business requirements.",
    'AI & Automation':
      "Hello Callora! I'm interested in your AI & Automation services. Please share more details.",
    'Website & Development':
      'Hello Callora! I need information about your website and development services.',
    'Digital Marketing':
      "Hello Callora! I'm interested in your Digital Marketing services.",
    'Hiring Solutions':
      'Hello Callora! I would like to know more about your Hiring Solutions.',
    'Other Business Inquiry':
      'Hello Callora! I have a business inquiry and would like to connect with your team.',
  };

  assert.equal(WHATSAPP_QUICK_REPLIES.length, 6);

  for (const option of WHATSAPP_QUICK_REPLIES) {
    assert.equal(option.prefilledMessage, expected[option.label]);
    assert.ok(option.previewResponse.length > 0);
    const url = buildWhatsAppUrl(option.prefilledMessage);
    assert.ok(url.startsWith(`${WHATSAPP_BASE_URL}?text=`));
    const parsed = new URL(url);
    assert.equal(parsed.searchParams.get('text'), expected[option.label]);
  }
});
