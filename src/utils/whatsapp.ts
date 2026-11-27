export const WHATSAPP_DISPLAY_NUMBER = '+91 80858 90496';
export const WHATSAPP_BASE_URL = 'https://wa.me/918085890496';
export const CONTACT_EMAIL = 'hellocallora.ai@gmail.com';
export const CONTACT_DIRECT_WHATSAPP_MESSAGE =
  'Hello Callora, I would like to know more about your services.';

export interface WhatsAppQuickReply {
  id: string;
  label: string;
  prefilledMessage: string;
  previewResponse: string;
}

export const WHATSAPP_QUICK_REPLIES: WhatsAppQuickReply[] = [
  {
    id: 'bpo-customer-support',
    label: 'BPO & Customer Support',
    prefilledMessage:
      "Hello Callora! I'm interested in your BPO & Customer Support services. I would like to discuss my business requirements.",
    previewResponse:
      'Our 24/7 Customer Operations teams handle omnichannel voice, chat, email, and back-office SLA workflows. Click below to share your requirements on WhatsApp.',
  },
  {
    id: 'ai-automation',
    label: 'AI & Automation',
    prefilledMessage:
      "Hello Callora! I'm interested in your AI & Automation services. Please share more details.",
    previewResponse:
      'We design production AI agents, document extraction pipelines, and cross-system workflow automation. Continue on WhatsApp to discuss your automation goals.',
  },
  {
    id: 'website-development',
    label: 'Website & Development',
    prefilledMessage:
      'Hello Callora! I need information about your website and development services.',
    previewResponse:
      'Our engineering team builds modern TypeScript web platforms, client portals, interactive 3D interfaces, and cloud APIs. Continue on WhatsApp to connect with us.',
  },
  {
    id: 'digital-marketing',
    label: 'Digital Marketing',
    prefilledMessage:
      "Hello Callora! I'm interested in your Digital Marketing services.",
    previewResponse:
      'We combine search, paid demand capture, conversion architecture, and attribution reporting to grow qualified pipeline. Continue on WhatsApp to get started.',
  },
  {
    id: 'hiring-solutions',
    label: 'Hiring Solutions',
    prefilledMessage:
      'Hello Callora! I would like to know more about your Hiring Solutions.',
    previewResponse:
      'We assemble vetted remote engineering and customer operations pods tailored to your timezone and SLA standards. Continue on WhatsApp to discuss your hiring needs.',
  },
  {
    id: 'other-inquiry',
    label: 'Other Business Inquiry',
    prefilledMessage:
      'Hello Callora! I have a business inquiry and would like to connect with your team.',
    previewResponse:
      'Thank you for reaching out to Callora. Click Continue on WhatsApp below to connect directly with our business team.',
  },
];

/**
 * Builds a wa.me deep link with an optional prefilled URL-encoded message.
 */
export function buildWhatsAppUrl(message?: string): string {
  if (!message || !message.trim()) {
    return WHATSAPP_BASE_URL;
  }
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}
