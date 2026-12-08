export interface RouteSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

const SITE_ORIGIN = 'https://callora.co.in';
const ROUTE_JSONLD_ID = 'callora-route-jsonld';

function upsertMeta(selector: string, attrName: 'name' | 'property', attrVal: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrVal);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(data?: Record<string, unknown> | Record<string, unknown>[]) {
  const existing = document.getElementById(ROUTE_JSONLD_ID);
  if (!data) {
    existing?.remove();
    return;
  }
  const script = existing instanceof HTMLScriptElement ? existing : document.createElement('script');
  script.id = ROUTE_JSONLD_ID;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function applyRouteSeo({ title, description, canonicalPath, structuredData }: RouteSeoConfig) {
  if (typeof document === 'undefined') return;
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath === '/' ? '/' : normalizedPath}`;

  document.title = title;
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertCanonical(canonicalUrl);
  upsertJsonLd(structuredData);
}

export const DEFAULT_ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': {
    title: 'Callora — Smarter Business. Better Operations.',
    description:
      'Callora — Staff Augmentation, AI & Automation, Digital Solutions, Hiring Solutions, Tech & Development, Digital Marketing, and BPO & Customer Operations for modern businesses.',
    canonicalPath: '/',
  },
  '/about': {
    title: 'About Callora — Smarter Business. Better Operations.',
    description:
      'Learn how Callora unifies Staff Augmentation, AI automation, engineering, and customer operations into one connected operating model.',
    canonicalPath: '/about',
  },
  '/services': {
    title: 'Services — Staff Augmentation, AI, Digital & Operations | Callora',
    description:
      'Explore Callora’s seven core capabilities: Staff Augmentation, AI & Automation, Digital Solutions, Hiring Solutions, Tech & Development, Digital Marketing, and BPO & Customer Operations.',
    canonicalPath: '/services',
  },
  '/projects': {
    title: 'Projects & Case Studies — Callora',
    description:
      'Inspect delivered Callora systems spanning omnichannel customer operations, intelligent document automation, talent portals, and growth telemetry.',
    canonicalPath: '/projects',
  },
  '/showcase': {
    title: 'Live Product Showcase — 7 Interactive Software Demos | Callora',
    description:
      'Try seven live working Callora software demos including Meridian CRM, Lumen LMS, Maison Nord e-commerce, Calm Booking, Stratus SaaS Console, Aurelia Estates, and Ledger ERP.',
    canonicalPath: '/showcase',
  },
  '/dashboard': {
    title: '3D Operations Intelligence Dashboard — Callora',
    description:
      'Interactive 3D telemetry visualization across Callora’s seven operational pillars.',
    canonicalPath: '/dashboard',
  },
  '/appointment': {
    title: 'Book Consultation — Callora',
    description:
      'Schedule a strategy and architecture consultation with Callora across Staff Augmentation, AI & Automation, Digital Solutions, Hiring, Tech, Marketing, or BPO.',
    canonicalPath: '/appointment',
  },
  '/contact': {
    title: 'Contact Callora — Direct Business & Solutions Desk',
    description:
      'Connect with Callora via inquiry form, email, or WhatsApp for Staff Augmentation, AI automation, engineering, and customer operations.',
    canonicalPath: '/contact',
  },
};
