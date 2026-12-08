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
    id: 'staff-augmentation',
    label: 'Staff Augmentation',
    prefilledMessage:
      "Hello Callora! I'm interested in your Staff Augmentation services. I would like to discuss extending our team with skilled professionals.",
    previewResponse:
      'Extend your existing teams with pre-vetted IT & Non-IT professionals, dedicated development teams, and flexible remote staffing. Click below to share your requirements on WhatsApp.',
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
    id: 'digital-solutions',
    label: 'Digital Solutions',
    prefilledMessage:
      "Hello Callora! I'm interested in your Digital Solutions services. Please share more details.",
    previewResponse:
      'We build connected client portals, cloud workflow systems, and digitized operational hubs. Continue on WhatsApp to discuss your platform goals.',
  },
  {
    id: 'hiring-solutions',
    label: 'Hiring Solutions',
    prefilledMessage:
      'Hello Callora! I would like to know more about your Hiring Solutions.',
    previewResponse:
      'We manage technical and operational recruitment to build vetted long-term teams tailored to your culture and standards. Continue on WhatsApp to discuss your hiring needs.',
  },
  {
    id: 'tech-development',
    label: 'Tech & Development',
    prefilledMessage:
      'Hello Callora! I need information about your Tech & Development services.',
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
    id: 'bpo-customer-operations',
    label: 'BPO & Customer Operations',
    prefilledMessage:
      "Hello Callora! I'm interested in your BPO & Customer Operations services. I would like to discuss my business requirements.",
    previewResponse:
      'Our 24/7 Customer Operations teams handle omnichannel voice, chat, email, and back-office SLA workflows. Click below to share your requirements on WhatsApp.',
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
