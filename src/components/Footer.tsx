import { CALLORA_SERVICES } from '../data/calloraData';
import {
  buildWhatsAppUrl,
  CONTACT_DIRECT_WHATSAPP_MESSAGE,
  CONTACT_EMAIL,
  WHATSAPP_DISPLAY_NUMBER,
} from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="relative z-10 border-t border-[#E2E8F0] bg-[#F8FBFF] text-[#0F172A]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => go(e, '/')}
              className="inline-flex items-center gap-2.5"
            >
              <img
                src="/assets/aistudio/logo_38347d0f.png"
                alt="Callora"
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                Callora
              </span>
            </a>
            <p className="text-sm leading-relaxed text-[#475569] max-w-sm">
              Smarter Business. Better Operations. Empowering modern organizations with staff augmentation, AI automation, intelligent operations, and resilient digital engineering.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li><a href="/" onClick={(e) => go(e, '/')} className="hover:text-[#2563EB] transition-colors">Home</a></li>
              <li><a href="/about" onClick={(e) => go(e, '/about')} className="hover:text-[#2563EB] transition-colors">About Callora</a></li>
              <li><a href="/services" onClick={(e) => go(e, '/services')} className="hover:text-[#2563EB] transition-colors">All Services</a></li>
              <li><a href="/projects" onClick={(e) => go(e, '/projects')} className="hover:text-[#2563EB] transition-colors">Projects</a></li>
              <li><a href="/showcase" onClick={(e) => go(e, '/showcase')} className="hover:text-[#2563EB] transition-colors">Live Product Demos</a></li>
              <li><a href="/dashboard" onClick={(e) => go(e, '/dashboard')} className="hover:text-[#2563EB] transition-colors">3D Operations Dashboard</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              {CALLORA_SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={`/services/${svc.slug}`}
                    onClick={(e) => go(e, `/services/${svc.slug}`)}
                    className="hover:text-[#2563EB] transition-colors"
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
              Connect
            </h3>
            <ul className="space-y-2 text-sm text-[#475569]">
              <li><a href="/appointment" onClick={(e) => go(e, '/appointment')} className="hover:text-[#2563EB] transition-colors">Book Consultation</a></li>
              <li><a href="/contact" onClick={(e) => go(e, '/contact')} className="hover:text-[#2563EB] transition-colors">Contact Team</a></li>
              <li>
                <a
                  href={buildWhatsAppUrl(CONTACT_DIRECT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#15803D] transition-colors"
                >
                  WhatsApp ({WHATSAPP_DISPLAY_NUMBER})
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#2563EB] transition-colors break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569]">
          <p>© {new Date().getFullYear()} Callora Operations & Technology. All rights reserved.</p>
          <p>Smarter Business · Better Operations</p>
        </div>
      </div>
    </footer>
  );
}
